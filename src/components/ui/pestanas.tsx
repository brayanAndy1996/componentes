"use client";
/* Solo en el catálogo: muestra el diseño elegido. Al llevar un estilo a un
   proyecto, este archivo se reemplaza por ese diseño (src/disenos/pestanas/). */
import { useDiseno } from "@/catalogo/elecciones";
import { COMPONENTES } from "@/catalogo/registro";
import type { PestanasProps } from "@/components/ui/tipos";

export function Pestanas(props: PestanasProps) {
  const Diseno = COMPONENTES.pestanas[useDiseno("pestanas")];
  return <Diseno {...props} />;
}
