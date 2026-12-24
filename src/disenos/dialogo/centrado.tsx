"use client";
import { CLASES_CENTRADO, VentanaDialogo } from "@/components/ui/partes-dialogo";
import type { DialogoProps } from "@/components/ui/tipos";

export const CLASES = CLASES_CENTRADO;

/* Centrado: la ventana clásica, en medio de la pantalla. */
export function Dialogo(props: DialogoProps) {
  return <VentanaDialogo clases={CLASES} {...props} />;
}
