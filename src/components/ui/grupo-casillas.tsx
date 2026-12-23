"use client";
/* Solo en el catálogo: muestra el diseño elegido. Al llevar un estilo a un
   proyecto, este archivo se reemplaza por ese diseño (src/disenos/grupo-casillas/). */
import { useDiseno } from "@/catalogo/elecciones";
import { COMPONENTES } from "@/catalogo/registro";
import type { GrupoCasillasProps } from "@/components/ui/tipos";

export function GrupoCasillas(props: GrupoCasillasProps) {
  const Diseno = COMPONENTES["grupo-casillas"][useDiseno("grupo-casillas")];
  return <Diseno {...props} />;
}
