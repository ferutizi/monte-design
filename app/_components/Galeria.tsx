"use client";

import Image from "next/image";
import { useCallback, useEffect, useRef, useState } from "react";

export type Foto = { src: string; alt: string; w: number; h: number };

/**
 * Galería "justificada" + visualizador a pantalla casi completa.
 *
 * Grilla: cada fila tiene la misma altura y cada foto ocupa un ancho
 * proporcional a su formato, así ninguna se recorta. Fila = grupos; en compu
 * los grupos se unen en una sola fila y en el celular cada grupo es su propia fila.
 *
 * Visualizador: las fotos van en una tira con scroll horizontal (en el celular
 * se pasan deslizando), flechas, miniaturas abajo y teclado (← → Escape).
 */
const formato = (f: Foto) => f.w / f.h;

/**
 * Ancho real de cada foto en la grilla, para que el navegador descargue el
 * tamaño justo: en el celular ocupa su parte del grupo; en compu, de la fila
 * (que mide como mucho 1328 px).
 */
function anchoEnGrilla(foto: Foto, grupo: Foto[], fila: Foto[][]) {
  const suma = (fotos: Foto[]) => fotos.reduce((t, f) => t + formato(f), 0);
  const enCelular = Math.ceil((formato(foto) / suma(grupo)) * 100);
  const enCompu = formato(foto) / suma(fila.flat());
  return `(min-width: 1440px) ${Math.ceil(enCompu * 1328)}px, (min-width: 640px) ${Math.ceil(enCompu * 100)}vw, ${enCelular}vw`;
}

