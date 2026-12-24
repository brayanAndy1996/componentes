import { Seccion } from "@/components/ui/partes-publicas";
import type { ServiciosProps } from "@/components/ui/tipos";

/* Carta: una lista por grupos, con los precios alineados. Para muchos productos. */
export function Servicios({ items, ...seccion }: ServiciosProps) {
  const grupos = [...new Set(items.map((s) => s.grupo ?? ""))];
  return (
    <Seccion {...seccion}>
      <div className="gap-x-16 @3xl:columns-2">
        {grupos.map((g) => (
          <div key={g} className="mb-12 break-inside-avoid last:mb-0">
            {g && <h3 className="titulo borde-b mb-2 pb-3 text-2xl text-primario-texto">{g}</h3>}
            <ul>
              {items.filter((s) => (s.grupo ?? "") === g).map((s) => (
                <li key={s.id} className="py-3.5">
                  <p className="flex items-baseline gap-3 text-lg">
                    <span className="font-semibold">{s.nombre}{s.etiqueta && <span className="ml-2.5 inline-block rounded-pastilla bg-acento px-2.5 py-0.5 align-[0.1em] text-xs font-semibold text-sobre-acento">{s.etiqueta}</span>}</span>
                    {s.precio && <><span aria-hidden="true" className="min-w-6 flex-1 border-b-2 border-dotted border-[color-mix(in_oklab,var(--texto)_35%,transparent)]" /><span className="font-semibold whitespace-nowrap tabular-nums">{s.precio}</span></>}
                  </p>
                  {s.descripcion && <p className="mt-1 max-w-[44ch] text-texto-suave">{s.descripcion}</p>}
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>
    </Seccion>
  );
}
