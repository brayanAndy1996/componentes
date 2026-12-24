"use client";
import { BasePestanas, type ClasesPestanas } from "@/components/ui/partes-pestanas";
import type { PestanasProps } from "@/components/ui/tipos";

const clases = (columna: boolean): ClasesPestanas => ({
  marco: "borde self-start rounded-control bg-[color-mix(in_oklab,var(--primario)_5%,var(--superficie))] p-1",
  pestana: "rounded-[max(calc(var(--radio)-4px),0px)] px-4.5 text-[0.9375rem] text-texto-suave data-hovered:text-texto data-selected:text-sobre-primario",
  marca: "inset-0 rounded-[max(calc(var(--radio)-4px),0px)] bg-primario",
  cuantos: "bg-superficie text-primario-texto",
  panel: columna ? "pt-3 pl-8" : "pt-6",
});

/* Relleno: la elegida se pinta con el color de la marca. */
export function Pestanas(props: PestanasProps) {
  return <BasePestanas {...props} clases={clases} />;
}
