"use client";
import { useState } from "react";
import { startOfWeek } from "@internationalized/date";
import { Label, Radio, RadioGroup } from "react-aria-components";
import { claseEtiqueta, MensajeCampo } from "@/components/ui/campo";
import { Icono } from "@/components/ui/iconos";
import type { CampoFechaProps } from "@/components/ui/tipos";
import { cx } from "@/lib/cx";
import { aFecha, textoFecha, useHoy } from "@/lib/fechas";

const FLECHA = "foco grid size-9 cursor-pointer place-items-center rounded-control text-texto-suave hover:bg-superficie-2 hover:text-texto disabled:pointer-events-none disabled:opacity-30";

/* Tira de días: la semana completa a la vista. Ideal para reservar. */
export function CampoFecha({ etiqueta, etiquetaOculta, value, onChange, min, max, ayuda, error, name, disabled, className }: CampoFechaProps) {
  const hoy = useHoy();
  // Semanas que la persona avanzó o retrocedió desde la fecha elegida (o desde hoy).
  const [salto, setSalto] = useState({ desde: value, semanas: 0 });
  const semanas = salto.desde === value ? salto.semanas : 0;
  const base = aFecha(value) ?? hoy;
  const lunes = base ? startOfWeek(base, "es-ES", "mon").add({ weeks: semanas }) : null;
  const dias = lunes ? Array.from({ length: 7 }, (_, i) => lunes.add({ days: i }).toString()) : [];
  const mover = (n: number) => setSalto({ desde: value, semanas: semanas + n });
  const fuera = (f: string) => (!!min && f < min) || (!!max && f > max);

  return (
    <RadioGroup
      orientation="horizontal"
      value={value ?? ""}
      onChange={(f) => { setSalto({ desde: f, semanas: 0 }); onChange(f); }}
      isDisabled={disabled}
      isInvalid={!!error}
      name={name}
      className={cx("flex min-w-0 flex-col gap-1.5 font-texto data-disabled:opacity-50", className)}
    >
      <div className="flex min-h-9 items-center justify-between gap-2">
        <Label className={etiquetaOculta ? "sr-only" : claseEtiqueta}>{etiqueta}</Label>
        <div className="ml-auto flex items-center">
          <button type="button" aria-label="Semana anterior" disabled={disabled || !dias.length || (!!min && dias[0] <= min)} onClick={() => mover(-1)} className={FLECHA}><Icono de="izquierda" className="size-4" /></button>
          <span aria-live="polite" className="min-w-24 text-center text-sm text-texto-suave">{dias.length ? textoFecha(dias[3], { month: "long", year: "numeric" }) : ""}</span>
          <button type="button" aria-label="Semana siguiente" disabled={disabled || !dias.length || (!!max && dias[6] >= max)} onClick={() => mover(1)} className={FLECHA}><Icono de="derecha" className="size-4" /></button>
        </div>
      </div>
      <div className={cx("borde grid min-h-17 grid-cols-7 gap-0.5 rounded-control bg-campo p-1 shadow-control", error && "border-peligro")}>
        {dias.map((f) => (
          <Radio
            key={f}
            value={f}
            isDisabled={fuera(f)}
            aria-label={textoFecha(f, { weekday: "long", day: "numeric", month: "long" })}
            className="foco group flex min-w-0 cursor-pointer flex-col items-center justify-center gap-0.5 rounded-[max(calc(var(--radio)-4px),0px)] py-1.5 text-texto transition-colors hover:bg-superficie-2 data-disabled:cursor-default data-disabled:opacity-35 data-selected:bg-primario data-selected:text-sobre-primario"
          >
            <span className="text-xs text-texto-suave group-data-selected:text-sobre-primario">{textoFecha(f, { weekday: "short" }).slice(0, 2)}</span>
            <span className="text-lg font-bold leading-none">{Number(f.slice(8))}</span>
            <span aria-hidden="true" className={cx("size-1 rounded-full", f === hoy?.toString() ? "bg-current" : "bg-transparent")} />
          </Radio>
        ))}
      </div>
      <MensajeCampo ayuda={ayuda} error={error} />
    </RadioGroup>
  );
}
