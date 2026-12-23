"use client";
import { useSyncExternalStore } from "react";
import { startOfWeek } from "@internationalized/date";
import type { Turno } from "@/components/ui/tipos";
import { aFecha, enUTC, IDIOMA } from "@/lib/fechas";

/* Cuentas del horario semanal: las comparten todos sus diseños. */

export const aMinutos = (hora: string) => {
  const [h, m] = hora.split(":").map(Number);
  return h * 60 + m;
};

/** Los 7 días de la semana de una fecha, desde el lunes. */
export function semanaDe(fecha: string): string[] {
  const lunes = startOfWeek(aFecha(fecha)!, "es-ES", "mon");
  return Array.from({ length: 7 }, (_, i) => lunes.add({ days: i }).toString());
}

export const sumarDias = (fecha: string, days: number) => aFecha(fecha)!.add({ days }).toString();

/** "21–27 de diciembre de 2026" */
export function textoSemana(dias: string[]) {
  const f = new Intl.DateTimeFormat(IDIOMA, { day: "numeric", month: "long", year: "numeric", timeZone: "UTC" });
  return f.formatRange(enUTC(dias[0]), enUTC(dias[6]));
}

export const deDia = (turnos: Turno[], fecha: string) =>
  turnos.filter((t) => t.fecha === fecha).sort((a, b) => a.inicio.localeCompare(b.inicio) || a.fin.localeCompare(b.fin));

/** Reparte los turnos que coinciden de hora en carriles, para que no se tapen. */
export function enCarriles(turnosDelDia: Turno[]): { turno: Turno; carril: number; carriles: number }[] {
  const salida: { turno: Turno; carril: number; carriles: number }[] = [];
  let grupo: typeof salida = [];
  let finDelGrupo = 0;
  const cerrar = () => {
    const carriles = Math.max(0, ...grupo.map((g) => g.carril)) + 1;
    for (const g of grupo) g.carriles = carriles;
    salida.push(...grupo);
    grupo = [];
  };
  for (const turno of turnosDelDia) {
    const inicio = aMinutos(turno.inicio);
    if (grupo.length && inicio >= finDelGrupo) cerrar();
    const ocupados = grupo.filter((g) => aMinutos(g.turno.fin) > inicio).map((g) => g.carril);
    let carril = 0;
    while (ocupados.includes(carril)) carril++;
    grupo.push({ turno, carril, carriles: 1 });
    finDelGrupo = Math.max(grupo.length === 1 ? 0 : finDelGrupo, aMinutos(turno.fin));
  }
  cerrar();
  return salida;
}

/** Primera y última hora que hay que mostrar, en horas enteras. */
export function rangoDeHoras(turnos: Turno[]): [number, number] {
  if (!turnos.length) return [8, 18];
  return [Math.floor(Math.min(...turnos.map((t) => aMinutos(t.inicio))) / 60), Math.ceil(Math.max(...turnos.map((t) => aMinutos(t.fin))) / 60)];
}

const cadaMinuto = (avisar: () => void) => {
  const reloj = setInterval(avisar, 20_000);
  return () => clearInterval(reloj);
};
const minutosAhora = () => new Date().getHours() * 60 + new Date().getMinutes();

/** Minutos desde medianoche, al día. Null mientras se genera en el servidor. */
export const useAhora = () => useSyncExternalStore(cadaMinuto, minutosAhora, () => null);
