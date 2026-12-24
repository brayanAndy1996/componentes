"use client";
import { type ReactNode, useEffect, useId, useImperativeHandle, useRef, useState } from "react";
import { claseEtiqueta, MensajeCampo } from "@/components/ui/campo";
import { Girando, Icono } from "@/components/ui/iconos";
import type { CampoBusquedaProps } from "@/components/ui/tipos";
import { cx } from "@/lib/cx";

type Props = CampoBusquedaProps & {
  /** Cómo se ve la caja: lo único que cambia de un diseño a otro. */
  claseCaja: string;
  /** Lo que va al final de la caja, como un botón. Recibe la acción de buscar. */
  final?: (buscar: () => void) => ReactNode;
};

/*
 * Lo que comparten todos los buscadores: lupa (o "buscando"), texto y botón
 * para borrar. Escape borra y Enter busca.
 */
export function CuerpoBusqueda({ etiqueta, etiquetaOculta, ayuda, error, value, defaultValue = "", onChange, alBuscar, cargando, placeholder = "Buscar...", disabled, id, ref, onKeyDown, className, claseCaja, final, ...resto }: Props) {
  const propio = useId();
  const campo = id ?? propio;
  const [inicial] = useState(defaultValue);
  const [interno, setInterno] = useState(defaultValue);
  const texto = value ?? interno;
  const entrada = useRef<HTMLInputElement>(null);
  useImperativeHandle(ref, () => entrada.current!, []);

  // Al vaciar el formulario (reset), vuelve al texto con el que empezó.
  useEffect(() => {
    const form = entrada.current?.form;
    const alVaciar = () => setInterno(inicial);
    form?.addEventListener("reset", alVaciar);
    return () => form?.removeEventListener("reset", alVaciar);
  }, [inicial]);

  const cambiar = (nuevo: string) => {
    setInterno(nuevo);
    onChange?.(nuevo);
  };
  const borrar = () => {
    cambiar("");
    entrada.current?.focus();
  };

  return (
    <div className={cx("flex min-w-0 flex-col gap-1.5", disabled && "opacity-50", className)}>
      <label htmlFor={campo} className={etiquetaOculta ? "sr-only" : claseEtiqueta}>{etiqueta}</label>
      <div className={cx(claseCaja, error && "border-peligro!")}>
        <span className="shrink-0 text-texto-suave">{cargando ? <Girando /> : <Icono de="buscar" />}</span>
        <input
          ref={entrada}
          id={campo}
          type="search"
          enterKeyHint="search"
          autoComplete="off"
          value={texto}
          disabled={disabled}
          placeholder={placeholder}
          aria-busy={cargando || undefined}
          aria-invalid={error ? true : undefined}
          aria-describedby={ayuda || error ? `${campo}-msj` : undefined}
          className="h-10 w-full min-w-0 bg-transparent text-base outline-none placeholder:text-texto-suave sm:text-[0.9375rem] [&::-webkit-search-cancel-button]:hidden"
          {...resto}
          onChange={(e) => cambiar(e.target.value)}
          onKeyDown={(e) => {
            onKeyDown?.(e);
            if (e.defaultPrevented || e.nativeEvent.isComposing) return;
            if (e.key === "Escape" && texto) {
              e.preventDefault(); // borra sin cerrar la ventana en la que esté
              e.stopPropagation();
              borrar();
            } else if (e.key === "Enter" && alBuscar) {
              e.preventDefault();
              alBuscar(texto.trim());
            }
          }}
        />
        {texto && !disabled && (
          <button type="button" onClick={borrar} aria-label="Borrar la búsqueda" className="foco -mr-1.5 grid size-9 shrink-0 cursor-pointer place-items-center rounded-full text-texto-suave hover:text-texto">
            <Icono de="cerrar" className="size-4" />
          </button>
        )}
        {final?.(() => alBuscar?.(texto.trim()))}
      </div>
      <MensajeCampo id={`${campo}-msj`} ayuda={ayuda} error={error} />
    </div>
  );
}
