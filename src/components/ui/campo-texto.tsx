"use client";
import { useId, useState } from "react";
import { claseCaja, claseEtiqueta, MensajeCampo } from "@/components/ui/campo";
import { Icono } from "@/components/ui/iconos";
import type { CampoTextoProps } from "@/components/ui/tipos";
import { cx } from "@/lib/cx";

export function CampoTexto({ etiqueta, etiquetaOculta, ayuda, error, icono, className, type = "text", id, disabled, ...resto }: CampoTextoProps) {
  const propio = useId();
  const campo = id ?? propio;
  const [visible, setVisible] = useState(false);
  const esClave = type === "password";
  return (
    <div className={cx("flex min-w-0 flex-col gap-1.5", disabled && "opacity-50", className)}>
      <label htmlFor={campo} className={etiquetaOculta ? "sr-only" : claseEtiqueta}>{etiqueta}</label>
      <div className={cx(claseCaja, "gap-2.5 px-3.5", error && "border-peligro")}>
        {icono && <span className="text-texto-suave">{icono}</span>}
        <input
          id={campo}
          type={esClave && visible ? "text" : type}
          disabled={disabled}
          aria-invalid={error ? true : undefined}
          aria-describedby={ayuda || error ? `${campo}-msj` : undefined}
          className="h-10 w-full min-w-0 bg-transparent text-base outline-none placeholder:text-texto-suave sm:text-[0.9375rem] [&::-webkit-search-cancel-button]:hidden"
          {...resto}
        />
        {esClave && (
          <button type="button" onClick={() => setVisible((v) => !v)} aria-label={visible ? "Ocultar contraseña" : "Mostrar contraseña"} className="foco -mr-2 grid size-9 cursor-pointer place-items-center rounded-control text-texto-suave hover:text-texto">
            <Icono de={visible ? "ocultar" : "ver"} />
          </button>
        )}
      </div>
      <MensajeCampo id={`${campo}-msj`} ayuda={ayuda} error={error} />
    </div>
  );
}
