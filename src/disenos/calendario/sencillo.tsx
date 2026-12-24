"use client";
import { MarcoCalendario, MesDelCalendario } from "@/components/ui/partes-calendario";
import type { CalendarioProps } from "@/components/ui/tipos";
import { cx } from "@/lib/cx";

/* Sencillo: solo el mes. Al tocar el título se elige el año. */
export function Calendario({ className, atajos: _, ...props }: CalendarioProps) {
  return (
    <MarcoCalendario {...props} alto="h-[20rem]" className={cx("w-[min(18.75rem,calc(100vw-3.75rem))]", className)}>
      <MesDelCalendario />
    </MarcoCalendario>
  );
}
