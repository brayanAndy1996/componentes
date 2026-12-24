"use client";
/* Solo en el catálogo: muestra el diseño elegido. Al llevar un estilo a un
   proyecto, este archivo se reemplaza por ese diseño (src/disenos/campo-rango/). */
import { useDiseno } from "@/catalogo/elecciones";
import { COMPONENTES } from "@/catalogo/registro";
import type { CampoRangoProps } from "@/components/ui/tipos";

export function CampoRango(props: CampoRangoProps) {
  const Diseno = COMPONENTES["campo-rango"][useDiseno("campo-rango")];
  return <Diseno {...props} />;
}
