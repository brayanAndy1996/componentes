"use client";
import { type FormEvent, type ReactNode, useId, useState } from "react";
import { BarraFlotante } from "@/components/ui/barra-flotante";
import { Boton } from "@/components/ui/boton";
import { claseEtiqueta } from "@/components/ui/campo";
import { CampoTexto } from "@/components/ui/campo-texto";
import { Dialogo } from "@/components/ui/dialogo";
import { Icono } from "@/components/ui/iconos";
import type { Producto } from "@/components/ui/tipos";
import { cx } from "@/lib/cx";
import { aMonto, dinero, montosRapidos, redondear } from "@/lib/dinero";
import type { EstadoCaja } from "@/lib/use-caja";

type ConCaja = { caja: EstadoCaja; className?: string };

export function Buscador({ caja, className, placeholder = "Buscar producto o código" }: ConCaja & { placeholder?: string }) {
  return (
    <CampoTexto
      etiqueta="Buscar producto"
      etiquetaOculta
      type="search"
      autoComplete="off"
      placeholder={placeholder}
      icono={<Icono de="buscar" />}
      value={caja.texto}
      onChange={(e) => caja.setTexto(e.target.value)}
      onKeyDown={(e) => {
        if (e.key !== "Enter") return;
        e.preventDefault();
        caja.agregarBuscado();
      }}
      className={className}
    />
  );
}

export function Categorias({ caja, className }: ConCaja) {
  if (caja.categorias.length < 2) return null;
  return (
    <div role="group" aria-label="Categorías" className={cx("flex gap-2 overflow-x-auto p-1", className)}>
      {[null, ...caja.categorias].map((c) => (
        <button key={c ?? ""} type="button" aria-pressed={caja.categoria === c} onClick={() => caja.setCategoria(c)} className="borde foco h-10 shrink-0 cursor-pointer rounded-pastilla bg-superficie px-4 text-sm font-semibold text-texto hover:border-primario-texto aria-pressed:border-texto aria-pressed:bg-texto aria-pressed:text-fondo">
          {c ?? "Todo"}
        </button>
      ))}
    </div>
  );
}

/** "Agotado" o "Quedan 3", cuando conviene avisar. */
export function avisoStock(p: Producto, quedan: number): string | null {
  if (p.stock === undefined) return null;
  if (p.stock === 0) return "Agotado";
  return quedan <= 5 ? (quedan === 0 ? "No quedan más" : quedan === 1 ? "Queda 1" : `Quedan ${quedan}`) : null;
}

export function Cantidad({ caja, producto: p, conCero }: { caja: EstadoCaja; producto: Producto; conCero?: boolean }) {
  const n = caja.cantidadDe(p.id);
  const boton = "foco grid size-10 cursor-pointer place-items-center rounded-control text-texto hover:bg-superficie-2 disabled:pointer-events-none disabled:opacity-35";
  return (
    <div className="flex shrink-0 items-center">
      {(n > 0 || !conCero) && (
        <>
          <button type="button" aria-label={n === 1 ? `Quitar ${p.nombre}` : `Uno menos de ${p.nombre}`} onClick={() => caja.poner(p, n - 1)} className={boton}><Icono de={n === 1 ? "borrar" : "menos"} className="size-4.5" /></button>
          <output aria-label={`Cantidad de ${p.nombre}`} className="min-w-7 text-center font-bold tabular-nums">{n}</output>
        </>
      )}
      <button type="button" aria-label={n ? `Uno más de ${p.nombre}` : `Agregar ${p.nombre}`} disabled={caja.quedan(p) <= 0} onClick={() => caja.agregar(p)} className={cx(boton, !n && "bg-primario-suave text-primario-texto")}><Icono de="mas" className="size-4.5" /></button>
    </div>
  );
}

/* Los productos de la venta, con sus cantidades. */
export function Cuenta({ caja, className }: ConCaja) {
  if (!caja.lineas.length) {
    return (
      <div className={cx("flex flex-col items-center gap-2 py-10 text-center text-texto-suave", className)}>
        <Icono de="carrito" className="size-8" />
        <p>La cuenta está vacía.</p>
      </div>
    );
  }
  return (
    <ul className={cx("flex flex-col", className)}>
      {caja.lineas.map(({ producto: p, importe }) => (
        <li key={p.id} className="flex items-center gap-2 border-b border-[color-mix(in_oklab,var(--borde)_40%,var(--superficie))] py-2.5 last:border-0">
          <div className="min-w-0 flex-1">
            <p className="leading-tight font-semibold">{p.nombre}</p>
            <p className="mt-0.5 text-sm text-texto-suave tabular-nums">{dinero(importe)}</p>
          </div>
          <Cantidad caja={caja} producto={p} />
        </li>
      ))}
    </ul>
  );
}

