"use client";
/* Solo en el catálogo: muestra el diseño elegido. Al llevar un estilo a un
   proyecto, este archivo se reemplaza por ese diseño (src/disenos/portada/). */
import { useDiseno } from "@/catalogo/elecciones";
import { COMPONENTES } from "@/catalogo/registro";
import type { PortadaProps } from "@/components/ui/tipos";

export function Portada(props: PortadaProps) {
  const Diseno = COMPONENTES.portada[useDiseno("portada")];
  return <Diseno {...props} />;
}
