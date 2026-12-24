import { Seccion } from "@/components/ui/partes-publicas";
import type { ServiciosProps } from "@/components/ui/tipos";
import { cx } from "@/lib/cx";

/* Tarjetas: cada servicio con su ícono y su explicación. */
export function Servicios({ items, ...seccion }: ServiciosProps) {
  return (
    <Seccion {...seccion}>
      <ul className={cx("grid grid-cols-[minmax(0,1fr)] gap-4 @2xl:grid-cols-2", items.length % 3 && items.length % 2 === 0 ? "@5xl:grid-cols-4" : "@4xl:grid-cols-3")}>
        {items.map((s) => (
          <li key={s.id} className="borde flex min-w-0 flex-col gap-3 rounded-tarjeta bg-superficie p-6 shadow-tarjeta">
            {s.icono && <span className="mb-2 grid size-14 place-items-center rounded-control bg-primario-suave text-primario-texto [&_svg]:size-7">{s.icono}</span>}
            <h3 className="titulo text-2xl">{s.nombre}</h3>
            {s.descripcion && <p className="text-pretty text-texto-suave">{s.descripcion}</p>}
            {(s.precio || s.etiqueta) && (
              <p className="mt-auto flex flex-wrap items-center justify-between gap-2 pt-3">
                {s.precio && <span className="text-lg font-bold">{s.precio}</span>}
                {s.etiqueta && <span className="rounded-pastilla bg-acento px-3 py-1 text-[0.8125rem] font-semibold text-sobre-acento">{s.etiqueta}</span>}
              </p>
            )}
          </li>
        ))}
      </ul>
    </Seccion>
  );
}
