"use client";
/* Solo en el catálogo: muestra el diseño elegido. Al llevar un estilo a un
   proyecto, este archivo se reemplaza por ese diseño (src/disenos/disclosure/). */
import { useDiseno } from "@/catalogo/elecciones";
import { COMPONENTES } from "@/catalogo/registro";
import type { DisclosureProps } from "@/components/ui/tipos";

export function Disclosure(props: DisclosureProps) {
  const Diseno = COMPONENTES["disclosure"][useDiseno("disclosure")];
  return <Diseno {...props} />;
}
