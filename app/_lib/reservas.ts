import { cacheLife } from "next/cache";

/** Una reserva: entra el día `desde` y se va el día `hasta` (fechas YYYY-MM-DD). */
export type Reserva = { desde: string; hasta: string };

export type Disponibilidad = {
  /** Fecha de hoy en Argentina, YYYY-MM-DD. */
  hoy: string;
  reservas: Reserva[];
  /** "planilla": datos de la Google Sheet; "ejemplo": no hay planilla configurada; "error": no se pudo leer. */
  origen: "planilla" | "ejemplo" | "error";
};

const ZONA = "America/Argentina/Buenos_Aires";

/**
 * Lee las reservas de la Google Sheet publicada como CSV (variable RESERVAS_CSV_URL).
 * Queda en caché y se vuelve a leer cada 5 minutos, así que un cambio en la planilla
 * tarda como mucho unos minutos en verse en la página.
 */
export async function getDisponibilidad(): Promise<Disponibilidad> {
  "use cache";
  cacheLife({ stale: 300, revalidate: 300, expire: 86400 });

  const hoy = new Intl.DateTimeFormat("en-CA", { timeZone: ZONA }).format(
    new Date(),
  );
  const url = process.env.RESERVAS_CSV_URL;

  if (!url) {
    return { hoy, reservas: reservasDeEjemplo(hoy), origen: "ejemplo" };
  }

  try {
    const res = await fetch(url);
    if (!res.ok) throw new Error(`HTTP ${res.status}`);
    return { hoy, reservas: parsearCsv(await res.text()), origen: "planilla" };
  } catch (error) {
    console.error("No se pudo leer la planilla de reservas:", error);
    return { hoy, reservas: [], origen: "error" };
  }
}

/** Columnas esperadas: desde, hasta (con encabezado). Ignora filas vacías o con fechas inválidas. */
function parsearCsv(texto: string): Reserva[] {
  const reservas: Reserva[] = [];
  for (const linea of texto.split(/\r?\n/).slice(1)) {
    const [desde, hasta] = linea
      .split(",")
      .map((c) => normalizarFecha(c.replace(/"/g, "").trim()));
    if (desde && hasta && desde < hasta) reservas.push({ desde, hasta });
  }
  return reservas;
}

/** Acepta 2027-01-03 o 3/1/2027 (día/mes/año) y devuelve 2027-01-03. */
function normalizarFecha(valor: string): string | null {
  let m = valor.match(/^(\d{4})-(\d{1,2})-(\d{1,2})$/);
  if (m) return armar(+m[1], +m[2], +m[3]);
  m = valor.match(/^(\d{1,2})\/(\d{1,2})\/(\d{4})$/);
  if (m) return armar(+m[3], +m[2], +m[1]);
  return null;
}

function armar(anio: number, mes: number, dia: number): string | null {
  const fecha = new Date(Date.UTC(anio, mes - 1, dia));
  if (fecha.getUTCMonth() !== mes - 1) return null;
  return fecha.toISOString().slice(0, 10);
}

function sumarDias(fecha: string, dias: number): string {
  const d = new Date(`${fecha}T00:00:00Z`);
  d.setUTCDate(d.getUTCDate() + dias);
  return d.toISOString().slice(0, 10);
}

/** Algunas reservas inventadas para ver el calendario mientras no haya planilla. */
function reservasDeEjemplo(hoy: string): Reserva[] {
  return [
    { desde: sumarDias(hoy, 3), hasta: sumarDias(hoy, 8) },
    { desde: sumarDias(hoy, 12), hasta: sumarDias(hoy, 15) },
    { desde: sumarDias(hoy, 24), hasta: sumarDias(hoy, 34) },
  ];
}
