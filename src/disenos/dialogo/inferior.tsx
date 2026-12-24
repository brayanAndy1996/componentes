"use client";
import { type ClasesDialogo, claseVelo, claseVentana, VentanaDialogo } from "@/components/ui/partes-dialogo";
import type { DialogoProps } from "@/components/ui/tipos";

const ventana = `${claseVentana} borde max-h-[94%] w-full overflow-hidden rounded-t-[min(var(--radio-tarjeta),28px)] border-b-0 pb-[env(safe-area-inset-bottom)] data-entering:translate-y-full data-exiting:translate-y-full`;
export const CLASES: ClasesDialogo = {
  velo: `${claseVelo} flex items-end justify-center overflow-hidden`,
  ventana: { sm: `${ventana} @lg:max-w-md`, md: `${ventana} @lg:max-w-xl`, lg: `${ventana} @lg:max-w-3xl` },
  asa: true,
};

/* Inferior: sube desde abajo, con los botones al alcance del pulgar. */
export function Dialogo(props: DialogoProps) {
  return <VentanaDialogo clases={CLASES} {...props} />;
}
