"use client";
import { avisoStock, BotonesCuenta, Buscador, Cantidad, PanelCuenta, Total, VentanaCobro } from "@/components/ui/partes-caja";
import { Icono } from "@/components/ui/iconos";
import type { CajaProps } from "@/components/ui/tipos";
import { dinero } from "@/lib/dinero";
import { useCaja } from "@/lib/use-caja";

/* Mostrador: se busca o se escanea, y cada producto cae en la lista. Para muchos productos. */
export function Caja(props: CajaProps) {
  const caja = useCaja(props);
  const sugeridos = caja.texto.trim() ? caja.encontrados.slice(0, 6) : [];
  return (
    <section aria-label={props.etiqueta} className="@container font-texto text-texto">
      <div className="grid grid-cols-[minmax(0,1fr)] items-start gap-6 @4xl:grid-cols-[minmax(0,1fr)_20rem]">
        <div className="flex min-w-0 flex-col gap-4">
          <div className="relative z-3">
            <Buscador caja={caja} placeholder="Escanea un código o escribe el nombre" />
            {caja.texto.trim() && (
              <ul aria-label="Productos encontrados" className="borde absolute inset-x-0 top-full mt-1.5 flex flex-col gap-0.5 rounded-[min(var(--radio),16px)] bg-superficie p-1.5 shadow-flotante">
                {sugeridos.map((p) => {
                  const aviso = avisoStock(p, caja.quedan(p));
                  return (
                    <li key={p.id}>
                      <button type="button" disabled={caja.quedan(p) <= 0} onClick={() => { caja.agregar(p); caja.setTexto(""); }} className="foco flex min-h-12 w-full cursor-pointer items-center justify-between gap-4 rounded-[min(calc(var(--radio)-4px),12px)] px-3 py-1.5 text-left hover:bg-superficie-2 disabled:cursor-default disabled:opacity-55">
                        <span className="min-w-0"><span className="block truncate font-medium">{p.nombre}</span><span className="text-[0.8125rem] text-texto-suave">{[p.codigo, aviso].filter(Boolean).join(", ")}</span></span>
                        <span className="shrink-0 tabular-nums">{dinero(p.precio)}</span>
                      </button>
                    </li>
                  );
                })}
                {!sugeridos.length && <li className="px-3 py-3 text-texto-suave">Ningún producto coincide.</li>}
              </ul>
            )}
          </div>

          <div className="borde min-h-72 rounded-[min(var(--radio-tarjeta),24px)] bg-superficie px-4 py-2 shadow-tarjeta @2xl:px-5">
            {caja.lineas.length ? (
              <ul>
                {caja.lineas.map(({ producto: p, importe }) => (
                  <li key={p.id} className="flex flex-wrap items-center gap-x-4 gap-y-1 border-b border-[color-mix(in_oklab,var(--borde)_40%,var(--superficie))] py-3 last:border-0">
                    <div className="min-w-0 flex-[1_1_12rem]">
                      <p className="leading-tight font-semibold">{p.nombre}</p>
                      <p className="mt-0.5 text-sm text-texto-suave tabular-nums">{dinero(p.precio)}{p.codigo && `, ${p.codigo}`}</p>
                    </div>
                    <Cantidad caja={caja} producto={p} />
                    <p className="ml-auto min-w-22 text-right font-bold tabular-nums">{dinero(importe)}</p>
                  </li>
                ))}
              </ul>
            ) : (
              <div className="flex min-h-68 flex-col items-center justify-center gap-3 text-center text-texto-suave">
                <Icono de="codigo-barras" className="size-10" />
                <p className="max-w-64">Escanea o busca un producto. Con Enter se agrega el primero.</p>
              </div>
            )}
          </div>
        </div>

        <PanelCuenta caja={caja} titulo={caja.piezas === 1 ? "1 producto" : `${caja.piezas} productos`} className="@max-4xl:hidden" />
        <div className="borde sticky bottom-[calc(var(--menu-inferior,0px)+0.75rem)] flex flex-col gap-3 rounded-[min(var(--radio-tarjeta),20px)] bg-superficie p-4 shadow-flotante @4xl:hidden">
          <Total caja={caja} />
          <BotonesCuenta caja={caja} />
        </div>
      </div>
      <VentanaCobro caja={caja} />
    </section>
  );
}
