import { BotonAccion, Seccion } from "@/components/ui/partes-publicas";
import type { PreciosProps } from "@/components/ui/tipos";
import { cx } from "@/lib/cx";

/* Filas: un plan debajo de otro, fáciles de comparar. Sirve con muchos planes. */
export function Precios({ planes, ...seccion }: PreciosProps) {
  return (
    <Seccion {...seccion}>
      <ul className="borde overflow-hidden rounded-tarjeta bg-superficie shadow-tarjeta">
        {planes.map((p) => (
          <li key={p.id} className={cx("borde-b flex flex-wrap items-center gap-x-8 gap-y-4 p-6 last:border-b-0", p.destacado && "bg-primario-suave")}>
            <div className="min-w-0 flex-[2_1_18rem]">
              <div className="flex flex-wrap items-center gap-3">
                <h3 className="titulo text-2xl">{p.nombre}</h3>
                {p.destacado && <span className="rounded-pastilla bg-acento px-3 py-1 text-[0.8125rem] font-semibold text-sobre-acento">{p.destacado}</span>}
              </div>
              <p className={cx("mt-1.5 text-pretty", p.destacado ? "text-texto" : "text-texto-suave")}>{[p.descripcion, ...p.incluye.map((x) => `${x}.`)].filter(Boolean).join(" ")}</p>
            </div>
            <p className="flex-[1_1_9rem] @3xl:text-right">
              <span className="block text-3xl leading-tight font-bold tracking-tight">{p.precio}</span>
              {p.cada && <span className={cx("text-sm", p.destacado ? "text-texto" : "text-texto-suave")}>{p.cada}</span>}
            </p>
            <BotonAccion variante={p.destacado ? "primario" : "terciario"} accion={p.accion} />
          </li>
        ))}
      </ul>
    </Seccion>
  );
}
