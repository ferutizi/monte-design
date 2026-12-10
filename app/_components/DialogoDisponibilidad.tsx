"use client";

import type { ReactNode } from "react";

const ID = "dialogo-disponibilidad";

/** Botón que abre la ventana del calendario de disponibilidad. */
export function BotonDisponibilidad({
  className,
  children,
}: {
  className: string;
  children: ReactNode;
}) {
  return (
    <button
      type="button"
      className={`cursor-pointer ${className}`}
      onClick={() =>
        (document.getElementById(ID) as HTMLDialogElement | null)?.showModal()
      }
    >
      {children}
    </button>
  );
}

/** Ventana emergente con el calendario. Se cierra con la X, con Escape o tocando afuera. */
export function DialogoDisponibilidad({ children }: { children: ReactNode }) {
  return (
    <dialog
      id={ID}
      aria-labelledby={`${ID}-titulo`}
      className="m-auto max-h-[calc(100dvh-32px)] w-[min(860px,calc(100vw-32px))] overflow-y-auto rounded-2xl bg-white p-0 text-ink shadow-[0_30px_80px_rgba(11,42,58,.45)] backdrop:bg-ink/60"
      onClick={(e) => {
        if (e.target === e.currentTarget) e.currentTarget.close();
      }}
    >
      <div className="relative p-[clamp(20px,3.5vw,40px)]">
        <form
          method="dialog"
          className="absolute top-[clamp(12px,2vw,24px)] right-[clamp(12px,2vw,24px)]"
        >
          <button
            type="submit"
            aria-label="Cerrar"
            className="flex size-11 cursor-pointer items-center justify-center rounded-lg border-0 bg-sand text-ink"
          >
            <svg
              width="20"
              height="20"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth={2}
              aria-hidden="true"
            >
              <path d="M6 6l12 12M18 6L6 18" />
            </svg>
          </button>
        </form>
        {children}
      </div>
    </dialog>
  );
}
