"use client";
import { Icono } from "@/components/ui/iconos";
import type { Turno } from "@/components/ui/tipos";
import { cx } from "@/lib/cx";
import { textoFecha, useHoy } from "@/lib/fechas";
import { semanaDe, sumarDias, textoSemana } from "@/lib/horario";

export const COLORES_TURNO: Record<NonNullable<Turno["color"]>, string> = {
  primario: "bg-primario-suave text-primario-texto",
  exito: "bg-exito-suave text-exito",
  aviso: "bg-aviso-suave text-aviso",
  info: "bg-info-suave text-info",
  neutro: "bg-superficie-2 text-texto",
};

/* Qué semana se ve, y botones para cambiarla. */
export function CabeceraSemana({ fecha, onFecha }: { fecha: string; onFecha: (f: string) => void }) {
  const hoy = useHoy()?.toString();
  const dias = semanaDe(fecha);
  const boton = "foco grid h-10 cursor-pointer place-items-center rounded-control text-sm font-semibold text-texto hover:bg-superficie-2 disabled:pointer-events-none disabled:opacity-40";
  return (
    <div className="flex flex-wrap items-center justify-between gap-x-2 gap-y-1">
      <h2 aria-live="polite" className="font-semibold @md:text-lg">{textoSemana(dias)}</h2>
      <div className="-mr-2 ml-auto flex">
        <button type="button" disabled={!hoy || hoy === fecha} onClick={() => hoy && onFecha(hoy)} className={cx(boton, "px-2.5")}>Hoy</button>
        <button type="button" aria-label="Semana anterior" onClick={() => onFecha(sumarDias(fecha, -7))} className={cx(boton, "w-10")}><Icono de="izquierda" className="size-4" /></button>
        <button type="button" aria-label="Semana siguiente" onClick={() => onFecha(sumarDias(fecha, 7))} className={cx(boton, "w-10")}><Icono de="derecha" className="size-4" /></button>
      </div>
    </div>
  );
}

export const horas = (t: Turno) => `${t.inicio} – ${t.fin}`;

/* Lo que el dibujo ya dice con su posición (el día) o no alcanza a mostrar,
   dicho con palabras para lectores de pantalla. */
export function ParaLector({ turno: t, fin, detalle, cupos }: { turno: Turno; fin?: boolean; detalle?: boolean; cupos?: boolean }) {
  const partes = [
    textoFecha(t.fecha, { weekday: "long", day: "numeric", month: "long" }),
    fin && `hasta las ${t.fin}`,
    detalle && t.detalle,
    cupos && t.cupos && `${t.cupos.usados} de ${t.cupos.total} cupos`,
  ];
  return <span className="sr-only">, {partes.filter(Boolean).join(", ")}</span>;
}

export function Cupos({ cupos: { usados, total }, className }: { cupos: NonNullable<Turno["cupos"]>; className?: string }) {
  return (
    <span className={cx("flex items-center gap-2 text-[0.8125rem] whitespace-nowrap", className)}>
      <span aria-hidden="true" className="h-1.5 min-w-8 flex-1 overflow-hidden rounded-pastilla bg-[color-mix(in_oklab,currentColor_22%,transparent)]">
        <span className="block h-full bg-current" style={{ width: `${Math.min(100, (usados / total) * 100)}%` }} />
      </span>
      {usados >= total ? "Lleno" : `${usados} de ${total}`}
    </span>
  );
}
