import type { ReactNode } from "react";

/*
 * Barra que flota al pie de la página: el detalle de lo elegido o qué hacer con
 * lo marcado. Déjala siempre en la página, vacía si no hay nada: así un lector
 * de pantalla avisa cuando aparece algo.
 */
export function BarraFlotante({ children }: { children?: ReactNode }) {
  return (
    <div aria-live="polite" className="pointer-events-none sticky bottom-[calc(var(--menu-inferior,0px)+1rem)] z-5 flex justify-center">
      {children && <div className="borde pointer-events-auto flex w-full max-w-2xl flex-wrap items-center gap-x-6 gap-y-3 rounded-[min(var(--radio-tarjeta),20px)] bg-superficie p-4 font-texto text-texto shadow-flotante">{children}</div>}
    </div>
  );
}
