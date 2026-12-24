"use client";
import { BasePestanas, type ClasesPestanas } from "@/components/ui/partes-pestanas";
import type { PestanasProps } from "@/components/ui/tipos";
import { cx } from "@/lib/cx";

const clases = (columna: boolean): ClasesPestanas => ({
  marco: cx("border-[color-mix(in_oklab,var(--borde)_60%,var(--fondo))]", columna ? "border-l" : "border-b"),
  lista: columna ? undefined : "gap-6",
  pestana: cx("text-texto-suave data-hovered:text-texto data-selected:text-texto", columna ? "px-5" : "px-1"),
  marca: cx("bg-primario-texto", columna ? "inset-y-0 left-0 w-[3px]" : "inset-x-0 bottom-0 h-[3px]"),
  cuantos: "bg-primario-suave text-primario-texto",
  panel: columna ? "pt-2 pl-8" : "pt-6",
});

/* Línea: solo texto, con una raya que se desliza hasta la elegida. */
export function Pestanas(props: PestanasProps) {
  return <BasePestanas {...props} clases={clases} />;
}
