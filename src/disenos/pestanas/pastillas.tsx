"use client";
import { BasePestanas } from "@/components/ui/partes-pestanas";
import type { PestanasProps } from "@/components/ui/tipos";

const CLASES = {
  lista: "max-w-full self-start gap-1 rounded-control bg-superficie-2 p-1",
  pestana: "rounded-[max(calc(var(--radio)-4px),0px)] px-4 text-[0.9375rem] text-texto data-hovered:bg-superficie/60 data-selected:bg-superficie data-selected:text-primario-texto data-selected:shadow-control",
  cuantos: "bg-primario-suave text-primario-texto",
  panel: "pt-6",
};

/* Pastillas: un interruptor compacto, con la elegida en relieve. */
export function Pestanas(props: PestanasProps) {
  return <BasePestanas {...props} clases={CLASES} />;
}
