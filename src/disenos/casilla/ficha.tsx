"use client";
import { useId, useImperativeHandle, useLayoutEffect, useRef } from "react";
import { MensajeCampo } from "@/components/ui/campo";
import type { CasillaProps } from "@/components/ui/tipos";
import { cx } from "@/lib/cx";

/* Ficha: una píldora que se llena. El signo + pasa a ser la marca. */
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
    <div className={cx("inline-flex min-w-0 flex-col items-start gap-1.5 font-texto", className)}>
      <label
        className={cx(
          "inline-flex min-h-11 min-w-11 cursor-pointer items-center justify-center gap-2 rounded-[min(var(--radio-pastilla),1.375rem)] border bg-superficie py-2 text-[0.9375rem] leading-tight font-medium text-texto transition duration-150 active:scale-[0.97] motion-reduce:transition-none motion-reduce:active:scale-100",
          "has-checked:border-primario has-checked:bg-primario has-checked:text-sobre-primario has-indeterminate:border-primario-texto has-indeterminate:bg-primario-suave has-indeterminate:text-primario-texto",
          "has-focus-visible:outline-2 has-focus-visible:outline-offset-2 has-focus-visible:outline-primario-texto has-disabled:pointer-events-none has-disabled:opacity-50 has-user-invalid:border-peligro",
          error ? "border-peligro" : "border-[light-dark(color-mix(in_oklab,var(--borde)_60%,var(--texto-suave)),var(--borde))] not-has-checked:not-has-indeterminate:hover:bg-superficie-2",
          etiquetaOculta ? "px-2" : "pr-4.5 pl-3.5",
        )}
      >
        <span className="relative size-3.5 shrink-0">
          <input
            ref={caja}
            id={campo}
            type="checkbox"
            aria-invalid={error ? true : undefined}
            aria-describedby={ayuda || error ? `${campo}-msj` : undefined}
            className="peer absolute inset-0 cursor-[inherit] appearance-none outline-none"
            {...resto}
          />
          <svg viewBox="0 0 12 12" aria-hidden="true" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" className="pointer-events-none relative size-full">
            <path d="M6 2v8M2 6h8" className="in-[:checked~svg]:hidden in-[:indeterminate~svg]:hidden" />
            <path d="m2 6.4 2.7 2.6L10 3.3" className="not-in-[:checked~svg]:hidden in-[:indeterminate~svg]:hidden" />
            <path d="M2.5 6h7" className="not-in-[:indeterminate~svg]:hidden" />
          </svg>
        </span>
        <span className={etiquetaOculta ? "sr-only" : "min-w-0"}>{children}</span>
      </label>
      <MensajeCampo id={`${campo}-msj`} ayuda={ayuda} error={error} />
    </div>
  );
}
