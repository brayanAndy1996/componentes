"use client";
import { BasePestanas, type ClasesPestanas } from "@/components/ui/partes-pestanas";
import type { PestanasProps } from "@/components/ui/tipos";
import { cx } from "@/lib/cx";

const clases = (columna: boolean): ClasesPestanas => ({
  marco: cx("self-start bg-superficie-2 p-1", columna ? "rounded-[min(var(--radio-pastilla),1.625rem)]" : "rounded-pastilla"),
  pestana: "rounded-pastilla px-4.5 text-[0.9375rem] text-[color-mix(in_oklab,var(--texto)_78%,var(--superficie-2))] data-hovered:text-texto data-selected:text-texto",
  marca: "inset-0 rounded-pastilla bg-[light-dark(var(--superficie),color-mix(in_oklab,var(--texto)_20%,var(--superficie-2)))] shadow-control",
  cuantos: "bg-primario-suave text-primario-texto",
  panel: columna ? "pt-3 pl-8" : "pt-6",
});

/* Pastillas: una cápsula, con la elegida en relieve. */
export function Pestanas(props: PestanasProps) {
  return <BasePestanas {...props} clases={clases} />;
}
