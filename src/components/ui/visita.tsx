"use client";
/* Solo en el catálogo: muestra el diseño elegido. Al llevar un estilo a un
   proyecto, este archivo se reemplaza por ese diseño (src/disenos/visita/). */
import { useDiseno } from "@/catalogo/elecciones";
import { COMPONENTES } from "@/catalogo/registro";
import type { VisitaProps } from "@/components/ui/tipos";

export function Visita(props: VisitaProps) {
  const Diseno = COMPONENTES.visita[useDiseno("visita")];
  return <Diseno {...props} />;
}
