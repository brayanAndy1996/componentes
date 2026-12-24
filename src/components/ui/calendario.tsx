"use client";
/* Solo en el catálogo: muestra el diseño elegido. Al llevar un estilo a un
   proyecto, este archivo se reemplaza por ese diseño (src/disenos/calendario/). */
import { useDiseno } from "@/catalogo/elecciones";
import { COMPONENTES } from "@/catalogo/registro";
import type { CalendarioProps } from "@/components/ui/tipos";

export function Calendario(props: CalendarioProps) {
  const Diseno = COMPONENTES.calendario[useDiseno("calendario")];
  return <Diseno {...props} />;
}
