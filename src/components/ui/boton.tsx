"use client";
/* Solo en el catálogo: muestra el diseño elegido. Al llevar un estilo a un
   proyecto, este archivo se reemplaza por ese diseño (src/disenos/boton/). */
import { useDiseno } from "@/catalogo/elecciones";
import { COMPONENTES } from "@/catalogo/registro";
import type { BotonProps } from "@/components/ui/tipos";

export function Boton(props: BotonProps) {
  const Diseno = COMPONENTES.boton[useDiseno("boton")];
  return <Diseno {...props} />;
}
