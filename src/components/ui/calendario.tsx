"use client";
import { Button, Calendar, CalendarCell, CalendarGrid, CalendarGridBody, CalendarGridHeader, CalendarHeaderCell, Heading } from "react-aria-components";
import { Icono } from "@/components/ui/iconos";

const FLECHA = "foco grid size-9 cursor-pointer place-items-center rounded-control text-texto-suave hover:bg-superficie-2 hover:text-texto data-disabled:opacity-30";

/* El mes desplegable que comparten los campos de fecha. Va dentro de un DatePicker. */
export function Calendario() {
  return (
    <Calendar firstDayOfWeek="mon" className="w-[17.5rem] font-texto text-texto">
      <header className="mb-2 flex items-center justify-between">
        <Button slot="previous" className={FLECHA}><Icono de="izquierda" className="size-4" /></Button>
        <Heading className="text-[0.9375rem] font-semibold first-letter:uppercase" />
        <Button slot="next" className={FLECHA}><Icono de="derecha" className="size-4" /></Button>
      </header>
      <CalendarGrid weekdayStyle="narrow" className="w-full border-collapse">
        <CalendarGridHeader>{(dia) => <CalendarHeaderCell className="h-8 text-[0.8125rem] font-medium text-texto-suave">{dia}</CalendarHeaderCell>}</CalendarGridHeader>
        <CalendarGridBody>
          {(fecha) => (
            <CalendarCell
              date={fecha}
              className="foco mx-auto grid size-10 cursor-pointer place-items-center rounded-[min(var(--radio),999px)] text-sm tabular-nums not-data-selected:hover:bg-superficie-2 data-today:font-bold not-data-selected:data-today:text-primario-texto data-outside-month:hidden data-disabled:cursor-default data-disabled:text-texto-suave data-disabled:line-through data-disabled:opacity-50 data-selected:bg-primario data-selected:text-sobre-primario"
            />
          )}
        </CalendarGridBody>
      </CalendarGrid>
    </Calendar>
  );
}
