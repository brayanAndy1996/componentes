"use client";
import { DisclosureBase } from "@/components/ui/partes-disclosure";
import type { DisclosureProps } from "@/components/ui/tipos";

/* Píldora: un botón al centro, y debajo una tarjeta amplia con el contenido. */
export function Disclosure(props: DisclosureProps) {
  return (
    <DisclosureBase
      {...props}
      clases={{
        boton: "max-w-full rounded-pastilla bg-superficie-2 px-5 py-2 text-primario-texto not-disabled:hover:bg-[color-mix(in_oklab,var(--superficie-2)_88%,var(--texto))]",
        panel: "borde bg-superficie p-5 shadow-tarjeta sm:p-7",
      }}
    />
  );
}
