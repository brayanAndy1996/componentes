"use client";
import { type ComponentProps } from "react";
import { FormularioReserva } from "@/pantallas/formulario-reserva";

/* El formulario de reserva como página completa. Dentro de un diálogo, usa
   directamente FormularioReserva (mira pantallas/lista.tsx). */
export function PantallaFormulario({ titulo = "Nueva reserva", descripcion, ...formulario }: { titulo?: string; descripcion?: string } & ComponentProps<typeof FormularioReserva>) {
  return (
    <div className="mx-auto flex max-w-5xl flex-col gap-7 px-4 py-8 sm:px-6">
      <div className="flex flex-col gap-2">
        <h1 className="titulo text-[calc(2.25rem*var(--escala-titulo))]">{titulo}</h1>
        {descripcion && <p className="text-texto-suave">{descripcion}</p>}
      </div>
      <FormularioReserva {...formulario} />
    </div>
  );
}
