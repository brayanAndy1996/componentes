"use client";
import { CuerpoBusqueda } from "@/components/ui/partes-busqueda";
import type { CampoBusquedaProps } from "@/components/ui/tipos";

const CAJA = "flex min-h-12 w-full items-center gap-3 rounded-full border-2 border-[light-dark(var(--borde),transparent)] bg-superficie-2 px-4.5 font-texto text-texto transition-colors duration-150 focus-within:border-primario-texto focus-within:bg-campo motion-reduce:transition-none";

/* Píldora: rellena, más alta y siempre redonda. El borde toma el color de la marca al escribir. */
export function CampoBusqueda(props: CampoBusquedaProps) {
  return <CuerpoBusqueda {...props} claseCaja={CAJA} />;
}
