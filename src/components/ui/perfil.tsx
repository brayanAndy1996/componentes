"use client";
/* Solo en el catálogo: muestra el diseño elegido. Al llevar un estilo a un
   proyecto, este archivo se reemplaza por ese diseño (src/disenos/perfil/). */
import { useDiseno } from "@/catalogo/elecciones";
import { COMPONENTES } from "@/catalogo/registro";
import type { PerfilProps } from "@/components/ui/tipos";

export function Perfil(props: PerfilProps) {
  const Diseno = COMPONENTES.perfil[useDiseno("perfil")];
  return <Diseno {...props} />;
}
