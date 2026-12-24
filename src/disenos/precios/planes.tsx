import { Icono } from "@/components/ui/iconos";
import { BotonAccion, INVERTIDO, Seccion, SOBRE_PRIMARIO } from "@/components/ui/partes-publicas";
import type { PreciosProps } from "@/components/ui/tipos";
import { cx } from "@/lib/cx";

/* Planes: una columna por plan, y el recomendado lleno de color. Hasta 4 planes. */
export function Precios({ planes, ...seccion }: PreciosProps) {
  return (
    <Seccion centrada {...seccion}>
      <ul className="grid grid-cols-[repeat(auto-fit,minmax(min(100%,17.5rem),1fr))] items-stretch gap-x-4 gap-y-7">
        {planes.map((p) => (
          <li key={p.id} className={cx("relative flex min-w-0 flex-col rounded-tarjeta", p.destacado ? SOBRE_PRIMARIO : "borde bg-superficie shadow-tarjeta")}>
            <div className={cx("flex flex-1 flex-col gap-5 p-7", p.destacado && INVERTIDO)}>
              <div>
                <h3 className="titulo text-2xl">{p.nombre}</h3>
                {p.destacado && <p className="absolute top-0 left-7 -translate-y-1/2 rounded-pastilla bg-acento px-3.5 py-1 text-sm font-semibold text-sobre-acento">{p.destacado}</p>}
                {p.descripcion && <p className={cx("mt-2", !p.destacado && "text-texto-suave")}>{p.descripcion}</p>}
              </div>
              <p className="flex flex-wrap items-baseline gap-x-2">
                <span className="text-5xl leading-none font-bold tracking-tight">{p.precio}</span>
                {p.cada && <span className={cx(!p.destacado && "text-texto-suave")}>{p.cada}</span>}
              </p>
              <ul className="flex flex-1 flex-col gap-3">
                {p.incluye.map((x) => <li key={x} className="flex gap-3"><Icono de="check" className={cx("mt-0.5 size-5", !p.destacado && "text-primario-texto")} />{x}</li>)}
              </ul>
              <BotonAccion completo tamano="lg" variante={p.destacado ? "primario" : "secundario"} accion={p.accion} />
            </div>
          </li>
        ))}
      </ul>
    </Seccion>
  );
}
