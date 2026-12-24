"use client";
import { MarcoGrupo } from "@/components/ui/partes-grupo-casillas";
import { Circulo, TextoOpcion, useGrupoOpciones } from "@/components/ui/partes-grupo-opciones";
import type { GrupoOpcionesProps } from "@/components/ui/tipos";
import { cx } from "@/lib/cx";

/* Tarjetas: cada opción en su recuadro, con su ícono. En horizontal, el ícono
   va arriba del texto para que quepan varias en un renglón. */
export function GrupoOpciones(props: GrupoOpcionesProps) {
  const { horizontal, error } = props;
  const { marco, opciones } = useGrupoOpciones(props);
  return (
    <MarcoGrupo {...props} rol="radiogroup" marco={marco}>
      <div className={cx("mt-1 grid gap-3", horizontal && "grid-cols-[repeat(auto-fit,minmax(min(100%,7rem),1fr))]")}>
        {opciones.map((o) => (
          <div
            key={o.valor}
            className={cx(
              "relative flex min-w-0 items-start rounded-tarjeta border-2 border-[color-mix(in_oklab,var(--borde)_45%,var(--superficie))] bg-superficie transition-colors duration-150 motion-reduce:transition-none",
              horizontal ? "flex-wrap justify-between gap-x-2 gap-y-3 p-4" : "gap-4 px-5 py-4",
              "has-focus-visible:outline-2 has-focus-visible:outline-offset-2 has-focus-visible:outline-primario-texto",
              error ? "border-peligro" : "has-checked:border-primario-texto not-has-disabled:hover:bg-[color-mix(in_oklab,var(--superficie-2)_50%,var(--superficie))]",
            )}
          >
            {o.icono && <span className={cx("grid h-6 shrink-0 place-items-center text-primario-texto [&_svg]:size-6", o.apagada && "opacity-50")}>{o.icono}</span>}
            <TextoOpcion opcion={o} className={horizontal && o.icono ? "order-last w-full wrap-anywhere" : "flex-1"} />
            <Circulo {...o.circulo} className="mt-px" />
          </div>
        ))}
      </div>
    </MarcoGrupo>
  );
}
