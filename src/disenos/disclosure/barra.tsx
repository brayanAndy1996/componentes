"use client";
import { DisclosureBase } from "@/components/ui/partes-disclosure";
import type { DisclosureProps } from "@/components/ui/tipos";

/* Barra: ocupa todo el ancho, con la flecha al final. El panel va debajo, un poco más angosto. */
export function Disclosure(props: DisclosureProps) {
  return (
    <DisclosureBase
      {...props}
      clases={{
        boton: "borde w-full rounded-control bg-superficie px-4 py-2 text-texto shadow-control not-disabled:hover:bg-superficie-2",
        titulo: "flex-1",
        icono: "text-texto-suave",
        panel: "borde mx-2.5 bg-[color-mix(in_oklab,var(--superficie)_55%,var(--fondo))] px-5 py-4",
      }}
    />
  );
}