export function Galeria({ filas }: { filas: Foto[][][] }) {
  const fotos = filas.flat(2);
  const dialogo = useRef<HTMLDialogElement>(null);
  const tira = useRef<HTMLDivElement>(null);
  const miniaturas = useRef<HTMLDivElement>(null);
  const [actual, setActual] = useState(0);
  const [abierto, setAbierto] = useState(false);
  // Foto a la que se está yendo por flecha/teclado/miniatura: mientras dura
  // ese scroll animado no se recalcula la foto actual (evita saltos del contador).
  const destino = useRef<number | null>(null);

  // Bloquear el scroll de la página mientras el visualizador está abierto.
  useEffect(() => {
    if (!abierto) return;
    const html = document.documentElement;
    html.style.overflow = "hidden";
    return () => {
      html.style.overflow = "";
    };
  }, [abierto]);

  const irA = useCallback(
    (i: number, suave = true) => {
      const t = tira.current;
      if (!t) return;
      const d = Math.max(0, Math.min(fotos.length - 1, i));
      destino.current = suave ? d : null;
      t.scrollTo({
        left: d * t.clientWidth,
        behavior: suave ? "smooth" : "instant",
      });
      setActual(d);
    },
    [fotos.length],
  );

  const abrir = (i: number) => {
    dialogo.current?.showModal();
    setAbierto(true);
    // Esperar a que el diálogo tenga tamaño para posicionar la tira.
    requestAnimationFrame(() => irA(i, false));
  };

  // La foto actual se sigue del scroll (deslizar en el celular o las flechas).
  const alDesplazar = () => {
    const t = tira.current;
    if (!t || !t.clientWidth) return;
    if (destino.current !== null) {
      if (Math.abs(t.scrollLeft - destino.current * t.clientWidth) < 2) {
        destino.current = null;
      }
      return;
    }
    const i = Math.round(t.scrollLeft / t.clientWidth);
    if (i !== actual) setActual(i);
  };

  // Mantener visible la miniatura activa. (No usar scrollIntoView: en Chrome
  // corta el scroll animado de la foto grande.)
  useEffect(() => {
    const tiraMini = miniaturas.current;
    const m = tiraMini?.children[actual] as HTMLElement | undefined;
    if (!tiraMini || !m) return;
    tiraMini.scrollTo({
      left: m.offsetLeft - (tiraMini.clientWidth - m.offsetWidth) / 2,
      behavior: "smooth",
    });
  }, [actual]);

  // Si cambia el tamaño de la ventana, volver a alinear la foto actual.
  useEffect(() => {
    const alinear = () => {
      if (dialogo.current?.open) irA(actual, false);
    };
    window.addEventListener("resize", alinear);
    return () => window.removeEventListener("resize", alinear);
  }, [actual, irA]);

  const flecha =
    "absolute top-1/2 z-10 hidden size-14 -translate-y-1/2 cursor-pointer items-center justify-center rounded-full border-0 bg-white/15 text-white backdrop-blur transition hover:bg-white/30 disabled:pointer-events-none disabled:opacity-0 sm:flex";

  return (
    <>
      <div className="flex flex-col gap-2 sm:gap-4">
        {filas.map((fila, i) => (
          <div key={i} className="flex flex-col gap-2 sm:flex-row sm:gap-4">
            {fila.map((grupo, j) => (
              <div key={j} className="flex gap-2 sm:contents">
                {grupo.map((foto) => (
                  <button
                    key={foto.src}
                    type="button"
                    aria-label={`Ver foto: ${foto.alt}`}
                    onClick={() => abrir(fotos.indexOf(foto))}
                    className="group relative min-w-0 cursor-zoom-in overflow-hidden rounded-xl border-0 bg-[#E9E4DC] p-0"
                    style={{
                      // x100: si la suma de flex-grow es < 1, la fila no se llena.
                      flex: `${(foto.w / foto.h) * 100} 1 0%`,
                      aspectRatio: `${foto.w} / ${foto.h}`,
                    }}
                  >
                    <Image
                      src={foto.src}
                      alt={foto.alt}
                      fill
                      sizes={anchoEnGrilla(foto, grupo, fila)}
                      className="object-cover transition-transform duration-500 group-hover:scale-[1.03]"
                    />
                  </button>
                ))}
              </div>
            ))}
          </div>
        ))}
      </div>

      <dialog
        ref={dialogo}
        aria-label="Fotos del departamento"
        className="m-auto h-[calc(100dvh-24px)] max-h-none w-[calc(100vw-24px)] max-w-none overflow-hidden rounded-xl bg-ink p-0 text-white backdrop:bg-black/70 sm:h-[calc(100dvh-48px)] sm:w-[calc(100vw-48px)]"
        onClose={() => setAbierto(false)}
        onKeyDown={(e) => {
          if (e.key === "ArrowRight") irA(actual + 1);
          if (e.key === "ArrowLeft") irA(actual - 1);
        }}
        onClick={(e) => {
          // Cerrar al tocar fuera de la foto (fondo del visualizador o del diálogo).
          const t = e.target as HTMLElement;
          if (t === e.currentTarget || t.dataset.fondo !== undefined) {
            dialogo.current?.close();
          }
        }}
      >
        <div className="flex h-full flex-col">
          {/* Barra superior: contador + cerrar */}
          <div
            data-fondo
            className="flex shrink-0 items-center justify-between px-4 pt-3 sm:px-6 sm:pt-5"
          >
            <span className="text-[15px] font-medium text-white/80 tabular-nums">
              {actual + 1} / {fotos.length}
            </span>
            <button
              type="button"
              aria-label="Cerrar"
              autoFocus
              onClick={() => dialogo.current?.close()}
              className="flex size-14 cursor-pointer items-center justify-center rounded-full border-0 bg-white/10 text-white transition hover:bg-white/25"
            >
              <svg
                width="30"
                height="30"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth={2}
                strokeLinecap="round"
                aria-hidden="true"
              >
                <path d="M6 6l12 12M18 6L6 18" />
              </svg>
            </button>
          </div>

          {/* Foto grande: tira con scroll horizontal y snap */}
          <div className="relative min-h-0 flex-1">
            <div
              ref={tira}
              onScroll={alDesplazar}
              // Si la persona desliza o usa la rueda, manda su scroll.
              onPointerDown={() => (destino.current = null)}
              onWheel={() => (destino.current = null)}
              className="flex h-full snap-x snap-mandatory overflow-x-auto overscroll-x-contain [scrollbar-width:none] [&::-webkit-scrollbar]:hidden"
            >
              {fotos.map((foto, i) => (
                <div
                  key={foto.src}
                  data-fondo
                  className="relative h-full w-full shrink-0 snap-center snap-always p-3 sm:px-24 sm:py-4"
                >
                  <div data-fondo className="relative h-full w-full">
                    <Image
                      src={foto.src}
                      alt={foto.alt}
                      fill
                      sizes="(min-width: 640px) calc(100vw - 240px), calc(100vw - 48px)"
                      loading={
                        abierto && Math.abs(i - actual) <= 1 ? "eager" : "lazy"
                      }
                      className="pointer-events-none object-contain"
                    />
                  </div>
                </div>
              ))}
            </div>

            <button
              type="button"
              aria-label="Foto anterior"
              disabled={actual === 0}
              onClick={() => irA(actual - 1)}
              className={`${flecha} left-4`}
            >
              <svg
                width="28"
                height="28"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth={2}
                strokeLinecap="round"
                aria-hidden="true"
              >
                <path d="M15 6l-6 6 6 6" />
              </svg>
            </button>
            <button
              type="button"
              aria-label="Foto siguiente"
              disabled={actual === fotos.length - 1}
              onClick={() => irA(actual + 1)}
              className={`${flecha} right-4`}
            >
              <svg
                width="28"
                height="28"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth={2}
                strokeLinecap="round"
                aria-hidden="true"
              >
                <path d="M9 6l6 6-6 6" />
              </svg>
            </button>
          </div>

          {/* Miniaturas */}
          <div
            ref={miniaturas}
            className="relative flex shrink-0 gap-2 overflow-x-auto px-4 pt-2 pb-4 [scrollbar-width:none] sm:px-6 [&>:first-child]:ml-auto [&>:last-child]:mr-auto sm:pb-5 [&::-webkit-scrollbar]:hidden"
          >
            {fotos.map((foto, i) => (
              <button
                key={foto.src}
                type="button"
                aria-label={`Ir a la foto ${i + 1}`}
                aria-current={i === actual}
                onClick={() => irA(i)}
                className={`relative size-14 shrink-0 cursor-pointer overflow-hidden rounded-md border-0 p-0 transition sm:size-16 ${
                  i === actual
                    ? "opacity-100 ring-2 ring-accent ring-offset-2 ring-offset-ink"
                    : "opacity-50 hover:opacity-90"
                }`}
              >
                <Image
                  src={foto.src}
                  alt=""
                  fill
                  sizes="64px"
                  className="object-cover"
                />
              </button>
            ))}
          </div>
        </div>
      </dialog>
    </>
  );
}
