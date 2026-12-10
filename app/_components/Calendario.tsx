"use client";

import { useState } from "react";
import type { Reserva } from "../_lib/reservas";

const MESES = [
  "Enero",
  "Febrero",
  "Marzo",
  "Abril",
  "Mayo",
  "Junio",
  "Julio",
  "Agosto",
  "Septiembre",
  "Octubre",
  "Noviembre",
  "Diciembre",
];
const DIAS = ["Lu", "Ma", "Mi", "Ju", "Vi", "Sá", "Do"];
/** Cuántos meses hacia adelante se puede navegar. */
const MESES_ADELANTE = 12;

const iso = (anio: number, mes: number, dia: number) =>
  `${anio}-${String(mes + 1).padStart(2, "0")}-${String(dia).padStart(2, "0")}`;

/** Una noche está ocupada si entra en alguna reserva; el día de salida queda libre. */
const ocupado = (fecha: string, reservas: Reserva[]) =>
  reservas.some((r) => r.desde <= fecha && fecha < r.hasta);

function Mes({
  anio,
  mes,
  hoy,
  reservas,
}: {
  anio: number;
  mes: number;
  hoy: string;
  reservas: Reserva[];
}) {
  const primerDia = (new Date(Date.UTC(anio, mes, 1)).getUTCDay() + 6) % 7; // lunes = 0
  const diasDelMes = new Date(Date.UTC(anio, mes + 1, 0)).getUTCDate();

  return (
    <div className="flex-1">
      <p className="m-0 mb-2 font-display text-lg font-semibold">
        {MESES[mes]} {anio}
      </p>
      <div className="grid grid-cols-7 gap-1 text-center">
        {DIAS.map((d) => (
          <span
            key={d}
            className="pb-1 text-xs font-semibold uppercase tracking-[.06em] text-muted"
          >
            {d}
          </span>
        ))}
        {Array.from({ length: primerDia }, (_, i) => (
          <span key={`v${i}`} />
        ))}
        {Array.from({ length: diasDelMes }, (_, i) => {
          const dia = i + 1;
          const fecha = iso(anio, mes, dia);
          const pasado = fecha < hoy;
          const tomado = !pasado && ocupado(fecha, reservas);
          const estilo = pasado
            ? "text-line"
            : tomado
              ? "bg-ink/8 text-muted line-through decoration-muted/60"
              : "bg-white font-semibold text-ink";
          return (
            <span
              key={fecha}
              aria-label={`${dia} de ${MESES[mes]}: ${pasado ? "pasado" : tomado ? "ocupado" : "disponible"}`}
              className={`flex h-8 items-center justify-center rounded-md text-sm sm:h-9 ${estilo} ${
                fecha === hoy ? "ring-2 ring-accent" : ""
              }`}
            >
              {dia}
            </span>
          );
        })}
      </div>
    </div>
  );
}

export function Calendario({
  hoy,
  reservas,
}: {
  hoy: string;
  reservas: Reserva[];
}) {
  const [desplazamiento, setDesplazamiento] = useState(0);
  const [anioHoy, mesHoy] = hoy.split("-").map(Number);

  const mesN = (n: number) => {
    const total = mesHoy - 1 + desplazamiento + n;
    return { anio: anioHoy + Math.floor(total / 12), mes: total % 12 };
  };
  const primero = mesN(0);
  const segundo = mesN(1);

  const boton =
    "flex size-10 cursor-pointer items-center justify-center rounded-lg border-[1.5px] border-ink/20 bg-transparent text-ink disabled:cursor-default disabled:opacity-30";

  return (
    <div className="rounded-xl bg-sand p-[clamp(14px,2.5vw,28px)]">
      <div className="mb-3 flex items-center justify-between gap-4">
        <div className="flex flex-wrap gap-5 text-sm text-muted">
          <span className="inline-flex items-center gap-2">
            <span className="size-4 rounded-sm bg-white" /> Disponible
          </span>
          <span className="inline-flex items-center gap-2">
            <span className="size-4 rounded-sm bg-ink/8" /> Ocupado
          </span>
        </div>
        <div className="flex gap-2">
          <button
            type="button"
            aria-label="Mes anterior"
            className={boton}
            disabled={desplazamiento === 0}
            onClick={() => setDesplazamiento((d) => d - 1)}
          >
            <svg
              width="18"
              height="18"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth={2}
              aria-hidden="true"
            >
              <path d="M15 6l-6 6 6 6" />
            </svg>
          </button>
          <button
            type="button"
            aria-label="Mes siguiente"
            className={boton}
            disabled={desplazamiento >= MESES_ADELANTE - 1}
            onClick={() => setDesplazamiento((d) => d + 1)}
          >
            <svg
              width="18"
              height="18"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth={2}
              aria-hidden="true"
            >
              <path d="M9 6l6 6-6 6" />
            </svg>
          </button>
        </div>
      </div>
      <div className="flex gap-[clamp(24px,4vw,48px)]">
        <Mes {...primero} hoy={hoy} reservas={reservas} />
        <div className="hidden flex-1 md:block">
          <Mes {...segundo} hoy={hoy} reservas={reservas} />
        </div>
      </div>
    </div>
  );
}
