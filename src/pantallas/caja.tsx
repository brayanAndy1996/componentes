"use client";
import { Caja } from "@/components/ui/caja";
import type { CajaProps } from "@/components/ui/tipos";
import { dinero } from "@/lib/dinero";

type Props = Omit<CajaProps, "etiqueta"> & {
  titulo?: string;
  /** Lo vendido en el turno, para tenerlo a la vista. */
  turno?: { ventas: number; total: number };
};

export function PantallaCaja({ titulo = "Caja", turno, ...caja }: Props) {
  return (
    <div className="mx-auto flex max-w-6xl flex-col gap-6 px-4 py-8 sm:px-6">
      <div className="flex flex-wrap items-end justify-between gap-x-6 gap-y-2">
        <h1 className="titulo text-[calc(2.25rem*var(--escala-titulo))]">{titulo}</h1>
        {turno && <p aria-live="polite" className="text-texto-suave">{turno.ventas === 1 ? "1 venta" : `${turno.ventas} ventas`} en este turno: <strong className="text-texto tabular-nums">{dinero(turno.total)}</strong></p>}
      </div>
      <Caja etiqueta={titulo} {...caja} />
    </div>
  );
}
