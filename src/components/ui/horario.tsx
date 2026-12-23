"use client";
/* Solo en el catálogo: muestra el diseño elegido. Al llevar un estilo a un
   proyecto, este archivo se reemplaza por ese diseño (src/disenos/horario/). */
import { useDiseno } from "@/catalogo/elecciones";
import { COMPONENTES } from "@/catalogo/registro";
import type { HorarioProps } from "@/components/ui/tipos";

export function Horario(props: HorarioProps) {
  const Diseno = COMPONENTES.horario[useDiseno("horario")];
  return <Diseno {...props} />;
}
