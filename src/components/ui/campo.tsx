import type { ReactNode } from "react";
import { cx } from "@/lib/cx";

/* La caja de los campos y sus textos: una sola definición para todos. */
export const claseCaja = cx(
  "borde flex min-h-11 w-full items-center rounded-control bg-campo font-texto text-[0.9375rem] text-texto shadow-control transition-[border-color,box-shadow] duration-150",
  "focus-within:border-primario-texto focus-within:ring-3 focus-within:ring-[color-mix(in_oklab,var(--primario-texto)_22%,transparent)]",
);
export const claseEtiqueta = "font-texto text-sm font-semibold text-texto";

export function MensajeCampo({ id, ayuda, error }: { id?: string; ayuda?: ReactNode; error?: ReactNode }) {
  if (!ayuda && !error) return null;
  return (
    <p id={id} className={cx("font-texto text-sm", error ? "font-medium text-peligro" : "text-texto-suave")}>
      {error || ayuda}
    </p>
  );
}
