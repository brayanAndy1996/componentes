"use client";
import { useId } from "react";
import type { CalendarDate } from "@internationalized/date";
import { Button, DateRangePicker, Dialog, Group, I18nProvider, Popover } from "react-aria-components";
import { claseCaja, claseEtiqueta, MensajeCampo } from "@/components/ui/campo";
import { Icono } from "@/components/ui/iconos";
import { CalendarioRango } from "@/components/ui/partes-calendario";
import type { CampoRangoProps, Rango } from "@/components/ui/tipos";
import { cx } from "@/lib/cx";
import { aFecha, enUTC, IDIOMA, useHoy } from "@/lib/fechas";

const LARGA = new Intl.DateTimeFormat(IDIOMA, { day: "numeric", month: "short", year: "numeric", timeZone: "UTC" });
const enTexto = ({ desde, hasta }: Rango) => (desde === hasta ? LARGA.format(enUTC(desde)) : LARGA.formatRange(enUTC(desde), enUTC(hasta)));

function deSiempre(hoy: CalendarDate) {
  const inicioDeMes = hoy.set({ day: 1 });
  const rango = (texto: string, desde: CalendarDate, hasta: CalendarDate) => ({ texto, desde: desde.toString(), hasta: hasta.toString() });
  return [
    rango("Hoy", hoy, hoy),
    rango("Últimos 7 días", hoy.subtract({ days: 6 }), hoy),
    rango("Este mes", inicioDeMes, inicioDeMes.add({ months: 1 }).subtract({ days: 1 })),
    rango("Mes pasado", inicioDeMes.subtract({ months: 1 }), inicioDeMes.subtract({ days: 1 })),
  ];
}

/* Con atajos: un botón muestra el periodo; al abrirlo están los más usados y el calendario. */
export function CampoRango({ etiqueta, etiquetaOculta, value, onChange, min, max, atajos, ayuda, error, name, disabled, className }: CampoRangoProps) {
  const id = useId();
  const hoy = useHoy();
  // Un atajo que se pasa de los límites se recorta: "Este mes" llega hasta `max`.
  const opciones = (atajos ?? (hoy ? deSiempre(hoy) : []))
    .map((a) => ({ ...a, desde: min && a.desde < min ? min : a.desde, hasta: max && a.hasta > max ? max : a.hasta }))
    .filter((a) => a.desde <= a.hasta);
  return (
    <I18nProvider locale={IDIOMA}>
      <DateRangePicker
        aria-labelledby={id}
        value={hoy && value ? { start: aFecha(value.desde)!, end: aFecha(value.hasta)! } : null} // sin leer el reloj al generar la página por adelantado
        onChange={(r) => onChange(r && { desde: r.start.toString(), hasta: r.end.toString() })}
        minValue={aFecha(min)}
        maxValue={aFecha(max)}
        isDisabled={disabled}
        isInvalid={!!error || undefined}
        className={cx("flex min-w-0 flex-col gap-1.5 data-disabled:opacity-50", className)}
      >
        <span id={id} className={etiquetaOculta ? "sr-only" : claseEtiqueta}>{etiqueta}</span>
        <Group className={cx(claseCaja, error && "border-peligro")}>
          <Button aria-label={value ? enTexto(value) : "Elegir fechas"} className="flex h-10 w-full min-w-0 cursor-pointer items-center gap-2.5 px-3.5 text-left outline-none">
            <span className="shrink-0 text-texto-suave"><Icono de="calendario" /></span>
            <span className={cx("min-w-0 flex-1 truncate", !value && "text-texto-suave")}>{value ? enTexto(value) : "Elegir fechas"}</span>
            <span className="shrink-0 text-texto-suave"><Icono de="abajo" className="size-4" /></span>
          </Button>
        </Group>
        {name && <><input type="hidden" name={`${name}-desde`} value={value?.desde ?? ""} /><input type="hidden" name={`${name}-hasta`} value={value?.hasta ?? ""} /></>}
        <MensajeCampo ayuda={ayuda} error={error} />
        <Popover offset={6} placement="bottom start" className="borde rounded-[min(var(--radio-tarjeta),24px)] bg-superficie p-4 shadow-flotante">
          <Dialog className="outline-none">
            {({ close }) => (
              <>
                <div role="group" aria-label="Periodos" className="mb-4 grid grid-cols-2 gap-2">
                  {opciones.map((a) => (
                    <button
                      key={a.texto}
                      type="button"
                      aria-pressed={value?.desde === a.desde && value.hasta === a.hasta}
                      onClick={() => {
                        onChange({ desde: a.desde, hasta: a.hasta });
                        close();
                      }}
                      className="foco h-9 cursor-pointer rounded-pastilla bg-superficie-2 px-3.5 font-texto text-sm font-semibold whitespace-nowrap text-texto hover:bg-[color-mix(in_oklab,var(--superficie-2)_90%,var(--texto))] aria-pressed:bg-primario aria-pressed:text-sobre-primario"
                    >
                      {a.texto}
                    </button>
                  ))}
                </div>
                <CalendarioRango />
              </>
            )}
          </Dialog>
        </Popover>
      </DateRangePicker>
    </I18nProvider>
  );
}
