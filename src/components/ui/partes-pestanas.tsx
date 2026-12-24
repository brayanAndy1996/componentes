"use client";
import { type CSSProperties, useEffect, useLayoutEffect, useRef, useState } from "react";
import { Tab, TabList, TabPanel, Tabs } from "react-aria-components";
import { Icono } from "@/components/ui/iconos";
import type { PestanasProps } from "@/components/ui/tipos";
import { cx } from "@/lib/cx";

export type ClasesPestanas = {
  /** Lo que rodea a las pestañas: el fondo o la línea. */
  marco: string;
  lista?: string;
  pestana: string;
  /** La marca de la elegida, que se desliza de una a otra. */
  marca?: string;
  cuantos: string;
  panel: string;
};

/* Una lista vertical necesita ancho para el contenido: si no lo hay, va arriba. */
const ANCHO_VERTICAL = 480;
const useEfectoDeDibujo = typeof window === "undefined" ? useEffect : useLayoutEffect;

/* Lo que hacen todas las pestañas: flechas del teclado, deslizar la marca,
   avisar si hay más fuera de la vista, y traer el contenido desde el lado de
   la pestaña elegida. Cada diseño pone las clases, según vaya en columna o no. */
export function BasePestanas({ etiqueta, pestanas, activa, onChange, vertical = false, completo = false, className, clases }: PestanasProps & { clases: (columna: boolean) => ClasesPestanas }) {
  const raiz = useRef<HTMLDivElement>(null);
  const [cabe, setCabe] = useState(true);
  const columna = vertical && cabe;
  const [propia, setPropia] = useState(() => (pestanas.find((p) => !p.disabled) ?? pestanas[0])?.id);
  const elegida = activa ?? propia;
  // De qué lado llega el contenido: 1 si la elegida está después, -1 si está antes, 0 al empezar.
  const [paso, setPaso] = useState({ id: elegida, lado: 0 });
  if (paso.id !== elegida) {
    const lugar = (id: string) => pestanas.findIndex((p) => p.id === id);
    setPaso({ id: elegida, lado: Math.sign(lugar(elegida) - lugar(paso.id)) });
  }

  useEfectoDeDibujo(() => {
    const caja = raiz.current!;
    const medir = () => setCabe(caja.clientWidth >= ANCHO_VERTICAL);
    medir();
    const observador = new ResizeObserver(medir);
    observador.observe(caja);
    return () => observador.disconnect();
  }, []);

  const c = clases(columna);
  const entrada = paso.lado && cx("starting:opacity-0", columna ? (paso.lado > 0 ? "starting:translate-y-2" : "starting:-translate-y-2") : paso.lado > 0 ? "starting:translate-x-2" : "starting:-translate-x-2");

  return (
    <Tabs
      ref={raiz}
      orientation={columna ? "vertical" : "horizontal"}
      selectedKey={elegida}
      onSelectionChange={(k) => {
        setPropia(String(k));
        if (k !== elegida) onChange?.(String(k));
      }}
      className={cx("flex min-w-0 font-texto text-texto", columna ? "flex-row items-start" : "flex-col", className)}
    >
      <Deslizable columna={columna} elegida={elegida} marca={c.marca} className={cx(!columna && completo && "w-full", c.marco)}>
        <TabList aria-label={etiqueta} className={cx("flex", columna ? "flex-col" : completo && "min-w-full", c.lista)}>
          {pestanas.map((p) => (
            <Tab
              key={p.id}
              id={p.id}
              isDisabled={p.disabled}
              className={cx(
                "relative flex h-11 shrink-0 cursor-pointer items-center justify-center gap-2 font-semibold whitespace-nowrap outline-none transition-colors duration-150 data-disabled:cursor-default data-disabled:opacity-50 data-focus-visible:outline-2 data-focus-visible:-outline-offset-2 data-focus-visible:outline-primario-texto motion-reduce:transition-none",
                !columna && completo && "flex-[1_0_0%]",
                c.pestana,
              )}
            >
              {p.icono}
              {p.texto}
              {!!p.cuantos && <span className={cx("grid h-5 min-w-5 place-items-center rounded-full px-1.5 text-xs font-bold tabular-nums", c.cuantos)}>{p.cuantos}</span>}
            </Tab>
          ))}
        </TabList>
      </Deslizable>
      {pestanas.map((p) => (
        <TabPanel
          key={p.id}
          id={p.id}
          className={cx("min-w-0 rounded-[min(var(--radio),8px)] outline-none data-focus-visible:outline-2 data-focus-visible:outline-offset-4 data-focus-visible:outline-primario-texto", columna && "flex-1", c.panel)}
        >
          <div className={cx("transition-[opacity,translate] duration-200 ease-out motion-reduce:transition-none", entrada)}>
            {p.titulo && <p className="text-lg font-semibold">{p.titulo}</p>}
            {p.descripcion && <p className={cx("max-w-prose text-texto-suave", p.titulo && "mt-1")}>{p.descripcion}</p>}
            {p.contenido && <div className={cx((p.titulo || p.descripcion) && "mt-5")}>{p.contenido}</div>}
          </div>
        </TabPanel>
      ))}
    </Tabs>
  );
}

/* Si las pestañas no entran, se deslizan: el borde se desvanece y una flecha
   avanza. Las flechas son para el mouse; con el teclado se pasa de una a otra. */
