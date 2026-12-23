import type { ReactNode } from "react";
import { cx } from "@/lib/cx";

const TONOS = {
  exito: "bg-exito-suave text-exito",
  aviso: "bg-aviso-suave text-aviso",
  peligro: "bg-peligro-suave text-peligro",
  info: "bg-info-suave text-info",
  neutro: "bg-superficie-2 text-texto",
};
export type Tono = keyof typeof TONOS;

/* Etiqueta de estado: pagado, pendiente, agotado... */
export function Estado({ tono = "neutro", children }: { tono?: Tono; children: ReactNode }) {
  return (
    <span className={cx("inline-flex items-center gap-1.5 whitespace-nowrap rounded-pastilla px-2.5 py-1 font-texto text-[0.8125rem] font-semibold leading-none", TONOS[tono])}>
      <span className="size-1.5 rounded-full bg-current" aria-hidden="true" />
      {children}
    </span>
  );
}
