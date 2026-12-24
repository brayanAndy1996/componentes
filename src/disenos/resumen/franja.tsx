import { Cambio } from "@/components/ui/partes-resumen";
import type { ResumenProps } from "@/components/ui/tipos";

/* Franja: todos los datos en una sola línea. Ocupa poco alto. */
export function Resumen({ etiqueta, contra, datos }: ResumenProps) {
  return (
    <section aria-label={etiqueta} className="borde @container overflow-hidden rounded-[min(var(--radio-tarjeta),24px)] bg-superficie font-texto text-texto shadow-tarjeta">
      {/* Cada celda tapa con su borde el de al lado: así las líneas salen bien con cualquier número de columnas. */}
      <ul className="-mr-px -mb-px grid grid-cols-2 @3xl:grid-flow-col @3xl:auto-cols-fr @3xl:grid-cols-none">
        {datos.map((d, i) => (
          <li key={d.id} className={`flex min-w-0 flex-col gap-1 border-r border-b border-[color-mix(in_oklab,var(--borde)_45%,var(--superficie))] p-4 @3xl:p-5 ${i === 0 && datos.length % 2 ? "@max-3xl:col-span-2" : ""}`}>
            <p className="text-sm text-texto-suave">{d.titulo}</p>
            <p className="text-2xl leading-tight font-bold tracking-tight">{d.valor}</p>
            <Cambio dato={d} />
          </li>
        ))}
      </ul>
      {contra && <p className="borde-t px-4 py-2.5 text-[0.8125rem] text-texto-suave @3xl:px-5">Comparado con {contra}.</p>}
    </section>
  );
}
