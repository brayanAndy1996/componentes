import type { ReactNode } from "react";
import { cx } from "@/lib/cx";

export const iniciales = (nombre: string) => nombre.trim().split(/\s+/).slice(0, 2).map((p) => p[0]).join("").toUpperCase();

/* La foto de una persona, o sus iniciales. El nombre siempre va escrito al lado. */
export function Avatar({ nombre, foto, className }: { nombre: string; foto?: ReactNode; className?: string }) {
  return (
    <span aria-hidden="true" className={cx("grid shrink-0 place-items-center overflow-hidden rounded-full font-bold *:size-full *:object-cover", className ?? "size-9 bg-primario-suave text-sm text-primario-texto")}>
      {foto ?? iniciales(nombre)}
    </span>
  );
}
