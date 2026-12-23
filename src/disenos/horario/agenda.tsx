"use client";
import { CabeceraSemana, COLORES_TURNO, Cupos, ParaLector } from "@/components/ui/partes-horario";
import type { HorarioProps } from "@/components/ui/tipos";
import { cx } from "@/lib/cx";
import { textoFecha, useHoy } from "@/lib/fechas";
import { deDia, semanaDe } from "@/lib/horario";

/*
 * Agenda: la semana como una lista, día por día.
 * Se lee igual de bien en celular, y es la más fácil de imprimir.
 */
export function Horario({ etiqueta, fecha, onFecha, turnos, elegido, alElegir }: HorarioProps) {
  const hoy = useHoy()?.toString();
  return (
    <section aria-label={etiqueta} className="@container flex flex-col gap-3 font-texto text-texto">
      <CabeceraSemana fecha={fecha} onFecha={onFecha} />
      <ol className="borde overflow-hidden rounded-[min(var(--radio-tarjeta),20px)] bg-superficie shadow-tarjeta">
        {semanaDe(fecha).map((d) => {
          const delDia = deDia(turnos, d);
          return (
            <li key={d} className="borde-b grid gap-x-6 gap-y-2 p-4 last:border-b-0 @2xl:grid-cols-[8.5rem_minmax(0,1fr)] @2xl:p-5">
              <h3 className={cx("flex items-center gap-3 self-start @2xl:py-2", d === hoy && "text-primario-texto")}>
                <span className="titulo min-w-8 text-3xl">{Number(d.slice(8))}</span>
                <span className="text-sm leading-tight font-semibold">
                  <span className="block first-letter:uppercase">{textoFecha(d, { weekday: "long" })}</span>
                  <span className={cx("block font-normal", d !== hoy && "text-texto-suave")}>{d === hoy ? "Hoy" : textoFecha(d, { month: "long" })}</span>
                </span>
              </h3>
              <ol className="flex min-w-0 flex-col">
                {delDia.map((t) => (
                  <li key={t.id}>
                    <button
                      type="button"
                      aria-pressed={elegido === t.id}
                      onClick={() => alElegir(t)}
                      className="foco -mx-2 grid w-[calc(100%+1rem)] cursor-pointer grid-cols-[4.25rem_minmax(0,1fr)] items-center gap-x-4 gap-y-1 rounded-control px-2 py-2 text-left hover:bg-superficie-2 aria-pressed:bg-superficie-2 @xl:grid-cols-[4.25rem_minmax(0,1fr)_8rem]"
                    >
                      <span className={cx("flex flex-col rounded-[min(var(--radio),10px)] px-2.5 py-1.5 text-center text-[0.8125rem] leading-tight tabular-nums", COLORES_TURNO[t.color ?? "primario"])}>
                        <strong>{t.inicio}</strong>
                        <span>{t.fin}</span>
                      </span>
                      <span className="min-w-0">
                        <span className="block font-semibold">{t.titulo}</span>
                        {t.detalle && <span className="block text-sm text-texto-suave">{t.detalle}</span>}
                      </span>
                      {t.cupos && <Cupos cupos={t.cupos} className="text-texto-suave @max-xl:col-start-2 @max-xl:max-w-40" />}
                      <ParaLector turno={t} />
                    </button>
                  </li>
                ))}
                {!delDia.length && <li className="py-2 text-sm text-texto-suave @2xl:py-4">Sin turnos</li>}
              </ol>
            </li>
          );
        })}
      </ol>
    </section>
  );
}
