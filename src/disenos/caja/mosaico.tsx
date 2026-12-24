"use client";
import { avisoStock, BarraCuenta, Buscador, Categorias, Cuenta, PanelCuenta, VentanaCobro } from "@/components/ui/partes-caja";
import type { CajaProps } from "@/components/ui/tipos";
import { cx } from "@/lib/cx";
import { dinero } from "@/lib/dinero";
import { useCaja } from "@/lib/use-caja";

/* Mosaico: los productos como botones grandes y la cuenta al lado. Para pantallas táctiles. */
export function Caja(props: CajaProps) {
  const caja = useCaja(props);
  return (
    <section aria-label={props.etiqueta} className="@container font-texto text-texto">
      <div className="grid grid-cols-[minmax(0,1fr)] items-start gap-6 @4xl:grid-cols-[minmax(0,1fr)_21rem]">
        <div className="flex min-w-0 flex-col gap-4">
          <Buscador caja={caja} />
          <Categorias caja={caja} className="-mx-1" />
          <ul className="grid grid-cols-[repeat(auto-fill,minmax(9rem,1fr))] gap-3">
            {caja.encontrados.map((p) => {
              const n = caja.cantidadDe(p.id);
              const aviso = avisoStock(p, caja.quedan(p));
              return (
                <li key={p.id}>
                  <button
                    type="button"
                    disabled={caja.quedan(p) <= 0}
                    onClick={() => caja.agregar(p)}
                    className={cx(
                      "borde foco relative flex h-full min-h-34 w-full cursor-pointer flex-col items-start gap-1 rounded-[min(var(--radio-tarjeta),20px)] bg-superficie p-3.5 text-left shadow-control transition duration-100 hover:border-primario-texto active:scale-[0.98] disabled:cursor-default disabled:opacity-55 motion-reduce:transition-none motion-reduce:active:scale-100",
                      n > 0 && "border-primario-texto ring-1 ring-primario-texto",
                    )}
                  >
                    {p.icono && <span className="mb-1 text-primario-texto [&_svg]:size-7">{p.icono}</span>}
                    <span className="leading-tight font-semibold">{p.nombre}</span>
                    <span className="mt-auto pt-1 text-sm tabular-nums">{dinero(p.precio)}{aviso && <span className="block text-[0.8125rem] font-medium text-aviso">{aviso}</span>}</span>
                    {n > 0 && <span className="absolute top-2.5 right-2.5 grid h-7 min-w-7 place-items-center rounded-full bg-primario px-1.5 text-sm font-bold text-sobre-primario tabular-nums">{n}<span className="sr-only"> en la cuenta</span></span>}
                  </button>
                </li>
              );
            })}
          </ul>
          {!caja.encontrados.length && <p className="py-10 text-center text-texto-suave">Ningún producto coincide.</p>}
        </div>
        <PanelCuenta caja={caja} titulo="Cuenta" className="@max-4xl:hidden">
          <Cuenta caja={caja} className="-my-2 min-h-0 flex-1 overflow-y-auto" />
        </PanelCuenta>
      </div>
      <BarraCuenta caja={caja} className="@4xl:hidden" />
      <VentanaCobro caja={caja} />
    </section>
  );
}
