"use client";
/* Solo en el catálogo: muestra el diseño elegido. Al llevar un estilo a un
   proyecto, este archivo se reemplaza por ese diseño (src/disenos/dialogo/). */
import { useDiseno } from "@/catalogo/elecciones";
import { COMPONENTES } from "@/catalogo/registro";
import type { DialogoProps } from "@/components/ui/tipos";

export function Dialogo(props: DialogoProps) {
  const Diseno = COMPONENTES.dialogo[useDiseno("dialogo")];
  return <Diseno {...props} />;
}
