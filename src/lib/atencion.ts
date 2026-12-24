"use client";
import { useSyncExternalStore } from "react";
import type { Atencion } from "@/components/ui/tipos";

/* La hora del negocio, no la de quien mira la página: cámbiala solo aquí.
   Ejemplos: "America/Mexico_City", "America/Bogota", "Europe/Madrid". */
const ZONA = "America/Lima";

export const DIAS = ["Lunes", "Martes", "Miércoles", "Jueves", "Viernes", "Sábado", "Domingo"];
const DIA = 24 * 60;

const aMinutos = (hora: string) => {
  const [h, m] = hora.split(":").map(Number);
  return h * 60 + m;
};

/** Minutos desde el lunes a las 00:00, en la zona del negocio. */
export function minutoDeLaSemana() {
  const partes = Object.fromEntries(new Intl.DateTimeFormat("en-US", { timeZone: ZONA, weekday: "short", hour: "2-digit", minute: "2-digit", hourCycle: "h23" }).formatToParts(new Date()).map((p) => [p.type, p.value]));
  return ["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"].indexOf(partes.weekday) * DIA + Number(partes.hour) * 60 + Number(partes.minute);
}
const cadaMinuto = (avisar: () => void) => {
  const reloj = setInterval(avisar, 20_000);
  return () => clearInterval(reloj);
};

/** Null mientras la página se genera por adelantado, porque ahí no hay "ahora". */
export const useMinutoDeLaSemana = () => useSyncExternalStore(cadaMinuto, minutoDeLaSemana, () => null);

/** ¿Está abierto? Y hasta cuándo, o cuándo abre. */
export function estadoAtencion(atencion: Atencion[], ahora: number): { abierto: boolean; texto: string } {
  const semana = 7 * DIA;
  let proximo: { faltan: number; tramo: Atencion } | null = null;
  for (const tramo of atencion) {
    const inicio = tramo.dia * DIA + aMinutos(tramo.abre);
    const duracion = (aMinutos(tramo.cierra) - aMinutos(tramo.abre) + DIA) % DIA || DIA;
    const pasados = (ahora - inicio + semana) % semana;
    if (pasados < duracion) return { abierto: true, texto: duracion === DIA ? "Abierto las 24 horas" : `Abierto hasta las ${tramo.cierra}` };
    const faltan = semana - pasados;
    if (!proximo || faltan < proximo.faltan) proximo = { faltan, tramo };
  }
  if (!proximo) return { abierto: false, texto: "Cerrado" };
  const { tramo, faltan } = proximo;
  const dias = Math.floor(((ahora % DIA) + faltan) / DIA);
  const cuando = dias === 0 ? "hoy" : dias === 1 ? "mañana" : `el ${DIAS[tramo.dia].toLowerCase()}`;
  return { abierto: false, texto: `Cerrado. Abre ${cuando} a las ${tramo.abre}` };
}

/** ¿Se puede reservar ese día a esa hora? Devuelve qué decir si no. */
export function revisarAtencion(atencion: Atencion[], fecha: string, hora: string): { fecha?: string; hora?: string } {
  const partes = (opciones: Intl.DateTimeFormatOptions, idioma: string) => new Intl.DateTimeFormat(idioma, { timeZone: ZONA, ...opciones }).format(new Date());
  const ahora = `${partes({}, "en-CA")} ${partes({ hour: "2-digit", minute: "2-digit", hourCycle: "h23" }, "en-GB")}`;
  if (`${fecha} ${hora}` < ahora) return { hora: "Esa hora ya pasó. Elige otra." };
  const dia = (new Date(`${fecha}T00:00:00Z`).getUTCDay() + 6) % 7;
  if (estadoAtencion(atencion, dia * DIA + aMinutos(hora)).abierto) return {};
  const tramos = atencion.filter((a) => a.dia === dia).sort((a, b) => a.abre.localeCompare(b.abre));
  if (!tramos.length) return { fecha: `Los ${DIAS[dia].toLowerCase().replace(/([^s])$/, "$1s")} no atendemos. Elige otro día.` };
  return { hora: `Ese día atendemos de ${tramos.map((t) => `${t.abre} a ${t.cierra}`).join(" y de ")}.` };
}

/** Junta los días seguidos con el mismo horario: "Lunes a viernes, 09:00 – 20:00". */
export function agruparAtencion(atencion: Atencion[]): { desde: number; hasta: number; dias: string; horas: string }[] {
  const porDia = DIAS.map((_, dia) =>
    atencion.filter((a) => a.dia === dia).sort((a, b) => a.abre.localeCompare(b.abre)).map((a) => `${a.abre} – ${a.cierra}`).join(" y ") || "Cerrado",
  );
  const grupos: { desde: number; hasta: number; horas: string }[] = [];
  porDia.forEach((horas, dia) => {
    const ultimo = grupos.at(-1);
    if (ultimo?.horas === horas) ultimo.hasta = dia;
    else grupos.push({ desde: dia, hasta: dia, horas });
  });
  return grupos.map((g) => ({ ...g, dias: g.desde === g.hasta ? DIAS[g.desde] : `${DIAS[g.desde]} ${g.hasta - g.desde === 1 ? "y" : "a"} ${DIAS[g.hasta].toLowerCase()}` }));
}

export const enlaceTelefono = (numero: string) => `tel:${numero.replace(/[^\d+]/g, "")}`;
export const enlaceWhatsapp = (numero: string, mensaje = "Hola, quisiera hacer una consulta.") => `https://wa.me/${numero.replace(/\D/g, "")}?text=${encodeURIComponent(mensaje)}`;
