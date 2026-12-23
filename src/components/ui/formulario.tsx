"use client";
/* Solo en el catálogo: muestra el diseño elegido. Al llevar un estilo a un
   proyecto, este archivo se reemplaza por ese diseño (src/disenos/formulario/). */
import { useDiseno } from "@/catalogo/elecciones";
import { COMPONENTES } from "@/catalogo/registro";
import type { FormularioProps } from "@/components/ui/tipos";

export function Formulario(props: FormularioProps) {
  const Diseno = COMPONENTES.formulario[useDiseno("formulario")];
  return <Diseno {...props} />;
}
