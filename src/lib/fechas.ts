"use client";
import { useSyncExternalStore } from "react";
import { type CalendarDate, getLocalTimeZone, parseDate, today } from "@internationalized/date";

/* Las fechas entran y salen de los componentes como texto "aaaa-mm-dd". */
export const IDIOMA = "es";

export const aFecha = (iso: string | null | undefined): CalendarDate | null => (iso ? parseDate(iso) : null);

const nadaQueEscuchar = () => () => {};
let recordada: CalendarDate | null = null;
function hoyEstable() {
  const ahora = today(getLocalTimeZone());
  if (!recordada || recordada.compare(ahora) !== 0) recordada = ahora;
  return recordada;
}

/**
 * La fecha de hoy, o null mientras la página se genera en el servidor
 * (el servidor puede estar en otro día que quien la mira).
 */
export const useHoy = () => useSyncExternalStore(nadaQueEscuchar, hoyEstable, () => null);

/** La medianoche UTC de una fecha, sin leer el reloj (Next.js lo prohíbe al
    generar páginas por adelantado, y `toDate` de la librería lo lee). */
export const enUTC = (iso: string) => new Date(`${iso}T00:00:00Z`);

export function textoFecha(iso: string, opciones: Intl.DateTimeFormatOptions = { day: "numeric", month: "short" }) {
  return new Intl.DateTimeFormat(IDIOMA, { ...opciones, timeZone: "UTC" }).format(enUTC(iso));
}

const RANGO = new Intl.DateTimeFormat(IDIOMA, { day: "numeric", month: "short", year: "numeric", timeZone: "UTC" });
/** "1–15 dic 2026", sin repetir el mes ni el año si son los mismos. */
export const textoRango = ({ desde, hasta }: { desde: string; hasta: string }) => (desde === hasta ? RANGO.format(enUTC(desde)) : RANGO.formatRange(enUTC(desde), enUTC(hasta)));
