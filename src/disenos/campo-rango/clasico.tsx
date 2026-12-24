"use client";
import { Button, DateInput, DateRangePicker, DateSegment, Dialog, Group, I18nProvider, Label, Popover } from "react-aria-components";
import { claseCaja, claseEtiqueta, MensajeCampo } from "@/components/ui/campo";
import { Icono } from "@/components/ui/iconos";
import { CalendarioRango } from "@/components/ui/partes-calendario";
import type { CampoRangoProps, Rango } from "@/components/ui/tipos";
import { cx } from "@/lib/cx";
import { aFecha, IDIOMA, textoFecha, useHoy } from "@/lib/fechas";

/* Al escribir se puede poner cualquier fecha; en el calendario, no. */
function loQueFalla({ desde, hasta }: Rango, min?: string, max?: string) {
  const larga = (f: string) => textoFecha(f, { dateStyle: "long" });
  if (desde > hasta) return "La primera fecha debe ir antes que la segunda.";
  if (min && desde < min) return `Elige fechas desde el ${larga(min)}.`;
  if (max && hasta > max) return `Elige fechas hasta el ${larga(max)}.`;
}

/* Clásico: se escriben las dos fechas o se eligen en un calendario desplegable. */
export function CampoRango({ etiqueta, etiquetaOculta, value, onChange, min, max, ayuda, error, name, disabled, className }: CampoRangoProps) {
  // El motor lee el reloj, y Next.js no lo permite al generar la página por
  // adelantado: ahí se muestran las fechas como texto y el campo se activa al abrir.
  const enNavegador = useHoy() !== null;
  const problema = error || (value && loQueFalla(value, min, max));
  const enTexto = (f?: string) => (f ? textoFecha(f, { day: "2-digit", month: "2-digit", year: "numeric" }) : "dd/mm/aaaa");
  return (
    <I18nProvider locale={IDIOMA}>
      <DateRangePicker
        value={enNavegador && value ? { start: aFecha(value.desde)!, end: aFecha(value.hasta)! } : null}
        onChange={(r) => onChange(r && { desde: r.start.toString(), hasta: r.end.toString() })}
        minValue={aFecha(min)}
        maxValue={aFecha(max)}
        isDisabled={disabled}
        isInvalid={!!problema || undefined}
        startName={name && `${name}-desde`}
        endName={name && `${name}-hasta`}
        shouldForceLeadingZeros
        className={cx("flex min-w-0 flex-col gap-1.5 data-disabled:opacity-50", className)}
      >
        <Label className={etiquetaOculta ? "sr-only" : claseEtiqueta}>{etiqueta}</Label>
        <Group className={cx(claseCaja, "justify-between gap-2 pl-3.5 pr-1.5", problema && "border-peligro")}>
          <div className="flex min-w-0 flex-wrap items-center gap-x-1.5 tabular-nums">
            {enNavegador ? <Fecha slot="start" /> : <span className="px-0.5 text-texto-suave">{enTexto(value?.desde)}</span>}
            <span aria-hidden="true" className="text-texto-suave">–</span>
            {enNavegador ? <Fecha slot="end" /> : <span className="px-0.5 text-texto-suave">{enTexto(value?.hasta)}</span>}
          </div>
          <Button aria-label="Abrir calendario" className="foco grid size-8 shrink-0 cursor-pointer place-items-center rounded-[min(calc(var(--radio)-4px),999px)] text-texto-suave hover:bg-superficie-2 hover:text-texto">
            <Icono de="calendario" />
          </Button>
        </Group>
        <MensajeCampo ayuda={ayuda} error={problema} />
        <Popover offset={6} placement="bottom end" className="borde rounded-[min(var(--radio-tarjeta),24px)] bg-superficie p-4 shadow-flotante">
          <Dialog className="outline-none"><CalendarioRango /></Dialog>
        </Popover>
      </DateRangePicker>
    </I18nProvider>
  );
}

const Fecha = ({ slot }: { slot: "start" | "end" }) => (
  <DateInput slot={slot} className="flex items-center">
    {(parte) => <DateSegment segment={parte} className="rounded-sm px-0.5 caret-transparent outline-none data-placeholder:text-texto-suave data-[type=literal]:text-texto-suave data-focused:bg-primario data-focused:text-sobre-primario" />}
  </DateInput>
);
