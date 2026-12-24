"use client";
import { BasePestanas } from "@/components/ui/partes-pestanas";
import type { PestanasProps } from "@/components/ui/tipos";

const CLASES = {
  lista: "gap-6 border-b border-[color-mix(in_oklab,var(--borde)_60%,var(--fondo))]",
  pestana: "border-b-[3px] border-transparent px-1 text-texto-suave data-hovered:text-texto data-selected:border-primario-texto data-selected:text-texto",
  cuantos: "bg-primario-suave text-primario-texto",
  panel: "pt-6",
};

/* Línea: solo texto, con la elegida subrayada. */
export function Pestanas(props: PestanasProps) {
  return <BasePestanas {...props} clases={CLASES} />;
}
