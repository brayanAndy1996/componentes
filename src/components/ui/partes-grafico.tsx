"use client";
import { type ReactNode, useState } from "react";
import type { GraficoProps, PuntoGrafico } from "@/components/ui/tipos";
import { cx } from "@/lib/cx";
import { escala, usePuntoActivo } from "@/lib/use-grafico";

/* Los datos usan el color de la marca; el periodo anterior, un gris del estilo. */
export const COLOR = "var(--primario-texto)";
export const COLOR_ANTERIOR = "color-mix(in oklab, var(--texto) 34%, var(--superficie))";

/*
 * Lo que rodea a cualquier gráfico: título, leyenda, ejes, detalle al pasar el
 * mouse o con las flechas, y los mismos datos como tabla.
 */
export function MarcoGrafico({ titulo, puntos, formato, serie, serieAnterior, unidad = "Día", clave, children }: GraficoProps & { clave: "barra" | "linea"; children: (d: { tope: number; activo: number | null; x: (i: number) => number }) => ReactNode }) {
  const [enTabla, setEnTabla] = useState(false);
  const { tope, marcas } = escala(puntos);
  const { activo, eventos } = usePuntoActivo(puntos.length);
  const x = (i: number) => ((i + 0.5) / puntos.length) * 100;
  const cada = Math.ceil(puntos.length / 7); // en el eje entran unos 7 textos, también en celular
  const elegido = activo === null ? null : puntos[activo];
  const series = [{ nombre: serie, color: COLOR }, ...(serieAnterior ? [{ nombre: serieAnterior, color: COLOR_ANTERIOR }] : [])];

  return (
    <figure className="borde @container flex min-w-0 flex-col gap-4 rounded-[min(var(--radio-tarjeta),24px)] bg-superficie p-5 font-texto text-texto shadow-tarjeta">
      <figcaption className="flex flex-wrap items-start justify-between gap-x-6 gap-y-2">
        <div>
          <h2 className="text-lg font-semibold">{titulo}</h2>
          {serieAnterior && (
            <ul className="mt-1 flex flex-wrap gap-x-4 gap-y-1 text-sm text-texto-suave">
              {series.map((s) => (
                <li key={s.nombre} className="flex items-center gap-2"><Clave color={s.color} forma={clave} />{s.nombre}</li>
              ))}
            </ul>
          )}
        </div>
        <button type="button" aria-pressed={enTabla} onClick={() => setEnTabla((v) => !v)} className="foco -mr-2 h-9 cursor-pointer rounded-control px-2.5 text-sm font-semibold text-primario-texto hover:underline">
          {enTabla ? "Ver gráfico" : "Ver tabla"}
        </button>
      </figcaption>

      {enTabla ? (
        <div tabIndex={0} role="group" aria-label={`${titulo}: datos`} className="foco max-h-72 overflow-auto">
          <table className="w-full text-left text-sm">
            <thead className="sticky top-0 bg-superficie text-texto-suave">
              <tr><th className="py-2 font-semibold">{unidad}</th><th className="py-2 text-right font-semibold">{serie}</th>{serieAnterior && <th className="py-2 pl-4 text-right font-semibold">{serieAnterior}</th>}</tr>
            </thead>
            <tbody>
              {puntos.map((p) => (
                <tr key={p.id} className="border-t border-superficie-2">
                  <td className="py-2 first-letter:uppercase">{p.nombre ?? p.texto}</td>
                  <td className="py-2 text-right tabular-nums">{formato(p.valor)}</td>
                  {serieAnterior && <td className="py-2 pl-4 text-right text-texto-suave tabular-nums">{p.anterior === undefined ? "" : formato(p.anterior)}</td>}
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      ) : (
        <div className="grid flex-1 grid-cols-[auto_minmax(0,1fr)] grid-rows-[minmax(13rem,1fr)_auto] gap-x-3 pt-5 @2xl:grid-rows-[minmax(16rem,1fr)_auto]">
          <div aria-hidden="true" className="relative text-right text-xs text-texto-suave tabular-nums">
            {/* La marca más larga, invisible, le da el ancho a la columna. */}
            <span className="invisible">{formato(tope)}</span>
            {marcas.map((m) => <span key={m} className="absolute right-0 translate-y-1/2 whitespace-nowrap" style={{ bottom: `${(m / tope) * 100}%` }}>{formato(m)}</span>)}
          </div>
          <div
            role="group"
            tabIndex={0}
            aria-label={`${titulo}. Usa las flechas para recorrer los datos.`}
            className="foco relative touch-pan-y"
            {...eventos}
          >
            {marcas.map((m) => <span key={m} aria-hidden="true" className="absolute inset-x-0 h-px bg-[color-mix(in_oklab,var(--texto)_12%,var(--superficie))]" style={{ bottom: `${(m / tope) * 100}%` }} />)}
            {children({ tope, activo, x })}
            {elegido && (
              <div aria-hidden="true" className="borde pointer-events-none absolute bottom-full z-10 mb-1 w-max max-w-full rounded-[min(var(--radio),12px)] bg-superficie px-3 py-2 text-sm shadow-flotante" style={{ left: `${x(activo!)}%`, transform: `translateX(-${x(activo!)}%)` }}>
                <p className="text-xs text-texto-suave first-letter:uppercase">{elegido.nombre ?? elegido.texto}</p>
                <Detalle p={elegido} formato={formato} serie={serie} serieAnterior={serieAnterior} />
              </div>
            )}
            <p aria-live="polite" className="sr-only">{elegido && `${elegido.nombre ?? elegido.texto}: ${formato(elegido.valor)}${serieAnterior && elegido.anterior !== undefined ? `; ${serieAnterior.toLowerCase()}, ${formato(elegido.anterior)}` : ""}`}</p>
          </div>
          <span />
          <div aria-hidden="true" className="relative mt-2 h-4 text-xs text-texto-suave">
            {puntos.map((p, i) => i % cada === 0 && <span key={p.id} className={cx("absolute -translate-x-1/2 whitespace-nowrap", i === activo && "font-bold text-texto")} style={{ left: `${x(i)}%` }}>{p.texto}</span>)}
          </div>
        </div>
      )}
    </figure>
  );
}

function Clave({ color, forma = "linea" }: { color: string; forma?: "barra" | "linea" }) {
  return <span aria-hidden="true" className={forma === "barra" ? "size-2.5 rounded-[2px]" : "h-0.5 w-4 rounded-full"} style={{ background: color }} />;
}

function Detalle({ p, formato, serie, serieAnterior }: { p: PuntoGrafico } & Pick<GraficoProps, "formato" | "serie" | "serieAnterior">) {
  return (
    <>
      <p className="mt-1 flex items-center gap-2"><Clave color={COLOR} /><strong>{formato(p.valor)}</strong><span className="text-texto-suave">{serie}</span></p>
      {serieAnterior && p.anterior !== undefined && <p className="mt-0.5 flex items-center gap-2"><Clave color={COLOR_ANTERIOR} /><strong>{formato(p.anterior)}</strong><span className="text-texto-suave">{serieAnterior}</span></p>}
    </>
  );
}
