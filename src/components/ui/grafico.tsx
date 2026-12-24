"use client";
/* Solo en el catálogo: muestra el diseño elegido. Al llevar un estilo a un
   proyecto, este archivo se reemplaza por ese diseño (src/disenos/grafico/). */
import { useDiseno } from "@/catalogo/elecciones";
import { COMPONENTES } from "@/catalogo/registro";
import type { GraficoProps } from "@/components/ui/tipos";

export function Grafico(props: GraficoProps) {
  const Diseno = COMPONENTES.grafico[useDiseno("grafico")];
  return <Diseno {...props} />;
}
