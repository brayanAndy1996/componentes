"use client";
import { type ReactNode, type RefObject, useEffect, useId, useRef, useState } from "react";
import { MensajeCampo } from "@/components/ui/campo";
import type { GrupoCasillasProps } from "@/components/ui/tipos";
import { cx } from "@/lib/cx";

/* Lo que está marcado, y "seleccionar todas". Las opciones deshabilitadas no cambian. */
export function useGrupoCasillas({ opciones, value, defaultValue = [], onChange, disabled }: GrupoCasillasProps) {
  const [inicial] = useState(defaultValue);
  const [propios, setPropios] = useState(defaultValue);
  const marco = useRef<HTMLDivElement>(null);
  const elegidos = value ?? propios;

  // Al vaciar el formulario (reset), vuelve a lo que traía marcado.
  useEffect(() => {
    const form = marco.current?.closest("form");
    const alVaciar = () => setPropios(inicial);
    form?.addEventListener("reset", alVaciar);
    return () => form?.removeEventListener("reset", alVaciar);
  }, [inicial]);

  const cambiar = (esta: (valor: string) => boolean) => {
    const nuevos = opciones.filter((o) => esta(o.valor)).map((o) => o.valor);
    setPropios(nuevos);
    onChange?.(nuevos);
  };
  const libres = disabled ? [] : opciones.filter((o) => !o.disabled).map((o) => o.valor);
  const marcadas = opciones.filter((o) => elegidos.includes(o.valor)).length;
  const completo = libres.length ? libres.every((v) => elegidos.includes(v)) : marcadas === opciones.length;
  return {
    marco,
    vacio: marcadas === 0,
    marcada: (valor: string) => elegidos.includes(valor),
    alternar: (valor: string, si: boolean) => cambiar((v) => (v === valor ? si : elegidos.includes(v))),
    todas: {
      checked: completo,
      parcial: marcadas > 0 && !completo,
      disabled: !libres.length,
      alternar: () => cambiar((v) => (libres.includes(v) ? !completo : elegidos.includes(v))),
    },
  };
}

/* Otro color cambia las variables del estilo solo dentro del grupo. */
const COLORES = {
  primario: "",
  exito: "[--tono:var(--exito)]",
  aviso: "[--tono:var(--aviso)]",
  info: "[--tono:var(--info)]",
};
const CON_TONO = "[--primario:var(--tono)] [--primario-texto:var(--tono)] [--sobre-primario:var(--superficie)] [--campo:color-mix(in_oklab,var(--tono)_13%,var(--superficie))]";

/* El título, la ayuda y el error que rodean a las opciones. */
export function MarcoGrupo({ rol = "group", marco, etiqueta, etiquetaOculta, ayuda, error, required, color = "primario", className, children }: Pick<GrupoCasillasProps, "etiqueta" | "etiquetaOculta" | "ayuda" | "error" | "required" | "color" | "className"> & { rol?: "group" | "radiogroup"; marco: RefObject<HTMLDivElement | null>; children: ReactNode }) {
  const id = useId();
  return (
    <div
      ref={marco}
      role={rol}
      aria-required={rol === "radiogroup" && required ? true : undefined}
      aria-invalid={rol === "radiogroup" && error ? true : undefined}
      aria-labelledby={`${id}-titulo`}
      aria-describedby={cx(ayuda && `${id}-ayuda`, error && `${id}-error`) || undefined}
      className={cx("flex min-w-0 flex-col gap-2 font-texto text-texto", COLORES[color], color !== "primario" && CON_TONO, className)}
    >
      <div className="flex flex-col gap-0.5">
        <p id={`${id}-titulo`} className={etiquetaOculta ? "sr-only" : "text-base font-semibold"}>
          {etiqueta}
          {required && <><span aria-hidden="true" className="ml-0.5 text-peligro">*</span><span className="sr-only"> (obligatorio)</span></>}
        </p>
        <MensajeCampo id={`${id}-ayuda`} ayuda={ayuda} />
      </div>
      {children}
      <MensajeCampo id={`${id}-error`} error={error} />
    </div>
  );
}
