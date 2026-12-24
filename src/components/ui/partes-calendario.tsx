"use client";
import { type KeyboardEvent, type ReactNode, use, useEffect, useRef, useState } from "react";
import { Button, Calendar, CalendarCell, CalendarGrid, CalendarGridBody, CalendarGridHeader, CalendarHeaderCell, CalendarStateContext, I18nProvider, RangeCalendar, RangeCalendarStateContext } from "react-aria-components";
import type { CalendarDate } from "@internationalized/date";
import { Icono } from "@/components/ui/iconos";
import type { CalendarioProps } from "@/components/ui/tipos";
import { cx } from "@/lib/cx";
import { aFecha, IDIOMA, textoFecha, useHoy } from "@/lib/fechas";

/*
 * El motor del calendario. Dentro de un campo de fecha no hace falta pasarle
 * nada: toma el valor y los límites del campo.
 */
export function MarcoCalendario({ etiqueta, value, defaultValue, onChange, min, max, noDisponible, disabled, className, alto, children }: CalendarioProps & { alto: string; children: ReactNode }) {
  // El motor lee el reloj, y Next.js no lo permite al generar la página por adelantado.
  if (!useHoy()) return <div aria-hidden="true" className={cx(className, alto)} />;
  return (
    <I18nProvider locale={IDIOMA}>
      <Calendar
        aria-label={etiqueta}
        firstDayOfWeek="mon"
        value={value === undefined ? undefined : aFecha(value)}
        defaultValue={defaultValue ? aFecha(defaultValue) : undefined}
        onChange={onChange && ((f) => onChange(f ? f.toString() : null))}
        minValue={min ? aFecha(min) : undefined}
        maxValue={max ? aFecha(max) : undefined}
        isDateUnavailable={noDisponible && ((f) => noDisponible(f.toString()))}
        isDisabled={disabled}
        className={cx("max-w-full font-texto text-texto data-disabled:opacity-50", className)}
      >
        {children}
      </Calendar>
    </I18nProvider>
  );
}

/* El calendario que se abre en un campo de rango: se elige el primer día y después el último. */
export function CalendarioRango() {
  return (
    <RangeCalendar firstDayOfWeek="mon" className="w-[min(18.75rem,calc(100vw-3.75rem))] max-w-full font-texto text-texto">
      <MesDelCalendario />
    </RangeCalendar>
  );
}

/* El estado del calendario, sea de un día o de un rango. */
const useEstado = () => {
  const unDia = use(CalendarStateContext);
  const rango = use(RangeCalendarStateContext);
  return { estado: (unDia ?? rango)!, esRango: !unDia };
};

const FLECHA = "foco grid size-9 cursor-pointer place-items-center rounded-pastilla text-primario-texto hover:bg-superficie-2 data-disabled:cursor-default data-disabled:opacity-30";

/* El mes, y la lista de años que se abre al tocar el título. */
export function MesDelCalendario() {
  const { estado, esRango } = useEstado();
  const [enAnios, setEnAnios] = useState(false);
  return (
    <>
      <header className="mb-2 flex h-9 items-center justify-between">
        <button
          type="button"
          aria-expanded={enAnios}
          disabled={estado.isDisabled}
          onClick={() => setEnAnios(!enAnios)}
          className={cx("foco inline-flex h-9 cursor-pointer items-center gap-1.5 rounded-pastilla px-3 font-semibold hover:bg-superficie-2 disabled:pointer-events-none", enAnios && "text-primario-texto")}
        >
          {textoFecha(estado.visibleRange.start.toString(), { month: "long", year: "numeric" })}
          <span className="sr-only">, elegir año</span>
          <Icono de="derecha" className={cx("size-4 text-primario-texto transition-transform duration-150 motion-reduce:transition-none", enAnios && "rotate-90")} />
        </button>
        <div className={cx("flex gap-1", enAnios && "invisible")}>
          <Button slot="previous" className={FLECHA}><Icono de="izquierda" /></Button>
          <Button slot="next" className={FLECHA}><Icono de="derecha" /></Button>
        </div>
      </header>
      {enAnios ? (
        <Anios
          alElegir={(year) => {
            if (year) estado.setFocusedDate(estado.focusedDate.set({ year }));
            estado.setFocused(true); // el teclado sigue en los días
            setEnAnios(false);
          }}
        />
      ) : (
        <CalendarGrid weekdayStyle="short" className="w-full table-fixed border-collapse">
          <CalendarGridHeader>{(dia) => <CalendarHeaderCell className="h-9 text-[0.8125rem] font-medium text-texto-suave">{dia}</CalendarHeaderCell>}</CalendarGridHeader>
          <CalendarGridBody>
            {(fecha) => esRango ? <DiaDeRango fecha={fecha} /> : (
              <CalendarCell
                date={fecha}
                className={cx(
                  "foco mx-auto grid size-10 cursor-pointer place-items-center rounded-pastilla text-[0.9375rem] font-medium tabular-nums transition-colors duration-100 motion-reduce:transition-none",
                  "not-data-selected:data-today:bg-primario-suave not-data-selected:data-today:font-bold not-data-selected:data-today:text-primario-texto",
                  "not-data-selected:not-data-today:data-focused:bg-superficie-2 not-data-selected:not-data-today:hover:bg-superficie-2",
                  "data-selected:bg-primario data-selected:font-bold data-selected:text-sobre-primario",
                  "data-disabled:pointer-events-none data-disabled:opacity-35 data-unavailable:cursor-default data-unavailable:line-through data-unavailable:opacity-45",
                )}
              />
            )}
          </CalendarGridBody>
        </CalendarGrid>
      )}
    </>
  );
}

