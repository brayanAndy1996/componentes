"use client";
import { OpcionesBase } from "@/components/ui/partes-grupo-opciones";
import type { GrupoOpcionesProps } from "@/components/ui/tipos";
import { cx } from "@/lib/cx";

/* Panel: la pregunta y sus opciones dentro de una tarjeta. */
export function GrupoOpciones({ className, ...props }: GrupoOpcionesProps) {
  const primario = !props.color || props.color === "primario";
  return <OpcionesBase {...props} className={cx("borde rounded-tarjeta bg-superficie p-5 shadow-tarjeta sm:p-7", primario && "[--campo:light-dark(var(--superficie),var(--superficie-2))]", className)} />;
}
