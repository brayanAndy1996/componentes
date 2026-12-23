"use client";
import { useId, useImperativeHandle, useLayoutEffect, useRef } from "react";
import { MensajeCampo } from "@/components/ui/campo";
import type { CasillaProps } from "@/components/ui/tipos";
import { cx } from "@/lib/cx";

/* Compacta: cuadrado chico con borde bien visible y poco espacio alrededor. */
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
      <label className="flex min-w-0 cursor-pointer items-start gap-2.5 py-[calc((2.25rem-1lh)/2)] text-[0.9375rem] text-texto has-disabled:cursor-default has-disabled:opacity-50">
        <span className="relative mt-[calc((1lh-1.25rem)/2)] grid size-5 shrink-0 place-items-center">
          <input
            ref={caja}
            id={campo}
            type="checkbox"
            aria-invalid={error ? true : undefined}
            aria-describedby={ayuda || error ? `${campo}-msj` : undefined}
            className={cx(
              "foco peer absolute inset-0 cursor-[inherit] appearance-none rounded-[min(var(--radio),6px)] border-[1.5px] bg-campo transition-colors",
              "checked:border-primario checked:bg-primario indeterminate:border-primario indeterminate:bg-primario user-invalid:border-peligro",
              error ? "border-peligro" : "border-texto-suave",
            )}
            {...resto}
          />
          <svg viewBox="0 0 12 12" aria-hidden="true" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="pointer-events-none relative size-3 text-sobre-primario opacity-0 peer-checked:opacity-100 peer-indeterminate:opacity-100">
            <path d="m2 6.5 2.6 2.5L10 3.2" className="in-[:indeterminate~svg]:hidden" />
            <path d="M2.5 6h7" className="not-in-[:indeterminate~svg]:hidden" />
          </svg>
        </span>
        <span className={etiquetaOculta ? "sr-only" : "min-w-0"}>{children}</span>
      </label>
      {(ayuda || error) && <div className="-mt-1 pb-1.5 pl-7.5"><MensajeCampo id={`${campo}-msj`} ayuda={ayuda} error={error} /></div>}
    </div>
  );
}
