"use client";
import { avisoStock, BarraCuenta, Buscador, Cantidad, Categorias, VentanaCobro } from "@/components/ui/partes-caja";
import type { CajaProps } from "@/components/ui/tipos";
import { dinero } from "@/lib/dinero";
import { useCaja } from "@/lib/use-caja";

/* Bolsillo: una lista con + y −, y la cuenta abajo. Para vender caminando, con el celular. */
export function Caja(props: CajaProps) {
  const caja = useCaja(props);
  return (
    <section aria-label={props.etiqueta} className="@container font-texto text-texto">
      <div className="flex flex-col gap-4">
        <Buscador caja={caja} />
        <Categorias caja={caja} className="-mx-1" />
        <ul className="grid gap-x-6 @3xl:grid-cols-2">
          {caja.encontrados.map((p) => {
            const aviso = avisoStock(p, caja.quedan(p));
            return (
              <li key={p.id} className="flex min-h-17 items-center gap-3 border-b border-[color-mix(in_oklab,var(--borde)_45%,var(--fondo))] py-2">
                {p.icono && <span className="grid size-11 shrink-0 place-items-center rounded-control bg-superficie text-primario-texto [&_svg]:size-6">{p.icono}</span>}
                <div className="min-w-0 flex-1">
                  <p className="leading-tight font-semibold">{p.nombre}</p>
                  <p className="mt-0.5 text-sm text-texto-suave tabular-nums">{dinero(p.precio)}{aviso && <span className="font-medium text-aviso">, {aviso.toLowerCase()}</span>}</p>
                </div>
                <Cantidad caja={caja} producto={p} conCero />
              </li>
            );
          })}
        </ul>
        {!caja.encontrados.length && <p className="py-10 text-center text-texto-suave">Ningún producto coincide.</p>}
      </div>
      <BarraCuenta caja={caja} />
      <VentanaCobro caja={caja} />
    </section>
  );
}
