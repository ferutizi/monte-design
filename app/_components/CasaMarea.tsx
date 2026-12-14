import Image from "next/image";
import type { ReactNode } from "react";
import { BotonDisponibilidad } from "./DialogoDisponibilidad";
import { Disponibilidad } from "./Disponibilidad";
import { Galeria, type Foto } from "./Galeria";

const gutter = "px-[clamp(16px,4vw,56px)]";
const sectionY = "py-[clamp(64px,9vw,128px)]";
const eyebrow =
  "m-0 text-sm font-semibold uppercase tracking-[.14em] text-muted";
const h2 =
  "m-0 font-display text-[clamp(36px,4.5vw,64px)] font-bold leading-none tracking-[-0.03em]";

function Icon({
  children,
  size = 24,
  className,
}: {
  children: ReactNode;
  size?: number;
  className?: string;
}) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth={1.6}
      aria-hidden="true"
      className={className}
    >
      {children}
    </svg>
  );
}

const wifi = (
  <>
    <path d="M5 12.5a10 10 0 0 1 14 0M8 15.5a6 6 0 0 1 8 0" />
    <circle cx="12" cy="18.5" r="1" />
  </>
);

const facts = [
  {
    title: "A pasos del mar",
    text: "Cruzás y estás en la playa",
    icon: (
      <>
        <path d="M3 18c2 0 2-1.5 4.5-1.5S9.5 18 12 18s2-1.5 4.5-1.5S19 18 21 18" />
        <path d="M12 4v9M8 8l4-4 4 4" />
      </>
    ),
  },
  {
    title: "Hasta 3 huéspedes",
    text: "1 dormitorio · 1 baño",
    icon: (
      <>
        <circle cx="9" cy="8" r="3" />
        <circle cx="17" cy="9" r="2.5" />
        <path d="M3 19c0-3.3 2.7-5 6-5s6 1.7 6 5M15 14.5c3 0 6 1.4 6 4.5" />
      </>
    ),
  },
  {
    title: "Vista lateral al mar",
    text: "Y balcón con vista abierta",
    icon: (
      <>
        <rect x="3" y="5" width="18" height="12" rx="1" />
        <path d="M3 13h18M8 21h8" />
      </>
    ),
  },
  { title: "Wi‑Fi y cochera", text: "Aire acondicionado", icon: wifi },
];

const f = (nombre: string, alt: string, w: number, h: number): Foto => ({
  src: `/fotos/galeria/${nombre}.jpg`,
  alt,
  w,
  h,
});

const gallery: Foto[][][] = [
  [
    [
      f("vista-mar", "Vista al mar y la playa desde la ventana", 738, 1600),
      f("living", "Living con TV y aire acondicionado", 1200, 1600),
    ],
    [f("comedor-cocina", "Comedor y cocina integrada", 1200, 1600)],
  ],
  [
    [f("dormitorio", "Dormitorio con cama doble", 1600, 738)],
    [
      f(
        "vista-mar-cocina",
        "Vista al mar desde la ventana de la cocina",
        640,
        480,
      ),
    ],
  ],
  [
    [f("cocina", "Cocina equipada", 640, 480)],
    [
      f("bano-lavatorio", "Baño con lavatorio y espejo", 900, 1600),
      f("bano-banadera", "Baño con bañadera", 738, 1600),
      f("hall-vista-mar", "Hall de entrada con vista al mar", 738, 1600),
    ],
  ],
  [
    [f("vista-balcon", "Vista desde el balcón contrafrente", 1600, 738)],
    [f("cochera", "Cochera cubierta", 1600, 900)],
  ],
];