export function Total({ caja, className }: ConCaja) {
  return (
    <p className={cx("flex items-baseline justify-between gap-4", className)}>
      <span className="font-semibold">Total</span>
      <strong aria-live="polite" className="text-3xl leading-none font-bold tracking-tight tabular-nums">{dinero(caja.total)}</strong>
    </p>
  );
}

export function BotonesCuenta({ caja }: ConCaja) {
  return (
    <div className="flex flex-col gap-2">
      <Boton tamano="lg" completo disabled={!caja.lineas.length} onClick={() => caja.setPaso("cobro")}>Cobrar</Boton>
      {caja.lineas.length > 0 && <Boton tamano="sm" variante="fantasma" completo onClick={caja.vaciar}>Vaciar cuenta</Boton>}
    </div>
  );
}

/* Para celular: el total siempre a la vista, y la cuenta a un toque. */
export function BarraCuenta({ caja, className }: ConCaja) {
  return (
    <div className={cx("contents", className)}>
      <BarraFlotante>
        {caja.lineas.length > 0 && (
          <>
            <p className="flex-1 leading-tight">
              <span className="block text-sm whitespace-nowrap text-texto-suave">{caja.piezas === 1 ? "1 producto" : `${caja.piezas} productos`}</span>
              <strong className="text-xl tabular-nums">{dinero(caja.total)}</strong>
            </p>
            <Boton onClick={() => caja.setPaso("cuenta")}>Ver cuenta</Boton>
          </>
        )}
      </BarraFlotante>
    </div>
  );
}

/* La ventana de la venta: la cuenta (en celular), el cobro y el comprobante. */
export function VentanaCobro({ caja }: ConCaja) {
  const { paso, setPaso, ultima } = caja;
  const cerrar = () => setPaso(null);
  // Mientras se cierra, conserva el último contenido para que no parpadee.
  const [visto, setVisto] = useState(paso);
  if (paso && paso !== visto) setVisto(paso);
  const vuelto = ultima?.recibido !== undefined ? redondear(ultima.recibido - ultima.total) : null;

  return (
    <Dialogo
      open={paso !== null}
      onClose={cerrar}
      titulo={visto === "cuenta" ? "Cuenta" : visto === "listo" ? "Venta registrada" : `Cobrar ${dinero(caja.total)}`}
      acciones={
        visto === "cuenta" ? (
          <>
            <Boton variante="terciario" onClick={() => { caja.vaciar(); cerrar(); }}>Vaciar</Boton>
            <Boton disabled={!caja.lineas.length} onClick={() => setPaso("cobro")}>Cobrar {dinero(caja.total)}</Boton>
          </>
        ) : visto === "listo" ? (
          <Boton onClick={cerrar}>Nueva venta</Boton>
        ) : undefined
      }
    >
      {visto === "cuenta" && <Cuenta caja={caja} />}
      {visto === "cobro" && <Cobro caja={caja} />}
      {visto === "listo" && ultima && (
        <div role="status" className="flex flex-col gap-1 pb-2">
          <p className="text-texto-suave">{vuelto ? "Vuelto" : "Total cobrado"}</p>
          <p className="text-5xl leading-tight font-bold tracking-tight tabular-nums">{dinero(vuelto || ultima.total)}</p>
          <p className="text-texto-suave">
            {caja.medios.find((m) => m.id === ultima.medio)?.nombre}
            {vuelto ? `: recibiste ${dinero(ultima.recibido!)} por ${dinero(ultima.total)}.` : "."}
          </p>
        </div>
      )}
    </Dialogo>
  );
}

