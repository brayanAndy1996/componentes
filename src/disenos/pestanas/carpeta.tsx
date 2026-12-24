"use client";
import { BasePestanas } from "@/components/ui/partes-pestanas";
import type { PestanasProps } from "@/components/ui/tipos";

const CLASES = {
  // La lista se monta sobre el borde del panel, y la elegida lo tapa: quedan unidas.
  lista: "relative z-1 -mb-(--grosor) gap-1.5 px-[min(var(--radio-tarjeta),24px)]",
  pestana: "borde rounded-t-[min(var(--radio),14px)] bg-superficie-2 px-4 text-[0.9375rem] text-texto data-hovered:bg-superficie data-selected:border-b-superficie data-selected:bg-superficie data-selected:text-primario-texto",
  cuantos: "bg-primario text-sobre-primario",
  panel: "borde rounded-tarjeta! bg-superficie p-3.5 shadow-tarjeta sm:p-6",
};

/* Carpeta: la pestaña elegida y su contenido forman una sola pieza. */
export function Pestanas(props: PestanasProps) {
  return <BasePestanas {...props} clases={CLASES} />;
}
