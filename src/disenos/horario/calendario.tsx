"use client";
import { CabeceraSemana, COLORES_TURNO, horas, ParaLector } from "@/components/ui/partes-horario";
import type { HorarioProps } from "@/components/ui/tipos";
import { cx } from "@/lib/cx";
import { textoFecha, useHoy } from "@/lib/fechas";
import { aMinutos, deDia, enCarriles, rangoDeHoras, semanaDe, useAhora } from "@/lib/horario";

const ALTO_HORA = 3.75; // rem

/*
 * Calendario: los días en columnas y las horas hacia abajo, a escala.
 * Con poco ancho muestra un solo día y los demás se eligen arriba.
 */
export function Horario({ etiqueta, fecha, onFecha, turnos, elegido, alElegir }: HorarioProps) {
  const dias = semanaDe(fecha);
  const hoy = useHoy()?.toString();
  const ahora = useAhora();
  const [desde, hasta] = rangoDeHoras(turnos);
  const rem = (minutos: number) => `${((minutos - desde * 60) / 60) * ALTO_HORA}rem`;
  const alto = `${(hasta - desde) * ALTO_HORA}rem`;
  const verAhora = ahora !== null && ahora >= desde * 60 && ahora <= hasta * 60;

  return (
    <section aria-label={etiqueta} className="@container flex flex-col gap-3 font-texto text-texto">
      <CabeceraSemana fecha={fecha} onFecha={onFecha} />

      <div role="group" aria-label="Día" className="grid grid-cols-7 gap-1 @3xl:hidden">
        {dias.map((d) => (
          <button key={d} type="button" aria-pressed={d === fecha} onClick={() => onFecha(d)} className="foco flex cursor-pointer flex-col items-center gap-0.5 rounded-control py-2 text-texto-suave hover:bg-superficie-2 aria-pressed:bg-primario aria-pressed:text-sobre-primario">
            <span className="sr-only">{textoFecha(d, { weekday: "long", day: "numeric", month: "long" })}</span>
            <span aria-hidden="true" className="text-xs">{textoFecha(d, { weekday: "short" }).slice(0, 2)}</span>
            <span aria-hidden="true" className="text-base font-bold">{Number(d.slice(8))}</span>
            <span aria-hidden="true" className={cx("size-1 rounded-full", turnos.some((t) => t.fecha === d) && "bg-current")} />
          </button>
        ))}
      </div>

      <div className="borde overflow-hidden rounded-[min(var(--radio-tarjeta),20px)] bg-superficie shadow-tarjeta">
        <div className="borde-b hidden grid-cols-[3.5rem_repeat(7,minmax(0,1fr))] @3xl:grid">
          <span />
          {dias.map((d) => (
            <p key={d} className="flex items-baseline justify-center gap-1.5 py-3 text-sm text-texto-suave">
              <span className="first-letter:uppercase">{textoFecha(d, { weekday: "short" })}</span>
              <span className={cx("text-base font-bold", d === hoy ? "rounded-pastilla bg-primario px-2 text-sobre-primario" : "text-texto")}>{Number(d.slice(8))}</span>
            </p>
          ))}
        </div>

        <div className="grid grid-cols-[3.5rem_minmax(0,1fr)] pt-3 @3xl:grid-cols-[3.5rem_repeat(7,minmax(0,1fr))]">
          <div aria-hidden="true" className="relative text-xs text-texto-suave tabular-nums" style={{ height: alto }}>
            {Array.from({ length: hasta - desde }, (_, i) => (
              <span key={i} className="absolute right-2.5 -translate-y-1/2" style={{ top: `${i * ALTO_HORA}rem` }}>{String(desde + i).padStart(2, "0")}:00</span>
            ))}
          </div>
          {dias.map((d) => (
            <ol
              key={d}
              aria-label={textoFecha(d, { weekday: "long", day: "numeric", month: "long" })}
              className={cx("relative border-l border-superficie-2", d !== fecha && "hidden @3xl:block")}
              style={{ height: alto, backgroundImage: "linear-gradient(var(--superficie-2) 1px, transparent 1px)", backgroundSize: `100% ${ALTO_HORA}rem` }}
            >
              {enCarriles(deDia(turnos, d)).map(({ turno: t, carril, carriles }) => {
                const minutos = aMinutos(t.fin) - aMinutos(t.inicio);
                return (
                  <li key={t.id} className="absolute p-px" style={{ top: rem(aMinutos(t.inicio)), height: `${(minutos / 60) * ALTO_HORA}rem`, left: `${(carril / carriles) * 100}%`, width: `${100 / carriles}%` }}>
                    <button
                      type="button"
                      aria-pressed={elegido === t.id}
                      onClick={() => alElegir(t)}
                      className={cx(
                        "foco flex size-full cursor-pointer flex-col overflow-hidden rounded-[min(var(--radio),8px)] border border-[color-mix(in_oklab,currentColor_28%,transparent)] px-2 py-1 text-left leading-tight hover:border-current aria-pressed:border-current aria-pressed:ring-1 aria-pressed:ring-current",
                        COLORES_TURNO[t.color ?? "primario"],
                      )}
                    >
                      <span className={cx("w-full text-[0.8125rem] font-bold", carriles > 1 && minutos >= 60 ? "line-clamp-2" : "truncate")}>{t.titulo}</span>
                      <span className="w-full truncate text-xs">{carriles > 1 ? t.inicio : horas(t)}</span>
                      {minutos >= 60 && carriles === 1 && t.detalle && <span className="mt-0.5 w-full truncate text-xs">{t.detalle}</span>}
                      <ParaLector turno={t} fin={carriles > 1} detalle={minutos < 60 || carriles > 1} cupos />
                    </button>
                  </li>
                );
              })}
              {d === hoy && verAhora && (
                <li aria-hidden="true" className="pointer-events-none absolute inset-x-0 z-1 h-0.5 bg-peligro" style={{ top: rem(ahora) }}>
                  <span className="absolute -top-[3px] -left-1 size-2 rounded-full bg-peligro" />
                </li>
              )}
            </ol>
          ))}
        </div>
      </div>
    </section>
  );
}
