"use client";
import { COLOR, COLOR_ANTERIOR, MarcoGrafico } from "@/components/ui/partes-grafico";
import type { GraficoProps } from "@/components/ui/tipos";
import { cx } from "@/lib/cx";

/* Barras: para comparar un día con otro. El mejor día lleva su valor escrito. */
export function Grafico(props: GraficoProps) {
  const { puntos, formato, serieAnterior } = props;
  const mejor = puntos.reduce((m, p, i) => (p.valor > puntos[m].valor ? i : m), 0);
  return (
    <MarcoGrafico {...props} clave="barra">
      {({ tope, activo, x }) => (
        <>
          <div aria-hidden="true" className="absolute inset-0 flex">
            {puntos.map((p, i) => (
              <span key={p.id} className={cx("flex min-w-0 flex-1 justify-center transition-opacity duration-150 motion-reduce:transition-none", activo !== null && activo !== i && "opacity-45")}>
                <span className="flex h-full w-3/4 items-end justify-center gap-0.5">
                  {serieAnterior && p.anterior !== undefined && <span className="max-w-6 flex-1 rounded-t-[min(var(--radio),4px)]" style={{ height: `${(p.anterior / tope) * 100}%`, background: COLOR_ANTERIOR }} />}
                  <span className="max-w-6 flex-1 rounded-t-[min(var(--radio),4px)]" style={{ height: `${(p.valor / tope) * 100}%`, background: COLOR }} />
                </span>
              </span>
            ))}
          </div>
          {activo === null && puntos.length > 0 && puntos[mejor].valor > 0 && (
            <span aria-hidden="true" className="absolute mb-1 text-xs font-semibold whitespace-nowrap" style={{ left: `${x(mejor)}%`, bottom: `${(Math.max(puntos[mejor].valor, serieAnterior ? (puntos[mejor].anterior ?? 0) : 0) / tope) * 100}%`, transform: `translateX(-${x(mejor)}%)` }}>
              {formato(puntos[mejor].valor)}
            </span>
          )}
        </>
      )}
    </MarcoGrafico>
  );
}
