"use client";
import { MarcoGrupo } from "@/components/ui/partes-grupo-casillas";
import { Circulo, TextoOpcion, useGrupoOpciones } from "@/components/ui/partes-grupo-opciones";
import type { GrupoOpcionesProps } from "@/components/ui/tipos";
import { cx } from "@/lib/cx";

/* Fichas: en columnas, para comparar. La elegida se tiñe con el color de la
   marca. En horizontal son más angostas y el precio queda abajo, al centro. */
export function GrupoOpciones(props: GrupoOpcionesProps) {
  const { horizontal, error } = props;
  const { marco, opciones } = useGrupoOpciones(props);
  return (
    <MarcoGrupo {...props} rol="radiogroup" marco={marco}>
      <div className={cx("mt-1 grid gap-3", horizontal ? "grid-cols-[repeat(auto-fill,minmax(min(100%,7.5rem),1fr))]" : "grid-cols-[repeat(auto-fill,minmax(min(100%,14rem),1fr))]")}>
        {opciones.map((o) => {
          const arriba = horizontal && o.icono;
          const circulo = <Circulo {...o.circulo} className={cx("-mt-0.5 -mr-1 [--forma-circulo:min(var(--radio),8px)]", !arriba && "float-right ml-1.5")} />;
          return (
            <div
              key={o.valor}
              className={cx(
                "relative flex min-w-0 rounded-tarjeta border-(length:--grosor) border-solid bg-superficie transition-colors duration-150 motion-reduce:transition-none",
                horizontal ? "flex-col gap-3 p-4" : "gap-4 p-5",
                "has-focus-visible:outline-2 has-focus-visible:outline-offset-2 has-focus-visible:outline-primario-texto",
                "has-checked:bg-primario-suave not-has-disabled:not-has-checked:hover:bg-[color-mix(in_oklab,var(--superficie-2)_50%,var(--superficie))]",
                error ? "border-peligro" : "border-[light-dark(var(--borde),transparent)] has-checked:border-primario-texto",
              )}
            >
              {o.icono && (
                <div className="flex justify-between">
                  <span className={cx("grid h-6 shrink-0 place-items-center [&_svg]:size-6", o.apagada && "opacity-50")}>{o.icono}</span>
                  {arriba && circulo}
                </div>
              )}
              <TextoOpcion opcion={o} className="flex-1" clasePrecio={horizontal ? "mt-auto pt-4 text-center" : "mt-2"}>
                {!arriba && circulo}
              </TextoOpcion>
            </div>
          );
        })}
      </div>
    </MarcoGrupo>
  );
}
