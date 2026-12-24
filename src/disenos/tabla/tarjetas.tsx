"use client";
import { MarcarFila, MarcarTodas, Paginacion, TituloColumna, VACIO } from "@/components/ui/partes-tabla";
import type { TablaProps } from "@/components/ui/tipos";
import { cx } from "@/lib/cx";
import { useTabla } from "@/lib/use-tabla";

const CELDA = "@2xl:borde @2xl:h-16 @2xl:border-x-0 @2xl:bg-superficie @2xl:px-4 @2xl:first:rounded-l-[min(var(--radio-tarjeta),20px)] @2xl:first:border-l-(length:--grosor) @2xl:last:rounded-r-[min(var(--radio-tarjeta),20px)] @2xl:last:border-r-(length:--grosor) @2xl:group-hover:border-primario-texto @2xl:group-has-checked:border-primario-texto @2xl:group-has-checked:bg-[color-mix(in_oklab,var(--primario)_8%,var(--superficie))]";

/*
 * Tarjetas: cada fila es una pieza separada.
 * Con poco ancho, cada una muestra sus datos con nombre, como una ficha.
 */
export function Tabla<T>({ etiqueta, columnas, filas, idDe, acciones, vacio = VACIO, porPagina, seleccion, onSeleccion }: TablaProps<T>) {
  const tabla = useTabla({ filas, columnas, idDe, porPagina, seleccion, onSeleccion });
  const marcar = tabla.seleccion;
  return (
    <div className="@container font-texto text-texto">
      {marcar && filas.length > 0 && <div className="mb-1 px-4 @2xl:hidden"><MarcarTodas seleccion={marcar} conTexto /></div>}
      <table role="table" aria-label={etiqueta} className="block w-full border-separate border-spacing-x-0 border-spacing-y-2 text-left text-[0.9375rem] @2xl:table">
        <thead role="rowgroup" className="sr-only @2xl:not-sr-only @2xl:table-header-group">
          <tr role="row">
            {marcar && <th role="columnheader" scope="col" className="w-px pl-4 @max-2xl:hidden"><MarcarTodas seleccion={marcar} /></th>}
            {columnas.map((c) => (
              <th key={c.id} role="columnheader" scope="col" aria-sort={tabla.ariaSort(c.id)} className={cx("px-4 pb-1 text-sm font-semibold whitespace-nowrap text-texto-suave", c.numerica && "text-right")}>
                <TituloColumna columna={c} tabla={tabla} />
              </th>
            ))}
            {acciones && <th role="columnheader" scope="col"><span className="sr-only">Acciones</span></th>}
          </tr>
        </thead>
        <tbody role="rowgroup" className="flex flex-col gap-3 @2xl:table-row-group">
          {tabla.visibles.map((f) => (
            <tr key={idDe(f)} role="row" className="group borde relative grid gap-2 rounded-[min(var(--radio-tarjeta),20px)] bg-superficie p-4 shadow-tarjeta has-checked:border-primario-texto @2xl:table-row @2xl:border-0 @2xl:shadow-none">
              {marcar && <td role="cell" className={cx("absolute top-1.5 right-4 @2xl:static @2xl:w-px @2xl:pr-0!", CELDA)}><MarcarFila seleccion={marcar} fila={f} /></td>}
              {columnas.map((c) => (
                <td key={c.id} role={c.principal ? "rowheader" : "cell"} className={cx("flex items-center justify-between gap-4 @2xl:table-cell", c.principal && marcar && "@max-2xl:pr-12", c.principal && "text-lg font-bold @2xl:text-[0.9375rem]", c.numerica && "tabular-nums @2xl:text-right", CELDA)}>
                  {!c.principal && <span aria-hidden="true" className="text-sm text-texto-suave @2xl:hidden">{c.titulo}</span>}
                  <span>{c.celda ? c.celda(f) : c.valor(f)}</span>
                </td>
              ))}
              {acciones && <td role="cell" className={cx("@2xl:table-cell", CELDA)}><div className="flex justify-end gap-0.5">{acciones(f)}</div></td>}
            </tr>
          ))}
          {!filas.length && <tr role="row" className="block @2xl:table-row"><td role="cell" colSpan={99} className="borde block rounded-[min(var(--radio-tarjeta),20px)] border-dashed px-4 py-14 text-center text-texto-suave @2xl:table-cell">{vacio}</td></tr>}
        </tbody>
      </table>
      <Paginacion de={etiqueta} tabla={tabla} className="pt-1" />
    </div>
  );
}
