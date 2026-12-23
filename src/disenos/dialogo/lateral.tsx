"use client";
import { CLASES_CENTRADO, type ClasesDialogo, claseVelo, claseVentana, VentanaDialogo } from "@/components/ui/partes-dialogo";
import type { DialogoProps } from "@/components/ui/tipos";

const ventana = `${claseVentana} h-full w-full overflow-hidden @lg:borde @lg:border-y-0 @lg:border-r-0 @lg:rounded-l-[min(var(--radio-tarjeta),28px)] data-entering:translate-x-full data-exiting:translate-x-full`;
export const CLASES: ClasesDialogo = {
  velo: `${claseVelo} flex justify-end overflow-hidden`,
  ventana: { sm: `${ventana} @lg:max-w-sm`, md: `${ventana} @lg:max-w-md`, lg: `${ventana} @lg:max-w-2xl` },
};

/* Lateral: entra desde la derecha y deja ver la lista. En celular ocupa todo.
   Las confirmaciones (alerta) son cortas y salen centradas. */
export function Dialogo(props: DialogoProps) {
  return <VentanaDialogo clases={props.alerta ? CLASES_CENTRADO : CLASES} {...props} />;
}
