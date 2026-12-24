"use client";
import { use } from "react";
import { startOfMonth, startOfWeek } from "@internationalized/date";
import { CalendarStateContext } from "react-aria-components";
import { MarcoCalendario, MesDelCalendario } from "@/components/ui/partes-calendario";
import type { CalendarioProps } from "@/components/ui/tipos";
import { cx } from "@/lib/cx";
import { aFecha, IDIOMA, textoFecha, useHoy } from "@/lib/fechas";

/* Completo: arriba, saltos para moverse; abajo, la fecha elegida y atajos para marcarla. */
export function Calendario({ className, atajos = [], ...props }: CalendarioProps) {
  return (
    <MarcoCalendario {...props} alto="h-[29rem]" className={cx("flex w-[min(20rem,calc(100vw-3.75rem))] flex-col gap-4", className)}>
      <Saltos />
      <div className="mx-auto w-full max-w-[18.75rem]"><MesDelCalendario /></div>
      <Atajos atajos={atajos} />
    </MarcoCalendario>
  );
}

/* Mueven el calendario sin elegir ningún día. */
function Saltos() {
  const estado = use(CalendarStateContext)!;
  const hoy = useHoy()!;
  const saltos = [
    { texto: "Hoy", fecha: hoy },
    { texto: "Próx. semana", fecha: startOfWeek(hoy.add({ weeks: 1 }), IDIOMA, "mon") },
    { texto: "Próx. mes", fecha: startOfMonth(hoy.add({ months: 1 })) },
  ];
  return (
    <div role="group" aria-label="Ir a" className="flex rounded-pastilla bg-superficie-2 p-1">
      {saltos.map((s) => (
        <button
          key={s.texto}
          type="button"
          disabled={estado.isDisabled || estado.isInvalid(s.fecha)}
          onClick={() => {
            estado.setFocusedDate(s.fecha);
            estado.setFocused(true);
          }}
          className="foco h-9 flex-auto cursor-pointer rounded-pastilla px-2 text-sm font-semibold whitespace-nowrap hover:bg-superficie disabled:pointer-events-none disabled:opacity-40"
        >
          {s.texto}
        </button>
      ))}
    </div>
  );
}

const BOTON = "foco h-10 cursor-pointer rounded-pastilla bg-superficie-2 px-4 text-sm font-semibold hover:bg-[color-mix(in_oklab,var(--superficie-2)_90%,var(--texto))] disabled:pointer-events-none disabled:opacity-40";

function Atajos({ atajos }: { atajos: NonNullable<CalendarioProps["atajos"]> }) {
  const estado = use(CalendarStateContext)!;
  const hoy = useHoy()!;
  const elegida = estado.value as { toString(): string } | null;
  return (
    <div className="flex flex-col gap-4">
      <p aria-live="polite" className="text-center text-sm text-texto-suave">
        {elegida ? `Fecha elegida: ${textoFecha(elegida.toString().slice(0, 10), { dateStyle: "long" })}` : "Ninguna fecha elegida"}
      </p>
      <div className="flex flex-wrap justify-center gap-2">
        {[{ texto: "Elegir hoy", fecha: hoy.toString() }, ...atajos].map((a) => {
          const fecha = aFecha(a.fecha)!;
          return (
            <button
              key={a.texto}
              type="button"
              disabled={estado.isDisabled || estado.isInvalid(fecha) || estado.isCellUnavailable(fecha)}
              onClick={() => {
                estado.setFocusedDate(fecha);
                estado.setValue(fecha);
              }}
              className={cx(BOTON, "text-primario-texto")}
            >
              {a.texto}
            </button>
          );
        })}
        <button type="button" disabled={estado.isDisabled || !elegida} onClick={() => estado.setValue(null)} className={BOTON}>Borrar</button>
      </div>
    </div>
  );
}
