"use client";
import { MarcarFila, MarcarTodas, Paginacion, TituloColumna, VACIO } from "@/components/ui/partes-tabla";
import type { TablaProps } from "@/components/ui/tipos";
import { cx } from "@/lib/cx";
import { useTabla } from "@/lib/use-tabla";

/*
 * Libreta: cabecera de color y cuadrícula completa. Entra más información.
 * Con poco ancho se desliza de lado y el nombre queda fijo a la izquierda.
 */
export function Tabla<T>({ etiqueta, columnas, filas, idDe, acciones, vacio = VACIO, porPagina, seleccion, onSeleccion }: TablaProps<T>) {
  const tabla = useTabla({ filas, columnas, idDe, porPagina, seleccion, onSeleccion });
  const marcar = tabla.seleccion;
  const linea = "border-r-(length:--grosor) border-[color-mix(in_oklab,var(--borde)_35%,var(--superficie))] last:border-r-0";
  return (
    <div className="borde overflow-hidden rounded-[min(var(--radio-tarjeta),20px)] bg-superficie font-texto text-texto shadow-tarjeta">
      <div className="relative overflow-x-auto" tabIndex={0} role="group" aria-label={`${etiqueta}: desliza para ver más columnas`}>
        <table aria-label={etiqueta} className="w-full border-separate border-spacing-0 text-left text-sm">
          <thead>
            <tr className="bg-primario text-sobre-primario [&_button]:outline-sobre-primario!">
              {marcar && <th scope="col" className="w-px pl-3.5 [&_input]:border-sobre-primario! [&_input]:outline-sobre-primario!"><MarcarTodas seleccion={marcar} /></th>}
              {columnas.map((c) => (
                <th key={c.id} scope="col" aria-sort={tabla.ariaSort(c.id)} className={cx("h-11 px-3.5 font-bold whitespace-nowrap", c.principal && "sticky left-0 z-1 bg-primario", c.numerica && "text-right")}>
                  <TituloColumna columna={c} tabla={tabla} />
                </th>
              ))}
              {acciones && <th scope="col"><span className="sr-only">Acciones</span></th>}
            </tr>
          </thead>
          <tbody>
            {tabla.visibles.map((f) => (
              <tr key={idDe(f)} className="group [--fila:var(--superficie)] even:[--fila:color-mix(in_oklab,var(--superficie-2)_38%,var(--superficie))] hover:[--fila:color-mix(in_oklab,var(--superficie-2)_80%,var(--superficie))] has-checked:[--fila:color-mix(in_oklab,var(--primario)_12%,var(--superficie))]!">
                {marcar && <td className={cx("w-px border-b-(length:--grosor) bg-(--fila) pl-3.5 pr-2 group-last:border-b-0", linea)}><MarcarFila seleccion={marcar} fila={f} /></td>}
                {columnas.map((c) => (
                  <td key={c.id} className={cx("h-11 border-b-(length:--grosor) bg-(--fila) px-3.5 whitespace-nowrap group-last:border-b-0", linea, c.principal && "sticky left-0 z-1 font-bold", c.numerica && "text-right tabular-nums")}>
                    {c.celda ? c.celda(f) : c.valor(f)}
                  </td>
                ))}
                {acciones && <td className={cx("border-b-(length:--grosor) bg-(--fila) px-2 group-last:border-b-0", linea)}><div className="flex justify-end gap-0.5">{acciones(f)}</div></td>}
              </tr>
            ))}
            {!filas.length && <tr><td colSpan={99} className="px-4 py-14 text-center text-texto-suave">{vacio}</td></tr>}
          </tbody>
        </table>
      </div>
      <Paginacion de={etiqueta} tabla={tabla} className="borde-t px-3.5 py-1.5" />
    </div>
  );
}
