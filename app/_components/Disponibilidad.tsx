import { getDisponibilidad } from "../_lib/reservas";
import { Calendario } from "./Calendario";
import { DialogoDisponibilidad } from "./DialogoDisponibilidad";

/** Ventana con el calendario; se abre con un <BotonDisponibilidad>. */
export async function Disponibilidad() {
  const { hoy, reservas, origen } = await getDisponibilidad();

  return (
    <DialogoDisponibilidad>
      <div className="mb-5 flex flex-col gap-2.5 pr-14">
        <h2
          id="dialogo-disponibilidad-titulo"
          className="m-0 font-display text-[clamp(28px,3.5vw,44px)] font-bold leading-none tracking-[-0.03em]"
        >
          Fechas disponibles
        </h2>
        <div className="flex flex-wrap gap-2.5 text-[15px]">
          <span className="inline-flex items-center gap-2 px-4 py-2">
            <span className="font-semibold">Check-in</span> desde las 14 h
          </span>
          <span className="inline-flex items-center gap-2 px-4 py-2">
            <span className="font-semibold">Check-out</span> entre las 7 y las
            10 h
          </span>
        </div>
        {origen === "error" && (
          <p className="m-0 rounded-lg bg-accent/15 px-5 py-4 text-base text-ink">
            No pudimos actualizar el calendario. Escribinos para confirmar
            disponibilidad.
          </p>
        )}
      </div>
      <Calendario hoy={hoy} reservas={reservas} />
    </DialogoDisponibilidad>
  );
}
