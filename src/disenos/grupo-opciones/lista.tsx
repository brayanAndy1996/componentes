"use client";
import { OpcionesBase } from "@/components/ui/partes-grupo-opciones";
import type { GrupoOpcionesProps } from "@/components/ui/tipos";

/* Lista: las opciones sueltas, sin marco. */
export function GrupoOpciones(props: GrupoOpcionesProps) {
  return <OpcionesBase {...props} />;
}
