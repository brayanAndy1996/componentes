"use client";
import { Button, DateInput, DatePicker, DateSegment, Dialog, Group, I18nProvider, Label, Popover } from "react-aria-components";
import { Calendario } from "@/components/ui/calendario";
import { claseCaja, claseEtiqueta, MensajeCampo } from "@/components/ui/campo";
import { Icono } from "@/components/ui/iconos";
import type { CampoFechaProps } from "@/components/ui/tipos";
import { cx } from "@/lib/cx";
import { aFecha, IDIOMA, textoFecha, useHoy } from "@/lib/fechas";

/* Clásico: se escribe la fecha o se elige en un calendario desplegable. */
export function CampoFecha({ etiqueta, etiquetaOculta, value, onChange, min, max, ayuda, error, name, disabled, className }: CampoFechaProps) {
  // El motor lee el reloj, y Next.js no lo permite al generar la página por
  // adelantado: ahí se muestra la fecha como texto y el campo se activa al abrir.
  const enNavegador = useHoy() !== null;
  return (
    <I18nProvider locale={IDIOMA}>
      <DatePicker
        value={enNavegador ? aFecha(value) : null}
        onChange={(f) => onChange(f ? f.toString() : null)}
        minValue={aFecha(min)}
        maxValue={aFecha(max)}
        isDisabled={disabled}
        isInvalid={!!error || undefined}
        name={name}
        shouldForceLeadingZeros
        className={cx("flex min-w-0 flex-col gap-1.5 data-disabled:opacity-50", className)}
      >
        <Label className={etiquetaOculta ? "sr-only" : claseEtiqueta}>{etiqueta}</Label>
        <Group className={cx(claseCaja, "justify-between gap-2 pl-3.5 pr-1.5", error && "border-peligro")}>
          {enNavegador ? (
            <DateInput className="flex min-w-0 items-center tabular-nums">
              {(parte) => <DateSegment segment={parte} className="rounded-sm px-0.5 caret-transparent outline-none data-placeholder:text-texto-suave data-[type=literal]:text-texto-suave data-focused:bg-primario data-focused:text-sobre-primario" />}
            </DateInput>
          ) : (
            <span className="px-0.5 text-texto-suave tabular-nums">{value ? textoFecha(value, { day: "2-digit", month: "2-digit", year: "numeric" }) : "dd/mm/aaaa"}</span>
          )}
          <Button aria-label="Abrir calendario" className="foco grid size-8 cursor-pointer place-items-center rounded-[min(calc(var(--radio)-4px),999px)] text-texto-suave hover:bg-superficie-2 hover:text-texto">
            <Icono de="calendario" />
          </Button>
        </Group>
        <MensajeCampo ayuda={ayuda} error={error} />
        <Popover offset={6} placement="bottom end" className="borde rounded-[min(var(--radio-tarjeta),24px)] bg-superficie p-4 shadow-flotante">
          <Dialog className="outline-none"><Calendario /></Dialog>
        </Popover>
      </DatePicker>
    </I18nProvider>
  );
}
