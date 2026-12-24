"use client";
/* Solo en el catálogo: muestra el diseño elegido. Al llevar un estilo a un
   proyecto, este archivo se reemplaza por ese diseño (src/disenos/caja/). */
import { useDiseno } from "@/catalogo/elecciones";
import { COMPONENTES } from "@/catalogo/registro";
import type { CajaProps } from "@/components/ui/tipos";

export function Caja(props: CajaProps) {
  const Diseno = COMPONENTES.caja[useDiseno("caja")];
  return <Diseno {...props} />;
}