const amenities = [
  {
    label: "Cocina equipada",
    icon: (
      <>
        <rect x="4" y="3" width="16" height="18" rx="2" />
        <path d="M4 9h16M8 6h1" />
      </>
    ),
  },
  {
    label: "Aire acondicionado",
    icon: <path d="M12 3v18M5 7l14 10M19 7L5 17" />,
  },
  {
    label: "Cochera cubierta",
    icon: <path d="M3 17h18M5 17l2-6h10l2 6M8 20h.01M16 20h.01" />,
  },
  { label: "Wi‑Fi de alta velocidad", icon: wifi },
  {
    label: "Smart TV",
    icon: (
      <>
        <rect x="3" y="5" width="18" height="12" rx="1" />
        <path d="M8 21h8" />
      </>
    ),
  },
  {
    label: "Balcón contrafrente",
    icon: (
      <>
        <path d="M6 13V4h12v9" />
        <path d="M3 13h18M4 13v8M20 13v8M3 21h18M8 13v8M12 13v8M16 13v8" />
      </>
    ),
  },
  {
    label: "Parrilla en terraza",
    icon: (
      <>
        <path d="M4 11h16a8 8 0 0 1-16 0zM8 17l-2 4M16 17l2 4" />
        <path d="M9 3c-1 1.5 1 2.5 0 4M13 3c-1 1.5 1 2.5 0 4" />
      </>
    ),
  },
  {
    label: "No incluye ropa blanca",
    icon: <path d="M3 10h18v8H3zM6 10V6h12v4" />,
    // Empieza fila nueva para quedar junto a "No se aceptan mascotas".
    nuevaFila: true,
  },
  {
    label: "No se aceptan mascotas",
    icon: (
      <>
        <circle cx="7" cy="9" r="1.5" />
        <circle cx="10.5" cy="5.5" r="1.5" />
        <circle cx="15" cy="6.5" r="1.5" />
        <circle cx="18" cy="10.5" r="1.5" />
        <path d="M12.5 11c-2.5 0-5 3.5-5 6 0 1.5 1.2 2.5 2.6 2.2 1-.2 1.6-.6 2.4-.6s1.4.4 2.4.6c1.4.3 2.6-.7 2.6-2.2 0-2.5-2.5-6-5-6z" />
        <path d="M3 3l18 18" />
      </>
    ),
  },
];

// Dirección que muestra el mapa de Google de la sección Ubicación.
const mapQuery =
  "Costanera 687, B8153 Monte Hermoso, Provincia de Buenos Aires";

const distances = [
  { place: "Playa", time: "enfrente" },
  { place: "Centro y restaurantes", time: "5 min a pie" },
  { place: "Supermercado", time: "3 min a pie" },
  { place: "Terminal", time: "10 min en auto" },
];

const navLinks = [
  { href: "#galeria", label: "Galería" },
  { href: "#depto", label: "El departamento" },
  { href: "#ubicacion", label: "Ubicación" },
];

// WhatsApp: 549 + característica + número (291 501-4500), con el mensaje ya escrito.
const whatsappMensaje =
  "Buen día, quiero reservar el departamento de Monte Hermoso, Costanera 687, para las fechas: ";
const whatsappHref = `https://wa.me/5492915014500?text=${encodeURIComponent(whatsappMensaje)}`;

/** "Escribir por WhatsApp" + "Consultar disponibilidad"; se usa en el hero y en la sección final. */
function BotonesContacto({ className = "" }: { className?: string }) {
  return (
    <div className={`flex flex-wrap gap-3 ${className}`}>
      <a
        href={whatsappHref}
        target="_blank"
        rel="noopener noreferrer"
        className="inline-flex min-h-14 items-center gap-2.5 rounded-xl bg-accent px-[30px] py-[18px] text-[17px] font-bold text-ink no-underline hover:text-ink"
      >
        <svg
          width="20"
          height="20"
          viewBox="0 0 24 24"
          fill="none"
          stroke="#0B2A3A"
          strokeWidth={2}
          aria-hidden="true"
        >
          <path d="M4 20l1.3-4A8 8 0 1 1 8 18.7z" />
        </svg>
        Escribir por WhatsApp
      </a>
      <BotonDisponibilidad className="inline-flex min-h-14 items-center rounded-xl border-[1.5px] border-solid border-white/80 bg-transparent px-[30px] py-[18px] text-[17px] font-semibold text-white">
        Consultar disponibilidad
      </BotonDisponibilidad>
    </div>
  );
}

