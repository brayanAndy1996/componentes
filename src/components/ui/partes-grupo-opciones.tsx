"use client";
import { useEffect, useId, useRef, useState } from "react";
import { MensajeCampo } from "@/components/ui/campo";
import { MarcoGrupo } from "@/components/ui/partes-grupo-casillas";
import type { GrupoOpcionesProps } from "@/components/ui/tipos";
import { cx } from "@/lib/cx";

/* El grupo completo, sin marco. Son radios de HTML: con las flechas del teclado
   se pasa de una a otra, y el formulario envía el valor elegido. */
export function OpcionesBase(props: GrupoOpcionesProps) {
  const { opciones, value, defaultValue = "", onChange, horizontal, name, disabled, required } = props;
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

  return (
    <MarcoGrupo {...props} rol="radiogroup" marco={marco}>
      <div className={cx("flex", horizontal ? "flex-wrap gap-x-8 gap-y-1" : "flex-col gap-1")}>
        {opciones.map((o, i) => {
          const campo = `${id}-${i}`;
          const apagada = disabled || o.disabled;
          return (
            <div key={o.valor} className="relative flex min-w-0 items-start gap-3.5 py-2">
              <span className={cx("relative z-1 mt-px size-5.5 shrink-0", apagada && "opacity-50")}>
                <input
                  id={campo}
                  type="radio"
                  name={name ?? id}
                  value={o.valor}
                  checked={elegido === o.valor}
                  disabled={apagada}
                  required={required}
                  aria-describedby={o.ayuda ? `${campo}-msj` : undefined}
                  onChange={() => {
                    setPropio(o.valor);
                    onChange?.(o.valor);
                  }}
                  className={cx(
                    "foco peer absolute inset-0 cursor-pointer appearance-none rounded-full border bg-campo transition-colors duration-150 checked:border-primario checked:bg-primario disabled:cursor-default motion-reduce:transition-none",
                    props.error ? "border-peligro" : "border-[light-dark(color-mix(in_oklab,var(--borde)_60%,var(--texto-suave)),var(--borde))]",
                  )}
                />
                <span aria-hidden="true" className="pointer-events-none absolute inset-0 m-auto size-2 scale-0 rounded-full bg-sobre-primario transition-transform duration-150 peer-checked:scale-100 motion-reduce:transition-none" />
              </span>
              <div className="min-w-0">
                {/* El ::after del texto cubre toda la opción, para tocarla en cualquier parte. */}
                <label htmlFor={campo} className={cx("block text-base font-semibold after:absolute after:inset-0", apagada ? "text-texto/50" : "cursor-pointer")}>{o.texto}</label>
                <MensajeCampo id={`${campo}-msj`} ayuda={o.ayuda} />
              </div>
            </div>
          );
        })}
      </div>
    </MarcoGrupo>
  );
}
