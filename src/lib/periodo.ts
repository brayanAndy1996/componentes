import type { PuntoGrafico, Rango } from "@/components/ui/tipos";
import { aFecha, enUTC, textoFecha, textoRango } from "@/lib/fechas";

/* Cuentas con rangos de fechas, para comparar ventas. Los dos días de un rango están incluidos. */
export type VentasDia = { fecha: string; total: number; ventas: number };

export const cuantosDias = ({ desde, hasta }: Rango) => Math.round((enUTC(hasta).getTime() - enUTC(desde).getTime()) / 86_400_000) + 1;

/** Los últimos días hasta `hoy`, contándolo. */
export const ultimosDias = (hoy: string, dias: number): Rango => ({ desde: aFecha(hoy)!.subtract({ days: dias - 1 }).toString(), hasta: hoy });

/** Del día 1 del mes hasta `hoy`. */
export const esteMes = (hoy: string): Rango => ({ desde: `${hoy.slice(0, 8)}01`, hasta: hoy });

/** La misma cantidad de días, justo antes: con eso se compara. */
export function rangoAnterior(rango: Rango): Rango {
  const inicio = aFecha(rango.desde)!;
  return { desde: inicio.subtract({ days: cuantosDias(rango) }).toString(), hasta: inicio.subtract({ days: 1 }).toString() };
}

export const mismoRango = (a: Rango, b: Rango) => a.desde === b.desde && a.hasta === b.hasta;

/** Cómo llamar a un rango y a los días con que se compara. */
export function nombrarRango(rango: Rango, hoy: string) {
  const n = cuantosDias(rango);
  if (n === 1) return { serie: rango.hasta === hoy ? "Hoy" : textoRango(rango), serieAnterior: "Día anterior", contra: "el día anterior" };
  return { serie: rango.hasta === hoy && [7, 30].includes(n) ? `Últimos ${n} días` : textoRango(rango), serieAnterior: `${n} días anteriores`, contra: `los ${n} días anteriores` };
}

/**
 * Los puntos del gráfico. Hasta un mes, uno por día; hasta cuatro meses, por
 * semana; y si es más, por mes. Las semanas se cuentan desde el último día, para
 * que la más reciente esté completa. Cada grupo se compara con los mismos días
 * del periodo anterior. Las dos listas van en orden y tienen el mismo largo.
 */
export function agruparVentas(ahora: VentasDia[], antes: VentasDia[]): { unidad: "día" | "semana" | "mes"; puntos: PuntoGrafico[]; grupos: VentasDia[] } {
  const n = ahora.length;
  const unidad = n <= 31 ? "día" : n <= 124 ? "semana" : "mes";
  const tramos: [inicio: number, fin: number][] = [];
  ahora.forEach((d, i) => {
    const nuevo = unidad === "día" || i === 0 || (unidad === "semana" ? (n - i) % 7 === 0 : d.fecha.endsWith("-01"));
    if (nuevo) tramos.push([i, i]);
    else tramos.at(-1)![1] = i;
  });
  const suma = (lista: VentasDia[], [a, b]: [number, number], de: "total" | "ventas" = "total") => lista.slice(a, b + 1).reduce((s, d) => s + d[de], 0);
  const nombres = (desde: string, hasta: string) => {
    if (unidad === "día") return { texto: textoFecha(desde, n <= 7 ? { weekday: "short" } : { day: "numeric", month: "short" }), nombre: textoFecha(desde, { weekday: "long", day: "numeric", month: "long" }) };
    if (unidad === "semana") return { texto: textoFecha(desde, { day: "numeric", month: "short" }), nombre: textoRango({ desde, hasta }) };
    const completo = desde.endsWith("-01") && aFecha(hasta)!.add({ days: 1 }).day === 1;
    return { texto: textoFecha(desde, { month: "short" }), nombre: completo ? textoFecha(desde, { month: "long", year: "numeric" }) : textoRango({ desde, hasta }) };
  };
  return {
    unidad,
    puntos: tramos.map((t) => ({ id: ahora[t[0]].fecha, ...nombres(ahora[t[0]].fecha, ahora[t[1]].fecha), valor: suma(ahora, t), anterior: suma(antes, t) })),
    grupos: tramos.map((t) => ({ fecha: ahora[t[0]].fecha, total: suma(ahora, t), ventas: suma(ahora, t, "ventas") })),
  };
}
