"use client";
/* Solo en el catálogo: muestra el diseño elegido. Al llevar un estilo a un
   proyecto, este archivo se reemplaza por ese diseño (src/disenos/grupo-opciones/). */
import { useDiseno } from "@/catalogo/elecciones";
import { COMPONENTES } from "@/catalogo/registro";
import type { GrupoOpcionesProps } from "@/components/ui/tipos";

export function GrupoOpciones(props: GrupoOpcionesProps) {
  const Diseno = COMPONENTES["grupo-opciones"][useDiseno("grupo-opciones")];
  return <Diseno {...props} />;
}
