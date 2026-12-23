"use client";
import { useId, useImperativeHandle, useLayoutEffect, useRef } from "react";
import { MensajeCampo } from "@/components/ui/campo";
import type { CasillaProps } from "@/components/ui/tipos";
import { cx } from "@/lib/cx";

/* La marca se dibuja como un trazo: aparece de un extremo al otro. */
const TRAZO = "pointer-events-none absolute inset-0 m-auto text-sobre-primario opacity-0 [stroke-dasharray:1] [stroke-dashoffset:1] transition-[stroke-dashoffset,opacity] duration-200 ease-out motion-reduce:transition-none";
const MARCADA = "peer-[:checked:not(:indeterminate)]:opacity-100 peer-[:checked:not(:indeterminate)]:[stroke-dashoffset:0]";
const PARCIAL = "peer-indeterminate:opacity-100 peer-indeterminate:[stroke-dashoffset:0]";

/*
 * Tarjeta: se toca en cualquier parte, también sobre la ayuda.
 * Con la etiqueta oculta queda solo el cuadrado, para usarla en una tabla.
 */
export function Casilla({ children, etiquetaOculta, parcial, ayuda, error, className, id, ref, ...resto }: CasillaProps) {
  const propio = useId();
  const campo = id ?? propio;
  const caja = useRef<HTMLInputElement>(null);
  useImperativeHandle(ref, () => caja.current!, []);
  // En HTML, "parcial" solo se puede poner desde el código. El navegador lo quita al hacer clic, así que se repone en cada dibujo.
  useLayoutEffect(() => {
    if (parcial !== undefined) caja.current!.indeterminate = parcial;
  });
  return (
    <div
      className={cx(
        "relative min-w-0 font-texto has-focus-visible:outline-2 has-focus-visible:outline-offset-2 has-focus-visible:outline-primario-texto",
        etiquetaOculta
          ? "inline-block rounded-[min(var(--radio),7px)]"
          : cx(
              "borde w-full rounded-control bg-superficie px-4 py-3.5 shadow-control transition-colors duration-150 motion-reduce:transition-none",
              error
                ? "border-peligro"
                : "has-checked:border-primario-texto has-checked:bg-[color-mix(in_oklab,var(--primario)_7%,var(--superficie))] has-indeterminate:border-primario-texto not-has-checked:not-has-disabled:hover:bg-superficie-2",
            ),
        className,
      )}
    >
      {/* El ::after del texto cubre toda la tarjeta; el texto y el cuadrado quedan por encima. */}
      <label className={cx("flex cursor-pointer items-start gap-4 text-base font-semibold text-texto after:absolute after:inset-0 has-disabled:cursor-default has-disabled:opacity-50", etiquetaOculta && "after:-inset-2.5")}>
        <span className={etiquetaOculta ? "sr-only" : "relative z-1 min-w-0 flex-1"}>{children}</span>
        <span className="relative z-1 mt-[calc((1lh-1.375rem)/2)] size-5.5 shrink-0">
          <input
            ref={caja}
            id={campo}
            type="checkbox"
            aria-invalid={error ? true : undefined}
            aria-describedby={ayuda || error ? `${campo}-msj` : undefined}
            className={cx(
              "peer absolute inset-0 cursor-[inherit] appearance-none rounded-[min(var(--radio),7px)] border-[1.5px] bg-campo outline-none transition-colors duration-150 motion-reduce:transition-none",
              "checked:border-primario checked:bg-primario indeterminate:border-primario indeterminate:bg-primario user-invalid:border-peligro",
              error ? "border-peligro" : "border-texto-suave",
            )}
            {...resto}
          />
          <svg viewBox="0 0 12 12" aria-hidden="true" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" className={cx(TRAZO, MARCADA, "size-3.5")}><path pathLength="1" d="m2 6.4 2.7 2.6L10 3.3" /></svg>
          <svg viewBox="0 0 12 12" aria-hidden="true" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" className={cx(TRAZO, PARCIAL, "size-3.5")}><path pathLength="1" d="M2.5 6h7" /></svg>
        </span>
      </label>
      {(ayuda || error) && <div className={cx("mt-0.5", !etiquetaOculta && "pr-9.5")}><MensajeCampo id={`${campo}-msj`} ayuda={ayuda} error={error} /></div>}
    </div>
  );
}
