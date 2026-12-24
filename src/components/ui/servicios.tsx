"use client";
/* Solo en el catálogo: muestra el diseño elegido. Al llevar un estilo a un
   proyecto, este archivo se reemplaza por ese diseño (src/disenos/servicios/). */
import { useDiseno } from "@/catalogo/elecciones";
import { COMPONENTES } from "@/catalogo/registro";
import type { ServiciosProps } from "@/components/ui/tipos";

export function Servicios(props: ServiciosProps) {
  const Diseno = COMPONENTES.servicios[useDiseno("servicios")];
  return <Diseno {...props} />;
}