export function CasaMarea() {
  return (
    <div id="inicio" className="w-full bg-sand font-sans text-ink">
      {/* HERO */}
      <header
        className={`relative flex min-h-screen flex-col justify-between overflow-hidden bg-[#1C6E8C] pt-7 pb-10 ${gutter}`}
      >
        <Image
          src="/fotos/hero-atardecer-horizonte.jpg"
          alt=""
          fill
          priority
          sizes="100vw"
          className="object-cover object-[center_55%]"
        />
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-[linear-gradient(180deg,rgba(11,42,58,.35)_0%,rgba(11,42,58,0)_30%,rgba(11,42,58,0)_55%,rgba(11,42,58,.72)_100%)]"
        />

        <nav className="relative flex items-center justify-between gap-6 text-white">
          <a
            href="#inicio"
            aria-label="Inicio"
            className="flex items-center gap-2.5 font-display text-[22px] font-bold tracking-[-0.01em] text-white no-underline hover:text-white"
          >
            <svg
              width="28"
              height="28"
              viewBox="0 0 28 28"
              fill="none"
              stroke="#FFFFFF"
              strokeWidth={2}
              aria-hidden="true"
            >
              <circle cx="14" cy="10" r="5" />
              <path d="M2 20c3 0 3-2 6-2s3 2 6 2 3-2 6-2 3 2 6 2" />
              <path d="M2 25c3 0 3-2 6-2s3 2 6 2 3-2 6-2 3 2 6 2" />
            </svg>
          </a>
          <div className="hidden items-center gap-8 text-[15px] font-medium min-[821px]:flex">
            {navLinks.map((l) => (
              <a
                key={l.href}
                href={l.href}
                className="text-white no-underline hover:text-white/80"
              >
                {l.label}
              </a>
            ))}
          </div>
        </nav>

        <div className="relative mx-auto flex w-full max-w-[1440px] flex-col gap-7 text-white">
          <p className="m-0 inline-flex items-center gap-2.5 text-sm font-semibold uppercase tracking-[.14em]">
            <span className="inline-block h-0.5 w-9 bg-accent" />
            Monte Hermoso
          </p>
          <h1 className="m-0 text-white font-display text-[clamp(64px,13vw,200px)] font-bold leading-[.86] tracking-[-0.045em]">
            Tu verano
            <br />
            empieza acá.
          </h1>
          <p className="m-0 max-w-[480px] text-[clamp(17px,1.6vw,21px)] leading-normal text-white/90">
            Un departamento luminoso a pasos de la arena y el mar, listo para
            que solo te ocupes de descansar.
          </p>
          <BotonesContacto />
        </div>
      </header>

      {/* FACTS STRIP */}
      <section className={`bg-ink py-7 text-white ${gutter}`}>
        <div className="mx-auto grid max-w-[1328px] grid-cols-[repeat(auto-fit,minmax(180px,1fr))] gap-5">
          {facts.map((f) => (
            <div key={f.title} className="flex items-center gap-3.5">
              <Icon size={26}>{f.icon}</Icon>
              <div>
                <div className="font-display text-xl font-semibold">
                  {f.title}
                </div>
                <div className="text-sm text-mist">{f.text}</div>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* GALLERY */}
      <section id="galeria" className={`${sectionY} ${gutter}`}>
        <div className="mx-auto flex max-w-[1328px] flex-col gap-10">
          <div className="flex flex-wrap items-end justify-between gap-6">
            <h2 className="m-0 max-w-[820px] font-display text-[clamp(40px,6vw,88px)] font-bold leading-[.95] tracking-[-0.035em]">
              Mirá dónde te vas a despertar.
            </h2>
          </div>
          <Galeria filas={gallery} />
        </div>
      </section>

      {/* EL DEPARTAMENTO */}
      <section id="depto" className={`bg-white ${sectionY} ${gutter}`}>
        <div className="mx-auto flex max-w-[1328px] flex-wrap items-center gap-[clamp(32px,5vw,80px)]">
          <div className="relative min-h-[640px] flex-[1_1_520px] overflow-hidden rounded-2xl bg-[#E9E4DC]">
            <Image
              src="/fotos/living.jpg"
              alt="Living comedor con sillón turquesa y salida al balcón"
              fill
              sizes="(min-width: 1024px) 50vw, 100vw"
              className="object-cover object-[center_60%]"
            />
          </div>
          <div className="flex flex-[1_1_420px] flex-col gap-7">
            <p className={eyebrow}>El departamento</p>
            <h2 className={h2}>Luz, brisa y el mar a la vista.</h2>
            <p className="m-0 text-lg leading-[1.65] text-body">
              Muy luminoso, con vista lateral al mar. Está sobre la Costanera, a
              pasos de la playa y a cinco minutos del centro caminando.
            </p>
            <div className="flex flex-col gap-[18px]">
              <ul className="m-0 grid list-none grid-cols-2 gap-x-6 gap-y-[18px] p-0 text-base font-medium">
                {amenities.map((a) => (
                  <li
                    key={a.label}
                    className={`flex items-center gap-3 ${"nuevaFila" in a ? "col-start-1" : ""}`}
                  >
                    <Icon size={22} className="shrink-0">
                      {a.icon}
                    </Icon>
                    {a.label}
                  </li>
                ))}
              </ul>
              <div className="grid grid-cols-2 items-center gap-x-6 rounded-lg border-2 border-accent bg-white px-5 py-2.5 text-base text-ink">
                {[
                  {
                    titulo: "Check-in",
                    hora: "14hs",
                    icono: (
                      <path d="M10 17l5-5-5-5M15 12H3M14 3h5a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2h-5" />
                    ),
                  },
                  {
                    titulo: "Check-out",
                    hora: "10hs",
                    icono: (
                      <path d="M15 17l5-5-5-5M20 12H8M10 3H5a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h5" />
                    ),
                  },
                ].map((h) => (
                  <div key={h.titulo} className="flex items-center gap-3">
                    <Icon size={22} className="shrink-0 text-accent">
                      {h.icono}
                    </Icon>
                    <span>
                      <span className="font-semibold">{h.titulo}</span> {h.hora}
                    </span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* FULL-BLEED QUOTE */}
      <section
        className={`flex items-end bg-ink py-[clamp(64px,9vw,140px)] ${gutter}`}
      >
        <p className="m-0 mx-auto w-full max-w-[1328px] font-display text-[clamp(40px,7vw,112px)] font-semibold leading-[.95] tracking-[-0.04em] text-white">
          Despertate con el sonido de las olas.
        </p>
      </section>

      {/* UBICACION */}
      <section id="ubicacion" className={`${sectionY} ${gutter}`}>
        <div className="mx-auto flex max-w-[1328px] flex-wrap-reverse items-center gap-[clamp(32px,5vw,80px)]">
          <div className="flex flex-[1_1_420px] flex-col gap-7">
            <p className={eyebrow}>Ubicación</p>
            <h2 className={h2}>Todo cerca. Sobre todo, el mar.</h2>
            <div className="flex flex-col border-b border-line">
              {distances.map((d) => (
                <div
                  key={d.place}
                  className="flex justify-between gap-4 border-t border-line py-[18px] text-[17px]"
                >
                  <span>{d.place}</span>
                  <span className="font-display font-semibold">{d.time}</span>
                </div>
              ))}
            </div>
          </div>
          <div className="relative min-h-[520px] flex-[1_1_520px] overflow-hidden rounded-2xl bg-[#E9E4DC]">
            <iframe
              title="Ubicación del departamento en Google Maps"
              src={`https://www.google.com/maps?q=${encodeURIComponent(mapQuery)}&z=16&output=embed`}
              className="absolute inset-0 h-full w-full border-0"
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              allowFullScreen
            />
          </div>
        </div>
      </section>

      {/* CTA FINAL */}
      <section
        id="reservar"
        className={`relative flex min-h-[90vh] scroll-mt-6 items-center justify-center overflow-hidden bg-[#1C6E8C] py-[clamp(64px,8vw,120px)] text-center ${gutter}`}
      >
        <Image
          src="/fotos/vista-mar-ventana.jpg"
          alt=""
          fill
          sizes="100vw"
          className="object-cover object-[center_40%]"
        />
        <div aria-hidden="true" className="absolute inset-0 bg-ink/45" />
        <div className="relative flex max-w-[980px] flex-col items-center gap-8 text-white">
          <h2 className="m-0 font-display text-[clamp(48px,9vw,136px)] font-bold leading-[.9] tracking-[-0.045em]">
            Las fechas de verano vuelan.
          </h2>
          <p className="m-0 max-w-[560px] text-[clamp(17px,1.6vw,21px)] leading-normal text-white/90">
            Escribinos y te respondemos en el día con disponibilidad y precio
            final.
          </p>
          <BotonesContacto className="justify-center" />
        </div>
      </section>

      {/* FOOTER */}
      <footer className={`bg-ink py-10 text-mist ${gutter}`}>
        <div className="mx-auto flex max-w-[1328px] flex-wrap justify-between gap-5 text-[15px]">
          <span>Costanera 687 · Monte Hermoso</span>
          <span></span>
        </div>
      </footer>

      <Disponibilidad />

      {/* BOTON FLOTANTE DE WHATSAPP */}
      <a
        href={whatsappHref}
        target="_blank"
        rel="noopener noreferrer"
        aria-label="Escribir por WhatsApp"
        className="fixed right-[clamp(16px,3vw,32px)] bottom-[clamp(16px,3vw,32px)] z-40 flex size-16 items-center justify-center rounded-full bg-[#25D366] text-white shadow-[0_10px_30px_rgba(11,42,58,.35)] transition-transform hover:scale-105 hover:text-white"
      >
        <svg
          width="36"
          height="36"
          viewBox="0 0 24 24"
          fill="currentColor"
          aria-hidden="true"
        >
          <path d="M17.47 14.38c-.3-.15-1.75-.86-2.02-.96-.27-.1-.47-.15-.67.15-.2.3-.77.96-.94 1.16-.17.2-.35.22-.64.07-.3-.15-1.25-.46-2.38-1.47-.88-.79-1.47-1.76-1.65-2.06-.17-.3-.02-.46.13-.61.13-.13.3-.35.45-.52.15-.17.2-.3.3-.5.1-.2.05-.37-.02-.52-.08-.15-.67-1.6-.92-2.2-.24-.58-.49-.5-.67-.5h-.57c-.2 0-.52.07-.79.37-.27.3-1.04 1.02-1.04 2.48s1.06 2.88 1.21 3.08c.15.2 2.1 3.2 5.08 4.48.71.31 1.26.49 1.69.63.71.23 1.36.2 1.87.12.57-.09 1.75-.72 2-1.41.25-.69.25-1.29.17-1.41-.07-.12-.27-.2-.57-.35zM12.04 21.5h-.01a9.45 9.45 0 0 1-4.82-1.32l-.35-.21-3.58.94.96-3.49-.23-.36a9.43 9.43 0 0 1-1.45-5.03c0-5.22 4.25-9.46 9.48-9.46a9.4 9.4 0 0 1 6.7 2.78 9.4 9.4 0 0 1 2.77 6.7c0 5.22-4.25 9.45-9.47 9.45zm8.06-17.52A11.33 11.33 0 0 0 12.04.65C5.76.65.65 5.75.65 12.03c0 2.01.52 3.97 1.52 5.69L.55 23.6l6.02-1.58a11.36 11.36 0 0 0 5.47 1.39h.01c6.27 0 11.38-5.1 11.38-11.38 0-3.04-1.18-5.9-3.33-8.05z" />
        </svg>
      </a>
    </div>
  );
}
