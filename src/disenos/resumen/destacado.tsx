import { Cambio, Tendencia, frenteA } from "@/components/ui/partes-resumen";
import type { ResumenProps } from "@/components/ui/tipos";
import { cx } from "@/lib/cx";

/* Destacado: el dato más importante en grande, y los demás al lado. */
export function Resumen({ etiqueta, contra, datos: [principal, ...demas] }: ResumenProps) {
  return (
    <section aria-label={etiqueta} className="@container font-texto text-texto">
      <ul className="grid grid-cols-[minmax(0,1fr)] gap-4 @3xl:grid-cols-[minmax(0,1.35fr)_minmax(0,1fr)]">
        <li className="flex min-w-0 flex-col gap-2 rounded-[min(var(--radio-tarjeta),28px)] bg-primario p-6 text-sobre-primario shadow-tarjeta" style={{ gridRow: `span ${Math.max(1, demas.length)}` }}>
          <p className="flex items-center gap-2 font-medium">{principal.icono}{principal.titulo}</p>
          <p className="text-5xl leading-none font-bold tracking-tight @3xl:text-6xl">{principal.valor}</p>
          {principal.cambio !== undefined && (
            <p className="text-[0.9375rem] font-medium">
              {Math.round(principal.cambio) > 0 && "+"}{Math.round(principal.cambio)} % {contra && frenteA(contra)}
            </p>
          )}
          {principal.tendencia && <Tendencia relleno valores={principal.tendencia} className="mt-auto mr-1 h-20 min-h-20 @3xl:h-auto @3xl:flex-1" />}
        </li>
        {demas.map((d) => (
          <li key={d.id} className="borde flex min-w-0 items-center gap-4 rounded-[min(var(--radio-tarjeta),24px)] bg-superficie px-5 py-4 shadow-tarjeta">
            {d.icono && <span className="grid size-11 shrink-0 place-items-center rounded-control bg-primario-suave text-primario-texto">{d.icono}</span>}
            <div className="min-w-0 flex-1">
              <p className="text-sm text-texto-suave">{d.titulo}</p>
              <p className="text-2xl leading-tight font-bold tracking-tight">{d.valor}</p>
            </div>
            <Cambio dato={d} className={cx("justify-end")} />
          </li>
        ))}
      </ul>
    </section>
  );
}
