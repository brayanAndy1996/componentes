"use client";
import { type ComponentProps, type ReactNode, useEffect, useId, useRef, useState } from "react";
import { MensajeCampo } from "@/components/ui/campo";
import { MarcoGrupo } from "@/components/ui/partes-grupo-casillas";
import type { GrupoOpcionesProps } from "@/components/ui/tipos";
import { cx } from "@/lib/cx";

/* Cuál está elegida, y lo que necesita cada opción para dibujarse. Son radios
   de HTML: con las flechas del teclado se pasa de una a otra, y el formulario
   envía el valor elegido. */
export function useGrupoOpciones({ opciones, value, defaultValue = "", onChange, name, disabled, required, error }: GrupoOpcionesProps) {
  const id = useId();
  const [inicial] = useState(defaultValue);
  const [propio, setPropio] = useState(defaultValue);
  const marco = useRef<HTMLDivElement>(null);
  const elegido = value ?? propio;

  // Al vaciar el formulario (reset), vuelve a lo que traía elegido.
  useEffect(() => {
    const form = marco.current?.closest("form");
    const alVaciar = () => setPropio(inicial);
    form?.addEventListener("reset", alVaciar);
    return () => form?.removeEventListener("reset", alVaciar);
  }, [inicial]);

  return {
    marco,
    opciones: opciones.map((o, i) => {
      const campo = `${id}-${i}`;
      const apagada = !!(disabled || o.disabled);
      return {
        ...o,
        campo,
        apagada,
        circulo: {
          id: campo,
          name: name ?? id,
          value: o.valor,
          checked: elegido === o.valor,
          disabled: apagada,
          required,
          conError: !!error,
          "aria-describedby": cx(o.ayuda && `${campo}-msj`, o.precio && `${campo}-precio`) || undefined,
          onChange: () => {
            setPropio(o.valor);
            onChange?.(o.valor);
          },
        },
      };
    }),
  };
}
type OpcionLista = ReturnType<typeof useGrupoOpciones>["opciones"][number];

/* El círculo. Va encima del texto (z-1), que cubre toda la opción. */
export function Circulo({ conError, className, ...resto }: ComponentProps<"input"> & { conError?: boolean }) {
  return (
    <span className={cx("relative z-1 size-5.5 shrink-0", resto.disabled && "opacity-50", className)}>
      <input
        type="radio"
        className={cx(
          "foco peer absolute inset-0 cursor-pointer appearance-none rounded-(--forma-circulo,999px) border bg-campo transition-colors duration-150 checked:border-primario checked:bg-primario disabled:cursor-default motion-reduce:transition-none",
          conError ? "border-peligro" : "border-[light-dark(color-mix(in_oklab,var(--borde)_60%,var(--texto-suave)),var(--borde))]",
        )}
        {...resto}
      />
      <span aria-hidden="true" className="pointer-events-none absolute inset-0 m-auto size-2 scale-0 rounded-full bg-sobre-primario transition-transform duration-150 peer-checked:scale-100 motion-reduce:transition-none" />
    </span>
  );
}

/* El texto y su ayuda. El ::after cubre toda la opción, para tocarla en cualquier parte. */
export function TextoOpcion({ opcion: { campo, apagada, texto, ayuda, precio }, className, clasePrecio, children }: { opcion: OpcionLista; className?: string; clasePrecio?: string; children?: ReactNode }) {
  return (
    <div className={cx("flex min-w-0 flex-col", className)}>
      <div>
        {children}
        <label htmlFor={campo} className={cx("block text-base font-semibold after:absolute after:inset-0", apagada ? "text-texto/50" : "cursor-pointer")}>{texto}</label>
        <MensajeCampo id={`${campo}-msj`} ayuda={ayuda} />
      </div>
      {precio && <p id={`${campo}-precio`} className={cx("text-base font-semibold", apagada && "text-texto/50", clasePrecio)}>{precio}</p>}
    </div>
  );
}

/* El grupo con las opciones sueltas: lo usan los diseños Lista y Panel. */
export function OpcionesBase(props: GrupoOpcionesProps) {
  const { marco, opciones } = useGrupoOpciones(props);
  return (
    <MarcoGrupo {...props} rol="radiogroup" marco={marco}>
      <div className={cx("flex", props.horizontal ? "flex-wrap gap-x-8 gap-y-1" : "flex-col gap-1")}>
        {opciones.map((o) => (
          <div key={o.valor} className="relative flex min-w-0 items-start gap-3.5 py-2">
            <Circulo {...o.circulo} className="mt-px" />
            <TextoOpcion opcion={o} />
          </div>
        ))}
      </div>
    </MarcoGrupo>
  );
}
