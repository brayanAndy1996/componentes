"use client";
import { useId } from "react";
import { claseCaja, claseEtiqueta, MensajeCampo } from "@/components/ui/campo";
import type { AreaTextoProps } from "@/components/ui/tipos";
import { cx } from "@/lib/cx";

/* Texto largo. Crece solo a medida que se escribe. */
export function AreaTexto({ etiqueta, etiquetaOculta, ayuda, error, className, id, disabled, rows = 3, ...resto }: AreaTextoProps) {
  const propio = useId();
  const campo = id ?? propio;
  return (
    <div className={cx("flex min-w-0 flex-col gap-1.5", disabled && "opacity-50", className)}>
      <label htmlFor={campo} className={etiquetaOculta ? "sr-only" : claseEtiqueta}>{etiqueta}</label>
      <textarea
        id={campo}
        rows={rows}
        disabled={disabled}
        aria-invalid={error ? true : undefined}
        aria-describedby={ayuda || error ? `${campo}-msj` : undefined}
        className={cx(claseCaja, "field-sizing-content max-h-72 rounded-[min(var(--radio),16px)] px-3.5 py-2.5 text-base outline-none placeholder:text-texto-suave sm:text-[0.9375rem]", error && "border-peligro")}
        {...resto}
      />
      <MensajeCampo id={`${campo}-msj`} ayuda={ayuda} error={error} />
    </div>
  );
}
