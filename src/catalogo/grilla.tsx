"use client";
import { useState } from "react";
import { useBorrador } from "@/catalogo/borrador";
import { ConEstilo } from "@/catalogo/con-estilo";
import { Codigo } from "@/catalogo/copiar";
import { DEMOS, DEMOS_APOYO, ES_ANCHO } from "@/catalogo/demos";
import { type ApoyoId, TIPOS } from "@/catalogo/registro";
import { Icono } from "@/components/ui/iconos";
import { Boton } from "@/disenos/boton/solido";
import { cx } from "@/lib/cx";
import type { Elecciones, TipoId } from "@/temas/estilo";

export function Conmutador<V extends string>({ etiqueta, valor, opciones, alCambiar }: { etiqueta: string; valor: V; opciones: readonly (readonly [V, string])[]; alCambiar: (v: V) => void }) {
  return (
    <div role="group" aria-label={etiqueta} className="inline-flex max-w-full self-start overflow-x-auto rounded-control bg-superficie-2 p-1">
      {opciones.map(([id, texto]) => (
        <button key={id} type="button" aria-pressed={valor === id} onClick={() => alCambiar(id)} className="foco h-9 shrink-0 cursor-pointer rounded-[8px] px-4 text-sm font-semibold whitespace-nowrap text-texto-suave aria-pressed:bg-superficie aria-pressed:text-texto aria-pressed:shadow-control">
          {texto}
        </button>
      ))}
    </div>
  );
}

/* Todos los diseños de un tipo, uno al lado del otro y funcionando. */
export function Grilla({ tipo, codigos }: { tipo: TipoId; codigos: Record<string, string> }) {
  const { estilo, cambiar } = useBorrador();
  const [ancho, setAncho] = useState<"pc" | "celular">("pc");
  const [abierto, setAbierto] = useState<string | null>(null);
  const ficha = TIPOS[tipo];
  const Demo = DEMOS[tipo];
  const esAncho = !!ES_ANCHO[tipo];
  const anchas = esAncho && ancho === "pc";

  return (
    <div className="flex flex-col gap-5">
      {esAncho && (
        <div className="max-md:hidden">
          <Conmutador etiqueta="Ancho" valor={ancho} alCambiar={setAncho} opciones={[["pc", "En PC"], ["celular", "En celular"]]} />
        </div>
      )}
      <ul className={cx("grid gap-6", esAncho && "items-start", !anchas && (Object.keys(ficha.disenos).length === 4 ? "md:grid-cols-2" : "md:grid-cols-[repeat(auto-fill,minmax(20.5rem,1fr))]"))}>
        {Object.entries(ficha.disenos).map(([id, d]) => {
          const elegido = estilo.disenos[tipo] === id;
          return (
            <li key={id} className={cx("borde flex min-w-0 flex-col overflow-hidden rounded-tarjeta bg-superficie shadow-tarjeta", elegido && "border-primario-texto ring-1 ring-primario-texto")}>
              <ConEstilo className={cx("relative grid flex-1 grid-cols-[minmax(0,1fr)] place-items-center p-5 sm:p-7", !esAncho && "min-h-64")}>
                <Demo diseno={id} />
              </ConEstilo>
              <div className="borde-t flex flex-wrap items-start justify-between gap-x-6 gap-y-4 p-5">
                <div className="min-w-0 flex-[1_1_14rem]">
                  <h2 className="font-semibold">{d.nombre}</h2>
                  <p className="mt-1 max-w-prose text-[0.9375rem] text-texto-suave">{d.conviene}</p>
                </div>
                <div className="flex flex-wrap gap-2">
                  <Boton tamano="sm" variante="terciario" aria-expanded={abierto === id} onClick={() => setAbierto(abierto === id ? null : id)}>
                    {abierto === id ? "Ocultar código" : "Ver código"}
                  </Boton>
                  <Boton tamano="sm" variante={elegido ? "suave" : "primario"} aria-pressed={elegido} icono={elegido && <Icono de="check" className="size-4" />} onClick={() => cambiar({ disenos: { ...estilo.disenos, [tipo]: id } as Elecciones })}>
                    {elegido ? "Elegido" : "Elegir"}
                  </Boton>
                </div>
              </div>
              {abierto === id && <div className="px-3 pb-3"><Codigo titulo={`src/disenos/${tipo}/${id}.tsx`} texto={codigos[id]} /></div>}
            </li>
          );
        })}
      </ul>
    </div>
  );
}

export function MuestraApoyo({ id }: { id: ApoyoId }) {
  const Demo = DEMOS_APOYO[id];
  return (
    <ConEstilo className="borde relative grid min-h-72 max-w-3xl grid-cols-[minmax(0,1fr)] place-items-center rounded-tarjeta p-6">
      <Demo />
    </ConEstilo>
  );
}
