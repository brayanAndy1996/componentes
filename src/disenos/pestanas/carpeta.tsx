"use client";
import { BasePestanas, type ClasesPestanas } from "@/components/ui/partes-pestanas";
import type { PestanasProps } from "@/components/ui/tipos";
import { cx } from "@/lib/cx";

/* La lista se monta sobre el borde del panel, y la elegida lo tapa: quedan unidas. */
const clases = (columna: boolean): ClasesPestanas => ({
  marco: cx("z-1", columna ? "-mr-(--grosor) py-(--radio-tarjeta)" : "-mb-(--grosor) px-[min(var(--radio-tarjeta),24px)]"),
  lista: "gap-1.5",
  pestana: cx(
    "borde bg-superficie-2 px-4 text-[0.9375rem] text-texto data-hovered:bg-superficie data-selected:bg-superficie data-selected:text-primario-texto",
    columna ? "rounded-l-[min(var(--radio),14px)] data-selected:border-r-superficie" : "rounded-t-[min(var(--radio),14px)] data-selected:border-b-superficie",
  ),
  cuantos: "bg-primario text-sobre-primario",
  panel: cx("borde rounded-tarjeta! bg-superficie p-3.5 shadow-tarjeta sm:p-6", columna && "self-stretch"),
});

/* Carpeta: la pestaña elegida y su contenido forman una sola pieza. */
export function Pestanas(props: PestanasProps) {
  return <BasePestanas {...props} clases={clases} />;
}
