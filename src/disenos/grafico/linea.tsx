"use client";
import { COLOR, COLOR_ANTERIOR, MarcoGrafico } from "@/components/ui/partes-grafico";
import type { GraficoProps } from "@/components/ui/tipos";

/* Línea: para ver si algo sube o baja con el tiempo, también con muchos días. */
export function Grafico(props: GraficoProps) {
  const { puntos, serieAnterior } = props;
  return (
    <MarcoGrafico {...props} clave="linea">
      {({ tope, activo, x }) => {
        const y = (v: number) => 100 - (v / tope) * 100;
        const linea = puntos.map((p, i) => `${x(i)},${y(p.valor)}`).join(" ");
        const anterior = puntos.flatMap((p, i) => (p.anterior === undefined ? [] : [`${x(i)},${y(p.anterior)}`])).join(" ");
        const visto = activo ?? puntos.length - 1;
        const trazo = { fill: "none", strokeWidth: 2, strokeLinejoin: "round", strokeLinecap: "round", vectorEffect: "non-scaling-stroke" } as const;
        return (
          <div aria-hidden="true" className="absolute inset-0">
            {activo !== null && <span className="absolute inset-y-0 w-px bg-[color-mix(in_oklab,var(--texto)_35%,transparent)]" style={{ left: `${x(activo)}%` }} />}
            <svg viewBox="0 0 100 100" preserveAspectRatio="none" className="absolute inset-0 size-full overflow-visible">
              {puntos.length > 1 && <polygon points={`${x(0)},100 ${linea} ${x(puntos.length - 1)},100`} fill={COLOR} opacity=".1" />}
              {serieAnterior && <polyline points={anterior} stroke={COLOR_ANTERIOR} {...trazo} />}
              <polyline points={linea} stroke={COLOR} {...trazo} />
            </svg>
            {(activo !== null || puntos.length === 1) && serieAnterior && puntos[visto].anterior !== undefined && <Punto x={x(visto)} y={y(puntos[visto].anterior!)} color={COLOR_ANTERIOR} />}
            {puntos[visto] && <Punto x={x(visto)} y={y(puntos[visto].valor)} color={COLOR} />}
          </div>
        );
      }}
    </MarcoGrafico>
  );
}

function Punto({ x, y, color }: { x: number; y: number; color: string }) {
  return <span className="absolute size-3 -translate-1/2 rounded-full border-2 border-superficie" style={{ left: `${x}%`, top: `${y}%`, background: color }} />;
}
