"use client";
import { useId, useImperativeHandle, useLayoutEffect, useRef } from "react";
import { MensajeCampo } from "@/components/ui/campo";
import type { CasillaProps } from "@/components/ui/tipos";
import { cx } from "@/lib/cx";

/* La marca se dibuja como un trazo: aparece de un extremo al otro. */
const TRAZO = "pointer-events-none absolute inset-0 m-auto text-sobre-primario opacity-0 [stroke-dasharray:1] [stroke-dashoffset:1] transition-[stroke-dashoffset,opacity] duration-200 ease-out motion-reduce:transition-none";
const MARCADA = "peer-[:checked:not(:indeterminate)]:opacity-100 peer-[:checked:not(:indeterminate)]:[stroke-dashoffset:0]";
const PARCIAL = "peer-indeterminate:opacity-100 peer-indeterminate:[stroke-dashoffset:0]";

/* Amplia: cuadrado grande de borde muy sutil, que se llena al marcarla. */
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
    <div className={cx("inline-flex min-w-0 flex-col font-texto", className)}>
      <label className="group flex min-w-0 cursor-pointer items-start gap-3.5 py-[calc((2.75rem-1lh)/2)] text-[1.0625rem] font-medium text-texto has-disabled:cursor-default has-disabled:opacity-50">
        <span className="relative mt-[calc((1lh-1.375rem)/2)] size-5.5 shrink-0">
          <input
            ref={caja}
            id={campo}
            type="checkbox"
            aria-invalid={error ? true : undefined}
            aria-describedby={ayuda || error ? `${campo}-msj` : undefined}
            className={cx(
              "foco peer absolute inset-0 cursor-[inherit] appearance-none rounded-[min(var(--radio),7px)] border bg-campo transition duration-150 active:scale-92 motion-reduce:transition-none motion-reduce:active:scale-100",
              "checked:border-primario checked:bg-primario indeterminate:border-primario indeterminate:bg-primario user-invalid:border-peligro",
              error ? "border-peligro" : "border-[light-dark(color-mix(in_oklab,var(--borde)_60%,var(--texto-suave)),var(--borde))] group-hover:not-checked:not-indeterminate:not-disabled:border-texto-suave",
            )}
            {...resto}
          />
          <svg viewBox="0 0 12 12" aria-hidden="true" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" className={cx(TRAZO, MARCADA, "size-3.5")}><path pathLength="1" d="m2 6.4 2.7 2.6L10 3.3" /></svg>
          <svg viewBox="0 0 12 12" aria-hidden="true" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" className={cx(TRAZO, PARCIAL, "size-3.5")}><path pathLength="1" d="M2.5 6h7" /></svg>
        </span>
        <span className={etiquetaOculta ? "sr-only" : "min-w-0"}>{children}</span>
      </label>
      {(ayuda || error) && <div className="-mt-1.5 pb-2 pl-9"><MensajeCampo id={`${campo}-msj`} ayuda={ayuda} error={error} /></div>}
    </div>
  );
}