/* Un día dentro de un rango: la franja une los días, y los dos extremos llevan círculo. */
function DiaDeRango({ fecha }: { fecha: CalendarDate }) {
  return (
    <CalendarCell
      date={fecha}
      className={({ isSelected, isSelectionStart, isSelectionEnd }) => cx(
        "group my-0.5 flex h-10 cursor-pointer justify-center outline-none [td:first-child>&]:rounded-l-[min(var(--radio),10px)] [td:last-child>&]:rounded-r-[min(var(--radio),10px)]",
        isSelected && !isSelectionStart && !isSelectionEnd && "bg-primario-suave",
        isSelectionStart !== isSelectionEnd && cx("from-transparent from-50% to-primario-suave to-50%", isSelectionStart ? "bg-linear-to-r" : "bg-linear-to-l"),
        "data-disabled:pointer-events-none data-unavailable:cursor-default",
      )}
    >
      {({ formattedDate, isSelected, isSelectionStart, isSelectionEnd, isToday, isDisabled, isUnavailable, isFocusVisible }) => (
        <span
          className={cx(
            "grid size-10 place-items-center rounded-pastilla text-[0.9375rem] font-medium tabular-nums",
            isSelectionStart || isSelectionEnd
              ? "bg-primario font-bold text-sobre-primario"
              : isToday
                ? cx("font-bold text-primario-texto", !isSelected && "bg-primario-suave")
                : !isSelected && "group-data-focused:bg-superficie-2 group-data-hovered:bg-superficie-2",
            isUnavailable ? "line-through opacity-45" : isDisabled && "opacity-35",
            isFocusVisible && "outline-2 outline-offset-2 outline-primario-texto",
          )}
        >
          {formattedDate}
        </span>
      )}
    </CalendarCell>
  );
}

const COLUMNAS = 3;

/* Los años en tres columnas. Con las flechas del teclado se recorren. */
function Anios({ alElegir }: { alElegir: (anio?: number) => void }) {
  const { estado } = useEstado();
  const actual = estado.focusedDate.year;
  const { minValue, maxValue } = estado;
  const desde = minValue?.year ?? actual - 100;
  const hasta = Math.max(maxValue?.year ?? actual + 50, desde);
  const lista = useRef<HTMLDivElement>(null);
  const [enfocado, setEnfocado] = useState(Math.min(Math.max(actual, desde), hasta));

  const ir = (anio: number) => {
    const destino = Math.min(Math.max(anio, desde), hasta);
    setEnfocado(destino);
    const boton = lista.current?.children[destino - desde] as HTMLElement | undefined;
    boton?.focus({ preventScroll: true });
    return boton;
  };
  useEffect(() => {
    // Solo se mueve la lista, no la página.
    const boton = ir(enfocado);
    if (boton) lista.current!.scrollTop = boton.offsetTop - (lista.current!.clientHeight - boton.offsetHeight) / 2;
  }, []);

  const alTeclado = (e: KeyboardEvent) => {
    const paso = { ArrowRight: 1, ArrowLeft: -1, ArrowDown: COLUMNAS, ArrowUp: -COLUMNAS, PageDown: COLUMNAS * 5, PageUp: -COLUMNAS * 5 }[e.key];
    if (e.key === "Escape") {
      e.stopPropagation(); // cierra los años, no el calendario
      alElegir();
    } else if (paso) {
      ir(enfocado + paso)?.scrollIntoView({ block: "nearest" });
    } else if (e.key === "Home" || e.key === "End") {
      ir(e.key === "Home" ? desde : hasta)?.scrollIntoView({ block: "nearest" });
    } else return;
    e.preventDefault();
  };

  return (
    <div ref={lista} role="group" aria-label="Años" onKeyDown={alTeclado} className="relative grid h-[17.25rem] grid-cols-3 content-start gap-1.5 overflow-y-auto overscroll-contain p-1 [mask-image:linear-gradient(transparent,black_1.25rem,black_calc(100%-1.25rem),transparent)] [scrollbar-color:var(--borde)_transparent] [scrollbar-width:thin]">
      {Array.from({ length: hasta - desde + 1 }, (_, i) => desde + i).map((anio) => (
        <button
          key={anio}
          type="button"
          tabIndex={anio === enfocado ? 0 : -1}
          aria-pressed={anio === actual}
          onClick={() => alElegir(anio)}
          className="foco h-10 cursor-pointer rounded-pastilla text-[0.9375rem] font-semibold tabular-nums hover:bg-superficie-2 aria-pressed:bg-primario aria-pressed:text-sobre-primario"
        >
          {anio}
        </button>
      ))}
    </div>
  );
}
