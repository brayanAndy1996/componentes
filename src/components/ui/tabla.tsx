"use client";
/* Solo en el catálogo: muestra el diseño elegido. Al llevar un estilo a un
   proyecto, este archivo se reemplaza por ese diseño (src/disenos/tabla/). */
import { useDiseno } from "@/catalogo/elecciones";
import { COMPONENTES } from "@/catalogo/registro";
import type { TablaProps } from "@/components/ui/tipos";

export function Tabla<T>(props: TablaProps<T>) {
  const Diseno = COMPONENTES.tabla[useDiseno("tabla")];
  return <Diseno {...props} />;
}
