"use client";
/* Solo en el catálogo: muestra el diseño elegido. Al llevar un estilo a un
   proyecto, este archivo se reemplaza por ese diseño (src/disenos/menu/). */
import { useDiseno } from "@/catalogo/elecciones";
import { COMPONENTES } from "@/catalogo/registro";
import type { MenuProps } from "@/components/ui/tipos";

export function Menu(props: MenuProps) {
  const Diseno = COMPONENTES.menu[useDiseno("menu")];
  return <Diseno {...props} />;
}
