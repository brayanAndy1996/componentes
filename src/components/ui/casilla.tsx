"use client";
/* Solo en el catálogo: muestra el diseño elegido. Al llevar un estilo a un
   proyecto, este archivo se reemplaza por ese diseño (src/disenos/casilla/). */
import { useDiseno } from "@/catalogo/elecciones";
import { COMPONENTES } from "@/catalogo/registro";
import type { CasillaProps } from "@/components/ui/tipos";

export function Casilla(props: CasillaProps) {
  const Diseno = COMPONENTES.casilla[useDiseno("casilla")];
  return <Diseno {...props} />;
}
