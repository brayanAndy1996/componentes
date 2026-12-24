"use client";
import { type ReactNode, useId, useState } from "react";
import { Icono } from "@/components/ui/iconos";
import type { DisclosureProps } from "@/components/ui/tipos";
import { cx } from "@/lib/cx";

type Clases = { boton: string; titulo?: string; icono?: string; panel: string };

/* El encabezado, su botón y el panel que se despliega. Cada diseño pone las clases. */
export function DisclosureBase({ titulo, icono, children, open, defaultOpen = false, onOpenChange, disabled, nivel = 3, className, clases }: DisclosureProps & { clases: Clases }) {
  const id = useId();
  const [propio, setPropio] = useState(defaultOpen);
  const abierto = open ?? propio;
  const Encabezado = `h${nivel}` as "h3";
  const alternar = () => {
    setPropio(!abierto);
    onOpenChange?.(!abierto);
  };
  return (
    <div className={cx("flex min-w-0 flex-col font-texto text-texto", className)}>
      <Encabezado className="flex min-w-0 justify-center">
        <button type="button" id={`${id}-boton`} aria-expanded={abierto} aria-controls={`${id}-panel`} disabled={disabled} onClick={alternar} className={cx("foco inline-flex min-h-11 min-w-0 cursor-pointer items-center gap-2.5 text-left font-semibold transition-colors duration-150 disabled:cursor-default disabled:opacity-50 motion-reduce:transition-none", clases.boton)}>
          {icono && <span className={cx("grid shrink-0 place-items-center [&_svg]:size-5", clases.icono)}>{icono}</span>}
          <span className={cx("min-w-0", clases.titulo)}>{titulo}</span>
          <Icono de="abajo" className={cx("size-5 transition-transform duration-200 motion-reduce:transition-none", abierto && "rotate-180", clases.icono)} />
        </button>
      </Encabezado>
      <Plegable id={`${id}-panel`} etiqueta={`${id}-boton`} abierto={abierto}>
        <div className={cx("rounded-tarjeta text-[0.9375rem] leading-relaxed text-texto-suave", clases.panel)}>{children}</div>
      </Plegable>
    </div>
  );
}

/* Abre de 0 a la altura del contenido. Cerrado, `inert` lo saca del teclado y
   de los lectores de pantalla. El margen de adentro deja sitio a la sombra. */
function Plegable({ id, etiqueta, abierto, children }: { id: string; etiqueta: string; abierto: boolean; children: ReactNode }) {
  return (
    <div id={id} role="group" aria-labelledby={etiqueta} inert={!abierto} className={cx("-mx-2 grid transition-[grid-template-rows,opacity,visibility] duration-250 ease-out motion-reduce:transition-none", abierto ? "visible grid-rows-[1fr] opacity-100" : "invisible grid-rows-[0fr] opacity-0")}>
      <div className="min-h-0 min-w-0 overflow-hidden px-2">
        <div className="pt-3 pb-2">{children}</div>
      </div>
    </div>
  );
}