function Cobro({ caja }: ConCaja) {
  const { total, medios } = caja;
  const nombre = useId();
  const [medio, setMedio] = useState(medios[0]?.id ?? "");
  const [recibido, setRecibido] = useState("");
  const [error, setError] = useState<{ recibido?: string; general?: string }>({});
  const [guardando, setGuardando] = useState(false);
  const conVuelto = !!medios.find((m) => m.id === medio)?.conVuelto;
  const monto = recibido.trim() ? aMonto(recibido) : total; // vacío: pagó exacto
  const vuelto = monto === null ? null : redondear(monto - total);

  async function cobrar(e: FormEvent) {
    e.preventDefault();
    if (guardando) return;
    if (conVuelto && (monto === null || vuelto! < 0)) {
      setError({ recibido: monto === null ? "Escribe un monto, como 50 o 50.50." : `Faltan ${dinero(-vuelto!)}.` });
      return document.getElementById(`${nombre}-recibido`)?.focus();
    }
    setGuardando(true);
    try {
      await caja.cobrar({ medio, ...(conVuelto ? { recibido: monto! } : {}) });
    } catch {
      setError({ general: "No se pudo registrar la venta. La cuenta sigue aquí: intenta de nuevo." });
      setGuardando(false);
    }
  }

  return (
    <form noValidate onSubmit={cobrar} className="flex flex-col gap-5">
      <fieldset className="min-w-0">
        <legend className={cx(claseEtiqueta, "mb-2")}>¿Cómo paga?</legend>
        <div className="grid grid-cols-[repeat(auto-fit,minmax(7.5rem,1fr))] gap-2">
          {medios.map((m) => (
            <label key={m.id} className="borde flex min-h-18 cursor-pointer flex-col items-center justify-center gap-1.5 rounded-control bg-campo p-2 text-center text-sm font-semibold hover:bg-superficie-2 has-checked:border-primario-texto has-checked:bg-primario-suave has-checked:text-primario-texto has-focus-visible:outline-2 has-focus-visible:outline-offset-2 has-focus-visible:outline-primario-texto">
              <input type="radio" name={nombre} value={m.id} checked={medio === m.id} onChange={() => { setMedio(m.id); setError({}); }} className="sr-only" />
              {m.icono}
              {m.nombre}
            </label>
          ))}
        </div>
      </fieldset>

      {conVuelto && (
        <div className="flex flex-col gap-3">
          <CampoTexto id={`${nombre}-recibido`} etiqueta="Recibido" inputMode="decimal" autoComplete="off" placeholder={total.toFixed(2)} value={recibido} onChange={(e) => { setRecibido(e.target.value); setError({}); }} error={error.recibido} ayuda="Si lo dejas vacío, es el monto exacto." />
          <div role="group" aria-label="Montos rápidos" className="flex flex-wrap gap-2">
            {montosRapidos(total).map((m) => <Boton key={m} tamano="sm" variante="terciario" onClick={() => { setRecibido(m.toFixed(2)); setError({}); }}>{m === total ? "Exacto" : dinero(m)}</Boton>)}
          </div>
          <p aria-live="polite" className="flex items-baseline justify-between gap-4 rounded-control bg-superficie-2 px-4 py-3">
            <span>{vuelto !== null && vuelto < 0 ? "Falta" : "Vuelto"}</span>
            <strong className="text-2xl tabular-nums">{vuelto === null ? "—" : dinero(Math.abs(vuelto))}</strong>
          </p>
        </div>
      )}

      {error.general && <p role="alert" className="rounded-control bg-peligro-suave px-4 py-3 text-sm font-medium text-peligro">{error.general}</p>}
      <Boton type="submit" tamano="lg" completo cargando={guardando}>Registrar venta</Boton>
    </form>
  );
}

/* El panel de la cuenta que acompaña a los productos en PC. */
export function PanelCuenta({ caja, titulo, children, className }: ConCaja & { titulo: string; children?: ReactNode }) {
  return (
    <aside aria-label={titulo} className={cx("borde sticky top-[calc(var(--menu-superior,0px)+1rem)] flex max-h-[calc(100dvh-var(--menu-superior,0px)-2rem)] flex-col gap-4 rounded-[min(var(--radio-tarjeta),24px)] bg-superficie p-5 shadow-tarjeta", className)}>
      <h2 className="text-lg font-semibold">{titulo}</h2>
      {children}
      <Total caja={caja} />
      <BotonesCuenta caja={caja} />
    </aside>
  );
}
