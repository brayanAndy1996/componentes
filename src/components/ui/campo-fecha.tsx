"use client";
/* Solo en el catálogo: muestra el diseño elegido. Al llevar un estilo a un
   proyecto, este archivo se reemplaza por ese diseño (src/disenos/campo-fecha/). */
import { useDiseno } from "@/catalogo/elecciones";
import { COMPONENTES } from "@/catalogo/registro";
import type { CampoFechaProps } from "@/components/ui/tipos";

export function CampoFecha(props: CampoFechaProps) {
  const Diseno = COMPONENTES["campo-fecha"][useDiseno("campo-fecha")];
  return <Diseno {...props} />;
}
