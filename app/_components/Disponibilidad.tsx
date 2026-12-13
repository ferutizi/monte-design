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
        <p className="m-0 text-base font-semibold text-accent">
          Mínimo 5 noches
        </p>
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
