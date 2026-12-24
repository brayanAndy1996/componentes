"use client";
/* Solo en el catálogo: muestra el diseño elegido. Al llevar un estilo a un
   proyecto, este archivo se reemplaza por ese diseño (src/disenos/resumen/). */
import { useDiseno } from "@/catalogo/elecciones";
import { COMPONENTES } from "@/catalogo/registro";
import type { ResumenProps } from "@/components/ui/tipos";

export function Resumen(props: ResumenProps) {
  const Diseno = COMPONENTES.resumen[useDiseno("resumen")];
  return <Diseno {...props} />;
}
