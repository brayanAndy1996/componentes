"use client";
import { claseCaja } from "@/components/ui/campo";
import { CuerpoBusqueda } from "@/components/ui/partes-busqueda";
import type { CampoBusquedaProps } from "@/components/ui/tipos";
import { cx } from "@/lib/cx";

/* Clásica: la misma caja que los demás campos, con la lupa a la izquierda. */
export function CampoBusqueda(props: CampoBusquedaProps) {
  return <CuerpoBusqueda {...props} claseCaja={cx(claseCaja, "gap-2.5 px-3.5")} />;
}
