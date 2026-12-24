"use client";
import { MarcarFila, MarcarTodas, Paginacion, TituloColumna, VACIO } from "@/components/ui/partes-tabla";
import type { TablaProps } from "@/components/ui/tipos";
import { cx } from "@/lib/cx";
import { useTabla } from "@/lib/use-tabla";

const FONDO = "@2xl:border-b @2xl:border-superficie-2 @2xl:bg-superficie @2xl:group-last:border-0 @2xl:group-hover:bg-[color-mix(in_oklab,var(--superficie-2)_45%,var(--superficie))] @2xl:group-has-checked:bg-[color-mix(in_oklab,var(--primario)_8%,var(--superficie))]";

/*
 * Limpia: filas claras dentro de un marco suave, sin líneas verticales.
 * Con poco ancho, cada fila se compacta en dos renglones.
 */
export function Tabla<T>({ etiqueta, columnas, filas, idDe, acciones, vacio = VACIO, porPagina, seleccion, onSeleccion }: TablaProps<T>) {
  const tabla = useTabla({ filas, columnas, idDe, porPagina, seleccion, onSeleccion });
  const marcar = tabla.seleccion;
  return (
    <div className="@container font-texto text-texto">
      <div className="rounded-tarjeta bg-superficie-2 p-1.5 shadow-control">
        {marcar && filas.length > 0 && <div className="px-3 pb-1 @2xl:hidden"><MarcarTodas seleccion={marcar} conTexto /></div>}
        <table role="table" aria-label={etiqueta} className="block w-full border-separate border-spacing-0 text-left text-[0.9375rem] @2xl:table">
          <thead role="rowgroup" className="sr-only @2xl:not-sr-only @2xl:table-header-group">
            <tr role="row">
              {marcar && <th role="columnheader" scope="col" className="w-px pl-4 @max-2xl:hidden"><MarcarTodas seleccion={marcar} /></th>}
              {columnas.map((c) => (
                <th key={c.id} role="columnheader" scope="col" aria-sort={tabla.ariaSort(c.id)} className={cx("px-4 py-2 text-[0.8125rem] font-semibold whitespace-nowrap text-texto-suave", c.numerica && "text-right")}>
                  <TituloColumna columna={c} tabla={tabla} />
                </th>
              ))}
              {acciones && <th role="columnheader" scope="col"><span className="sr-only">Acciones</span></th>}
            </tr>
          </thead>
          <tbody role="rowgroup" className="block overflow-hidden rounded-[max(calc(var(--radio-tarjeta)-6px),0px)] bg-superficie @2xl:table-row-group">
            {tabla.visibles.map((f) => (
              <tr
                key={idDe(f)}
                role="row"
                className={cx(
                  "group relative flex flex-wrap items-center gap-x-3 gap-y-1 border-b border-superficie-2 px-4 py-3 last:border-0 @2xl:table-row @2xl:p-0",
                  acciones && "pr-24",
                  marcar && "pl-14",
                )}
              >
                {marcar && (
                  <td role="cell" className={cx("absolute top-1.5 left-3.5 @2xl:static @2xl:w-px @2xl:pl-4", FONDO, "@2xl:group-first:rounded-tl-[max(calc(var(--radio-tarjeta)-6px),0px)] @2xl:group-last:rounded-bl-[max(calc(var(--radio-tarjeta)-6px),0px)]")}>
                    <MarcarFila seleccion={marcar} fila={f} />
                  </td>
                )}
                {columnas.map((c) => (
                  <td
                    key={c.id}
                    role={c.principal ? "rowheader" : "cell"}
                    className={cx(
                      FONDO,
                      "@2xl:h-14 @2xl:px-4",
                      "@2xl:group-first:first:rounded-tl-[max(calc(var(--radio-tarjeta)-6px),0px)] @2xl:group-last:first:rounded-bl-[max(calc(var(--radio-tarjeta)-6px),0px)]",
                      "@2xl:group-first:last:rounded-tr-[max(calc(var(--radio-tarjeta)-6px),0px)] @2xl:group-last:last:rounded-br-[max(calc(var(--radio-tarjeta)-6px),0px)]",
                      c.principal ? "w-full font-semibold @2xl:w-auto" : "text-sm text-texto-suave @2xl:text-[0.9375rem]",
                      c.numerica && "tabular-nums @2xl:text-right",
                    )}
                  >
                    {c.numerica && <span aria-hidden="true" className="@2xl:hidden">{c.titulo} </span>}
                    {c.celda ? c.celda(f) : c.valor(f)}
                  </td>
                ))}
                {acciones && (
                  <td role="cell" className={cx("absolute top-2.5 right-3 @2xl:static @2xl:pr-3 @2xl:group-first:rounded-tr-[max(calc(var(--radio-tarjeta)-6px),0px)] @2xl:group-last:rounded-br-[max(calc(var(--radio-tarjeta)-6px),0px)]", FONDO)}>
                    <div className="flex justify-end gap-0.5">{acciones(f)}</div>
                  </td>
                )}
              </tr>
            ))}
            {!filas.length && <tr role="row" className="block @2xl:table-row"><td role="cell" colSpan={99} className="block px-4 py-14 text-center text-texto-suave @2xl:table-cell">{vacio}</td></tr>}
          </tbody>
        </table>
        <Paginacion de={etiqueta} tabla={tabla} className="px-3 pt-1.5" />
      </div>
    </div>
  );
}
