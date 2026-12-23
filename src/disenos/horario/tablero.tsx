"use client";
import { useEffect, useRef } from "react";
import { CabeceraSemana, COLORES_TURNO, Cupos, ParaLector, horas } from "@/components/ui/partes-horario";
import type { HorarioProps } from "@/components/ui/tipos";
import { cx } from "@/lib/cx";
import { textoFecha, useHoy } from "@/lib/fechas";
import { deDia, semanaDe } from "@/lib/horario";

/*
 * Tablero: una columna por día con sus turnos apilados como fichas.
 * Con poco ancho se desliza de lado, un día a la vez.
 */
export function Horario({ etiqueta, fecha, onFecha, turnos, elegido, alElegir }: HorarioProps) {
  const dias = semanaDe(fecha);
  const hoy = useHoy()?.toString();
  const carril = useRef<HTMLOListElement>(null);

  // Al cambiar de fecha, deja a la vista la columna de ese día.
  useEffect(() => {
    const columna = carril.current?.querySelector<HTMLElement>(`[data-dia="${fecha}"]`);
    if (columna) carril.current!.scrollLeft = columna.offsetLeft - carril.current!.offsetLeft;
  }, [fecha]);

  return (
    <section aria-label={etiqueta} className="@container flex flex-col gap-3 font-texto text-texto">
      <CabeceraSemana fecha={fecha} onFecha={onFecha} />
      <ol ref={carril} tabIndex={0} aria-label="Días de la semana" className="foco relative grid snap-x snap-mandatory auto-cols-[82%] grid-flow-col gap-2.5 overflow-x-auto pb-2 @lg:auto-cols-[minmax(8rem,1fr)] @lg:snap-none">
        {dias.map((d) => {
          const delDia = deDia(turnos, d);
          return (
            <li key={d} data-dia={d} className="flex min-w-0 snap-start flex-col gap-2 rounded-[min(var(--radio-tarjeta),20px)] bg-superficie-2 p-1.5">
              <h3 className={cx("flex items-baseline justify-between gap-2 rounded-[max(calc(min(var(--radio-tarjeta),20px)-8px),0px)] px-2.5 py-1.5", d === hoy && "bg-primario text-sobre-primario")}>
                <span className="text-sm font-semibold first-letter:uppercase">{textoFecha(d, { weekday: "long" })}</span>
                <span className="titulo text-xl">{Number(d.slice(8))}</span>
              </h3>
              <ol className="flex flex-col gap-2">
                {delDia.map((t) => (
                  <li key={t.id}>
                    <button
                      type="button"
                      aria-pressed={elegido === t.id}
                      onClick={() => alElegir(t)}
                      className="borde foco group flex w-full cursor-pointer flex-col gap-1 rounded-[max(calc(min(var(--radio-tarjeta),20px)-8px),0px)] bg-superficie p-2 text-left shadow-control hover:border-primario-texto aria-pressed:border-primario-texto aria-pressed:ring-1 aria-pressed:ring-primario-texto"
                    >
                      <span className={cx("self-start rounded-[min(var(--radio),6px)] px-1.5 py-0.5 text-xs font-bold tabular-nums", COLORES_TURNO[t.color ?? "primario"])}>{horas(t)}</span>
                      <span className="w-full text-[0.9375rem] leading-tight font-bold">{t.titulo}</span>
                      {t.detalle && <span className="w-full text-[0.8125rem] leading-snug text-texto-suave">{t.detalle}</span>}
                      {t.cupos && <Cupos cupos={t.cupos} className="mt-1 text-texto-suave" />}
                      <ParaLector turno={t} />
                    </button>
                  </li>
                ))}
              </ol>
              {!delDia.length && <p className="px-2.5 py-4 text-sm text-texto-suave">Libre</p>}
            </li>
          );
        })}
      </ol>
    </section>
  );
}
