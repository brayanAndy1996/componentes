"use client";
/* Solo en el catálogo: dibuja con el juego de íconos del estilo. Al llevar un
   estilo a un proyecto, este archivo se reemplaza por src/iconos/<juego>.tsx. */
import type { ComponentProps } from "react";
import { useJuego } from "@/catalogo/elecciones";
import * as linea from "@/iconos/linea";
import * as sharp from "@/iconos/sharp";

export type { IconoId } from "@/iconos/linea";

export const JUEGOS_DIBUJADOS = { linea, sharp };

export function Icono(props: ComponentProps<typeof linea.Icono>) {
  const { Icono: Dibujo } = JUEGOS_DIBUJADOS[useJuego()];
  return <Dibujo {...props} />;
}

export function Girando(props: ComponentProps<typeof linea.Girando>) {
  const { Girando: Dibujo } = JUEGOS_DIBUJADOS[useJuego()];
  return <Dibujo {...props} />;
}
