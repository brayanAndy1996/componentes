"use client";
import { useId } from "react";
import { Button, DatePicker, Dialog, Group, I18nProvider, Popover } from "react-aria-components";
import { Calendario } from "@/components/ui/calendario";
import { claseEtiqueta, MensajeCampo } from "@/components/ui/campo";
import { Icono } from "@/components/ui/iconos";
import type { CampoFechaProps } from "@/components/ui/tipos";
import { cx } from "@/lib/cx";
import { aFecha, IDIOMA, textoFecha, useHoy } from "@/lib/fechas";

const OPCION = "foco inline-flex h-9 flex-1 cursor-pointer items-center justify-center gap-1.5 whitespace-nowrap rounded-[max(calc(var(--radio)-4px),0px)] px-3.5 text-sm font-semibold transition-colors disabled:pointer-events-none disabled:opacity-40";
const ACTIVA = "bg-primario text-sobre-primario";
const INACTIVA = "text-texto-suave hover:text-texto";

/* Atajos: hoy y mañana a un toque; cualquier otro día, en el calendario. */
export function CampoFecha({ etiqueta, etiquetaOculta, value, onChange, min, max, ayuda, error, name, disabled, className }: CampoFechaProps) {
  const id = useId();
  const hoy = useHoy();
  const rapidas = [
    { texto: "Hoy", fecha: hoy?.toString() },
    { texto: "Mañana", fecha: hoy?.add({ days: 1 }).toString() },
  ];
  const esOtra = !!value && !rapidas.some((r) => r.fecha === value);
  const fuera = (f?: string) => !f || (!!min && f < min) || (!!max && f > max);

  return (
    <I18nProvider locale={IDIOMA}>
      <DatePicker
        aria-labelledby={id}
        value={hoy ? aFecha(value) : null} // sin leer el reloj al generar la página por adelantado
        onChange={(f) => onChange(f ? f.toString() : null)}
        minValue={aFecha(min)}
        maxValue={aFecha(max)}
        isDisabled={disabled}
        isInvalid={!!error || undefined}
        className={cx("flex min-w-0 flex-col gap-1.5 data-disabled:opacity-50", className)}
      >
        <span id={id} className={etiquetaOculta ? "sr-only" : claseEtiqueta}>{etiqueta}</span>
        <Group className={cx("borde flex min-h-11 items-center gap-1 rounded-control bg-campo p-[3px] font-texto shadow-control", error && "border-peligro")}>
          {rapidas.map((r) => {
            const activa = !!value && value === r.fecha;
            return (
              <button key={r.texto} type="button" aria-pressed={activa} disabled={disabled || fuera(r.fecha)} onClick={() => onChange(activa ? null : r.fecha!)} className={cx(OPCION, activa ? ACTIVA : INACTIVA)}>
                {r.texto}
              </button>
            );
          })}
          <Button aria-label={esOtra ? `Otra fecha: ${textoFecha(value, { dateStyle: "long" })}` : "Otra fecha"} className={cx(OPCION, esOtra ? ACTIVA : INACTIVA)}>
            <Icono de="calendario" className="size-4" />
            {esOtra ? textoFecha(value) : "Otra"}
          </Button>
        </Group>
        {name && <input type="hidden" name={name} value={value ?? ""} />}
        <MensajeCampo ayuda={ayuda} error={error} />
        <Popover offset={6} placement="bottom end" className="borde rounded-[min(var(--radio-tarjeta),24px)] bg-superficie p-4 shadow-flotante">
          <Dialog className="outline-none"><Calendario /></Dialog>
        </Popover>
      </DatePicker>
    </I18nProvider>
  );
}