function Deslizable({ columna, elegida, marca, className, children }: { columna: boolean; elegida: string; marca?: string; className?: string; children: React.ReactNode }) {
  const caja = useRef<HTMLDivElement>(null);
  const [sitio, setSitio] = useState<{ x: number; y: number; w: number; h: number; de: string; animar: boolean } | null>(null);
  const [hay, setHay] = useState({ antes: false, despues: false });

  useEfectoDeDibujo(() => {
    const el = caja.current!;
    const medir = () => {
      const [ido, visto, total] = columna ? [el.scrollTop, el.clientHeight, el.scrollHeight] : [el.scrollLeft, el.clientWidth, el.scrollWidth];
      const antes = ido > 2;
      const despues = ido + visto < total - 2;
      setHay((h) => (h.antes === antes && h.despues === despues ? h : { antes, despues }));
    };
    medir();
    const observador = new ResizeObserver(medir);
    observador.observe(el);
    if (el.firstElementChild) observador.observe(el.firstElementChild);
    el.addEventListener("scroll", medir, { passive: true });
    return () => {
      observador.disconnect();
      el.removeEventListener("scroll", medir);
    };
  }, [columna]);

  // La marca se pone donde está la elegida. Solo se desliza al elegir otra, no cuando cambia el ancho.
  useEfectoDeDibujo(() => {
    const el = caja.current!;
    const medir = () => {
      const pestana = buscar(el, elegida); // al empezar, las pestañas se dibujan un instante después
      if (!pestana) return;
      const { offsetLeft: x, offsetTop: y, offsetWidth: w, offsetHeight: h } = pestana;
      setSitio((s) => (s && s.de === elegida && s.x === x && s.y === y && s.w === w && s.h === h ? s : { x, y, w, h, de: elegida, animar: !!s && s.de !== elegida }));
    };
    medir();
    const observador = new ResizeObserver(medir);
    observador.observe(el);
    observador.observe(el.firstElementChild!);
    return () => observador.disconnect();
  }, [elegida, columna]);

  // La elegida siempre queda a la vista, sin mover la página.
  useEffect(() => {
    const el = caja.current!;
    const pestana = buscar(el, elegida);
    if (!pestana) return;
    const [a, b] = [el.getBoundingClientRect(), pestana.getBoundingClientRect()];
    const falta = columna ? (b.top < a.top + 40 ? b.top - a.top - 40 : Math.max(0, b.bottom - a.bottom + 40)) : b.left < a.left + 40 ? b.left - a.left - 40 : Math.max(0, b.right - a.right + 40);
    if (falta) mover(el, columna, falta);
  }, [elegida, columna, sitio?.de]);

  const hacia = columna ? "to bottom" : "to right";
  const mascara = `linear-gradient(${hacia}, transparent ${hay.antes ? "1rem" : "0"}, black ${hay.antes ? "3.5rem" : "0"}, black calc(100% - ${hay.despues ? "3.5rem" : "0rem"}), transparent calc(100% - ${hay.despues ? "1rem" : "0rem"}))`;
  const flecha = (lado: 1 | -1) => (
    <button
      type="button"
      tabIndex={-1}
      aria-hidden="true"
      onClick={() => mover(caja.current!, columna, lado * (columna ? caja.current!.clientHeight : caja.current!.clientWidth) * 0.6)}
      className={cx("absolute z-1 grid cursor-pointer place-items-center text-texto", columna ? cx("inset-x-0 h-8", lado > 0 ? "bottom-0" : "top-0") : cx("inset-y-0 w-8", lado > 0 ? "right-0" : "left-0"))}
    >
      <Icono de={columna ? (lado > 0 ? "abajo" : "arriba") : lado > 0 ? "derecha" : "izquierda"} />
    </button>
  );
  return (
    <div className={cx("relative flex min-w-0", columna ? "max-h-96 shrink-0 flex-col" : "max-w-full", className)}>
      <div ref={caja} className={cx("min-h-0 min-w-0 flex-1 [scrollbar-width:none]", columna ? "overflow-y-auto" : "overflow-x-auto")} style={hay.antes || hay.despues ? ({ maskImage: mascara } as CSSProperties) : undefined}>
        <div className={cx("relative", !columna && "w-max min-w-full")}>
          {marca && sitio && (
            <div aria-hidden="true" style={{ translate: `${sitio.x}px ${sitio.y}px`, width: sitio.w, height: sitio.h }} className={cx("pointer-events-none absolute top-0 left-0", sitio.animar && "transition-[translate,width,height] duration-250 ease-out motion-reduce:transition-none")}>
              <div className={cx("absolute", marca)} />
            </div>
          )}
          {children}
        </div>
      </div>
      {hay.antes && flecha(-1)}
      {hay.despues && flecha(1)}
    </div>
  );
}

const buscar = (el: HTMLElement, id: string) => el.querySelector<HTMLElement>(`[role="tab"][data-key="${CSS.escape(id)}"]`);

function mover(el: HTMLElement, columna: boolean, cuanto: number) {
  const behavior = matchMedia("(prefers-reduced-motion: reduce)").matches ? "auto" : "smooth";
  el.scrollBy({ [columna ? "top" : "left"]: cuanto, behavior });
}
