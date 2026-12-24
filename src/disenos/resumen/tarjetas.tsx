import { Cambio, Tendencia } from "@/components/ui/partes-resumen";
import type { ResumenProps } from "@/components/ui/tipos";

/* Tarjetas: un dato por tarjeta, con su ícono y su tendencia. */
export function Resumen({ etiqueta, contra, datos }: ResumenProps) {
  return (
    <section aria-label={etiqueta} className="@container font-texto text-texto">
      <ul className="grid grid-cols-[repeat(auto-fit,minmax(min(100%,14rem),1fr))] gap-4">
        {datos.map((d) => (
          <li key={d.id} className="borde flex min-w-0 flex-col gap-1 rounded-[min(var(--radio-tarjeta),24px)] bg-superficie p-5 shadow-tarjeta">
            <p className="flex items-center justify-between gap-3 text-sm font-medium text-texto-suave">
              {d.titulo}
              {d.icono && <span className="grid size-9 place-items-center rounded-control bg-primario-suave text-primario-texto">{d.icono}</span>}
            </p>
            <div className="flex items-end justify-between gap-4">
              <p className="text-3xl leading-tight font-bold tracking-tight whitespace-nowrap">{d.valor}</p>
              {d.tendencia && <Tendencia valores={d.tendencia} className="mb-1.5 h-8 w-20 min-w-6 text-primario-texto" />}
            </div>
            <Cambio dato={d} contra={contra} className="mt-1" />
          </li>
        ))}
      </ul>
    </section>
  );
}
