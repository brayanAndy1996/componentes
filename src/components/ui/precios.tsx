"use client";
/* Solo en el catálogo: muestra el diseño elegido. Al llevar un estilo a un
   proyecto, este archivo se reemplaza por ese diseño (src/disenos/precios/). */
import { useDiseno } from "@/catalogo/elecciones";
import { COMPONENTES } from "@/catalogo/registro";
import type { PreciosProps } from "@/components/ui/tipos";

export function Precios(props: PreciosProps) {
  const Diseno = COMPONENTES.precios[useDiseno("precios")];
  return <Diseno {...props} />;
}
