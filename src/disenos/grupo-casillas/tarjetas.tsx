"use client";
import { type ComponentProps, type ReactNode, useId, useLayoutEffect, useRef } from "react";
import { MensajeCampo } from "@/components/ui/campo";
import { MarcoGrupo, useGrupoCasillas } from "@/components/ui/partes-grupo-casillas";
import type { GrupoCasillasProps } from "@/components/ui/tipos";
import { cx } from "@/lib/cx";

/* Tarjetas: cada opción es una tarjeta con su ícono y un círculo que se llena. */
export function GrupoCasillas(props: GrupoCasillasProps) {
  const { opciones, todas, name, disabled, required, error } = props;
  const grupo = useGrupoCasillas(props);
  return (
    <MarcoGrupo {...props} marco={grupo.marco}>
      <div className="mt-1 flex flex-col gap-3">
        {todas && (
          <Tarjeta texto={todas} checked={grupo.todas.checked} parcial={grupo.todas.parcial} disabled={grupo.todas.disabled} onChange={grupo.todas.alternar} />
        )}
        {opciones.map((o) => (
          <Tarjeta
            key={o.valor}
            texto={o.texto}
            ayuda={o.ayuda}
            icono={o.icono}
            name={name}
            value={o.valor}
            checked={grupo.marcada(o.valor)}
            disabled={disabled || o.disabled}
            required={required && grupo.vacio}
            aria-invalid={error ? true : undefined}
            onChange={(e) => grupo.alternar(o.valor, e.target.checked)}
          />
        ))}
      </div>
    </MarcoGrupo>
  );
}

const TRAZO = "pointer-events-none absolute inset-0 m-auto size-3.5 text-sobre-primario opacity-0 [stroke-dasharray:1] [stroke-dashoffset:1] transition-[stroke-dashoffset,opacity] duration-200 ease-out motion-reduce:transition-none";

function Tarjeta({ texto, ayuda, icono, parcial = false, ...resto }: ComponentProps<"input"> & { texto: string; ayuda?: ReactNode; icono?: ReactNode; parcial?: boolean }) {
  const id = useId();
  const caja = useRef<HTMLInputElement>(null);
  // En HTML, "parcial" solo se puede poner desde el código, y el navegador lo quita al hacer clic.
  useLayoutEffect(() => {
    caja.current!.indeterminate = parcial;
  });
  return (
    <div
      className={cx(
        "relative flex min-w-0 items-start gap-4 rounded-tarjeta border-2 border-[color-mix(in_oklab,var(--borde)_45%,var(--superficie))] bg-superficie px-5 py-4 transition-colors duration-150 motion-reduce:transition-none",
        "has-focus-visible:outline-2 has-focus-visible:outline-offset-2 has-focus-visible:outline-primario-texto",
        resto["aria-invalid"] ? "border-peligro" : "has-checked:border-primario-texto has-indeterminate:border-primario-texto not-has-disabled:hover:bg-[color-mix(in_oklab,var(--superficie-2)_50%,var(--superficie))]",
      )}
    >
      {icono && <span className={cx("grid h-6 shrink-0 place-items-center text-primario-texto [&_svg]:size-6", resto.disabled && "opacity-50")}>{icono}</span>}
      <div className="min-w-0 flex-1">
        {/* El ::after del texto cubre toda la tarjeta. */}
        <label htmlFor={id} className={cx("block text-base font-semibold after:absolute after:inset-0", resto.disabled ? "text-texto/50" : "cursor-pointer")}>{texto}</label>
        <MensajeCampo id={`${id}-msj`} ayuda={ayuda} />
      </div>
      <span className={cx("relative z-1 size-6 shrink-0", resto.disabled && "opacity-50")}>
        <input
          ref={caja}
          id={id}
          type="checkbox"
          aria-describedby={ayuda ? `${id}-msj` : undefined}
          className="peer absolute inset-0 cursor-pointer appearance-none rounded-full border border-[light-dark(color-mix(in_oklab,var(--borde)_60%,var(--texto-suave)),var(--borde))] bg-campo outline-none transition-colors duration-150 checked:border-primario checked:bg-primario indeterminate:border-primario indeterminate:bg-primario disabled:cursor-default motion-reduce:transition-none"
          {...resto}
        />
        <svg viewBox="0 0 12 12" aria-hidden="true" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" className={cx(TRAZO, "peer-[:checked:not(:indeterminate)]:opacity-100 peer-[:checked:not(:indeterminate)]:[stroke-dashoffset:0]")}><path pathLength="1" d="m2 6.4 2.7 2.6L10 3.3" /></svg>
        <svg viewBox="0 0 12 12" aria-hidden="true" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" className={cx(TRAZO, "peer-indeterminate:opacity-100 peer-indeterminate:[stroke-dashoffset:0]")}><path pathLength="1" d="M2.5 6h7" /></svg>
      </span>
    </div>
  );
}
