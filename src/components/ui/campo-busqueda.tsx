"use client";
/* Solo en el catálogo: muestra el diseño elegido. Al llevar un estilo a un
   proyecto, este archivo se reemplaza por ese diseño (src/disenos/campo-busqueda/). */
import { useDiseno } from "@/catalogo/elecciones";
import { COMPONENTES } from "@/catalogo/registro";
import type { CampoBusquedaProps } from "@/components/ui/tipos";

export function CampoBusqueda(props: CampoBusquedaProps) {
  const Diseno = COMPONENTES["campo-busqueda"][useDiseno("campo-busqueda")];
  return <Diseno {...props} />;
}
