"use client";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { type CSSProperties, type ReactNode, useEffect, useRef, useState } from "react";
import { CambiarModo } from "@/catalogo/barra";
import { guardadoIgual, useBorrador } from "@/catalogo/borrador";
import { ConEstilo } from "@/catalogo/con-estilo";
import { Copiar } from "@/catalogo/copiar";
import { DEMOS, ES_ANCHO, Miniatura } from "@/catalogo/demos";
import { Conmutador } from "@/catalogo/grilla";
import { TIPOS } from "@/catalogo/registro";
import { type IrA, LISTA, PANTALLAS, type PantallaId, type Pedido } from "@/catalogo/vista";
import { CampoTexto } from "@/components/ui/campo-texto";
import { Icono, JUEGOS_DIBUJADOS } from "@/components/ui/iconos";
import { Boton } from "@/disenos/boton/solido";
import { JUEGOS } from "@/iconos/lista";
import { cx } from "@/lib/cx";
import { aId, coloresDe, type Elecciones, type Estilo, FORMAS, NEGOCIOS, SOMBRAS, type TipoId } from "@/temas/estilo";
import { PALETAS } from "@/temas/paletas";
import { TIPOGRAFIAS } from "@/temas/tipografias";

const claves = <T extends object>(o: T) => Object.keys(o) as (keyof T & string)[];

/* Un grupo de opciones donde se elige una. Se recorre con las flechas. */
function Grupo<V extends string>({ titulo, nombre, opciones, valor, alCambiar, children, className }: {
  titulo: string; nombre: string; opciones: V[]; valor: V | null; alCambiar: (v: V) => void; children: (v: V) => ReactNode; className?: string;
}) {
  return (
    <fieldset className="min-w-0">
      <legend className="mb-2.5 text-sm font-semibold">{titulo}</legend>
      <div className={cx("grid gap-2", className)}>
        {opciones.map((o) => (
          <label key={o} className="borde relative flex min-w-0 cursor-pointer items-center overflow-hidden rounded-control bg-superficie hover:border-texto-suave has-checked:border-primario-texto has-checked:ring-1 has-checked:ring-primario-texto has-focus-visible:outline-2 has-focus-visible:outline-offset-2 has-focus-visible:outline-primario-texto">
            <input type="radio" name={nombre} value={o} checked={valor === o} onChange={() => alCambiar(o)} className="absolute inset-0 cursor-pointer appearance-none opacity-0" />
            {children(o)}
          </label>
        ))}
      </div>
    </fieldset>
  );
}

function Muestras({ estilo, modo }: { estilo: Pick<Estilo, "paleta" | "marca">; modo: "claro" | "oscuro" }) {
  const c = coloresDe(estilo);
  const i = modo === "oscuro" ? 1 : 0;
  return (
    <span aria-hidden="true" className="pointer-events-none flex h-9 w-full">
      {[c.fondo, c.superficie2, c.primario, c.acento, c.texto].map((par, n) => <span key={n} className="flex-1" style={{ background: par[i] }} />)}
    </span>
  );
}

function ColorDeMarca() {
  const { estilo, cambiar } = useBorrador();
  const [texto, setTexto] = useState(estilo.marca ?? "");
  const [visto, setVisto] = useState(estilo.marca);
  if (visto !== estilo.marca) { // el color cambió desde fuera (otro estilo elegido)
    setVisto(estilo.marca);
    setTexto(estilo.marca ?? "");
  }
  const valido = /^#?[0-9a-f]{6}$/i.test(texto.trim());
  const escribir = (t: string) => {
    setTexto(t);
    if (/^#?[0-9a-f]{6}$/i.test(t.trim())) cambiar({ marca: `#${t.trim().replace("#", "").toLowerCase()}` });
    else if (!t.trim()) cambiar({ marca: undefined });
  };
  return (
    <div className="mt-3 flex items-start gap-2">
      <input id="marca-selector" type="color" aria-label="Elegir color de marca" value={estilo.marca ?? coloresDe(estilo).primario[0]} onChange={(e) => escribir(e.target.value)} className="borde foco mt-6.5 size-11 shrink-0 cursor-pointer appearance-none overflow-hidden rounded-control bg-transparent p-0 [&::-moz-color-swatch]:border-0 [&::-webkit-color-swatch]:border-0 [&::-webkit-color-swatch-wrapper]:p-0" />
      <CampoTexto id="marca" etiqueta="Color de tu marca" placeholder="Opcional: #0068e0" value={texto} onChange={(e) => escribir(e.target.value)} error={texto && !valido && "Usa 6 cifras, como #0068e0."} className="flex-1" />
      {estilo.marca && <button type="button" onClick={() => cambiar({ marca: undefined })} aria-label="Quitar color de marca" className="foco mt-6.5 grid size-11 shrink-0 cursor-pointer place-items-center rounded-control text-texto-suave hover:bg-superficie-2"><Icono de="cerrar" /></button>}
    </div>
  );
}

function Controles() {
  const { guardados, estilo, modo, cambiar } = useBorrador();
  const igual = guardadoIgual(guardados, estilo);
  return (
    <div className="flex flex-col gap-8">
      <Grupo titulo="Empezar desde" nombre="desde" className="grid-cols-2" opciones={guardados.map((g) => g.id)} valor={igual?.id ?? null} alCambiar={(id) => cambiar({ marca: undefined, ...guardados.find((g) => g.id === id)!.estilo })}>
        {(id) => {
          const g = guardados.find((x) => x.id === id)!;
          return (
            <span className="min-w-0 flex-1">
              <Muestras estilo={g.estilo} modo={modo} />
              <span className="block truncate px-3 py-2.5 text-lg leading-tight" style={{ fontFamily: TIPOGRAFIAS[g.estilo.tipografia].titulo, fontWeight: TIPOGRAFIAS[g.estilo.tipografia].peso }}>{g.estilo.nombre}</span>
            </span>
          );
        }}
      </Grupo>

      <div>
        <Grupo titulo="Colores" nombre="paleta" className="grid-cols-2" opciones={claves(PALETAS)} valor={estilo.paleta} alCambiar={(paleta) => cambiar({ paleta })}>
          {(p) => (
            <span className="min-w-0 flex-1">
              <Muestras estilo={{ paleta: p }} modo={modo} />
              <span className="block truncate px-3 py-2 text-sm">{PALETAS[p].nombre}</span>
            </span>
          )}
        </Grupo>
        <ColorDeMarca />
      </div>

      <Grupo titulo="Tipografía" nombre="tipografia" className="grid-cols-2" opciones={claves(TIPOGRAFIAS)} valor={estilo.tipografia} alCambiar={(tipografia) => cambiar({ tipografia })}>
        {(t) => (
          <span className="min-w-0 flex-1 px-3 py-2">
            <span className="block text-2xl leading-tight" style={{ fontFamily: TIPOGRAFIAS[t].titulo, fontWeight: TIPOGRAFIAS[t].peso, letterSpacing: TIPOGRAFIAS[t].tracking }}>Reservas</span>
            <span className="block truncate text-[0.8125rem] text-texto-suave">{TIPOGRAFIAS[t].nombre}</span>
          </span>
        )}
      </Grupo>

      <Grupo titulo="Bordes" nombre="forma" className="grid-cols-3" opciones={claves(FORMAS)} valor={estilo.forma} alCambiar={(forma) => cambiar({ forma })}>
        {(f) => (
          <span className="flex flex-1 flex-col items-center gap-2 px-2 pt-3 pb-2.5 text-sm">
            <span aria-hidden="true" className="h-7 w-12 border-2 border-texto-suave bg-superficie-2" style={{ borderRadius: { recto: 0, suave: 7, redondo: 14 }[f] }} />
            {FORMAS[f].nombre}
          </span>
        )}
      </Grupo>

      <Grupo titulo="Sombra" nombre="sombra" className="grid-cols-3" opciones={claves(SOMBRAS)} valor={estilo.sombra} alCambiar={(sombra) => cambiar({ sombra })}>
        {(s) => (
          <span className="flex flex-1 flex-col items-center gap-2 px-2 pt-3 pb-2.5 text-sm">
            <span aria-hidden="true" className="h-7 w-12 rounded-[6px] border border-borde bg-superficie" style={{ boxShadow: { ninguna: "none", suave: "0 5px 10px -3px rgb(0 0 0 / .35)", dura: "3px 3px 0 var(--texto)" }[s] }} />
            {SOMBRAS[s].nombre}
          </span>
        )}
      </Grupo>

      <Grupo titulo="Íconos" nombre="iconos" className="grid-cols-2" opciones={claves(JUEGOS)} valor={estilo.iconos} alCambiar={(iconos) => cambiar({ iconos })}>
        {(j) => {
          const Dibujo = JUEGOS_DIBUJADOS[j].Icono;
          return (
            <span className="flex flex-1 flex-col gap-2 px-3 pt-3 pb-2.5 text-sm">
              <span className="flex gap-2.5">{(["calendario", "personas", "reloj", "tarjeta", "editar"] as const).map((i) => <Dibujo key={i} de={i} />)}</span>
              {JUEGOS[j].nombre}
            </span>
          );
        }}
      </Grupo>

      {claves(TIPOS).map((tipo: TipoId) => {
        const Demo = DEMOS[tipo];
        const disenos = TIPOS[tipo].disenos as Record<string, { nombre: string }>;
        return (
          <Grupo key={tipo} titulo={TIPOS[tipo].nombre} nombre={tipo} className={tipo === "boton" ? "grid-cols-2" : undefined} opciones={claves(disenos)} valor={estilo.disenos[tipo]} alCambiar={(d) => cambiar({ disenos: { ...estilo.disenos, [tipo]: d } as Elecciones })}>
            {(d) => (
              <span className="pointer-events-none min-w-0 flex-1">
                <span inert className="block">
                  <ConEstilo className={cx("grid grid-cols-[minmax(0,1fr)] relative isolate overflow-hidden", ES_ANCHO[tipo] ? "h-40 justify-items-center" : "place-items-center p-3 [&>*]:[zoom:0.72]", tipo === "boton" && "h-18")}>
                    {ES_ANCHO[tipo] ? <Miniatura tipo={tipo} diseno={d} escala={0.37} /> : <Demo diseno={d} breve />}
                  </ConEstilo>
                </span>
                <span className="borde-t block px-3 py-2 text-sm">{disenos[d].nombre}</span>
              </span>
            )}
          </Grupo>
        );
      })}

      <Grupo titulo="Ejemplo que se muestra" nombre="negocio" className="grid-cols-2" opciones={claves(NEGOCIOS)} valor={estilo.negocio} alCambiar={(negocio) => cambiar({ negocio })}>
        {(n) => <span className="px-3 py-3 text-sm">{NEGOCIOS[n]}</span>}
      </Grupo>
    </div>
  );
}

const TAMANOS = { pc: { ancho: 1280, alto: 800 }, celular: { ancho: 390, alto: 844 } };

/* La pantalla real dentro de un iframe, encogida para que entre completa. */
function VistaPrevia({ pantalla, tamano, irA }: { pantalla: PantallaId; tamano: keyof typeof TAMANOS; irA: (p: PantallaId) => void }) {
  const { estilo, modo } = useBorrador();
  const zona = useRef<HTMLDivElement>(null);
  const marco = useRef<HTMLIFrameElement>(null);
  const [caja, setCaja] = useState({ w: 0, h: 0 });

  useEffect(() => {
    const ro = new ResizeObserver(([e]) => setCaja({ w: e.contentRect.width, h: e.contentRect.height }));
    ro.observe(zona.current!);
    return () => ro.disconnect();
  }, []);

  // Manda el estilo cuando la vista avisa que está lista y en cada cambio.
  useEffect(() => {
    const enviar = () => marco.current?.contentWindow?.postMessage({ pantalla, estilo, modo } satisfies Pedido, location.origin);
    const oir = (e: MessageEvent) => {
      if (e.source !== marco.current?.contentWindow) return;
      if (e.data === LISTA) enviar();
      const destino = (e.data as Partial<IrA>)?.irA;
      if (destino && Object.hasOwn(PANTALLAS, destino)) irA(destino);
    };
    enviar();
    addEventListener("message", oir);
    return () => removeEventListener("message", oir);
  }, [pantalla, estilo, modo, irA]);

  const { ancho, alto } = TAMANOS[tamano];
  const escala = !caja.w ? 0 : tamano === "pc" ? Math.min(1, caja.w / ancho) : Math.min(1, caja.w / ancho, caja.h / alto);
  const altoReal = tamano === "pc" && escala ? Math.max(alto, caja.h / escala) : alto;
  const medida: CSSProperties = { width: ancho, height: altoReal, transform: `scale(${escala})` };

  return (
    <div ref={zona} className="grid min-h-0 min-w-0 flex-1 justify-center overflow-hidden max-lg:h-[62dvh] max-lg:flex-none">
      <div style={{ width: ancho * escala, height: altoReal * escala }} className={cx("borde overflow-hidden bg-superficie", tamano === "celular" ? "rounded-[28px]" : "rounded-[16px]")}>
        <iframe ref={marco} src="/vista" title="Vista previa del estilo" style={medida} className="origin-top-left border-0" />
      </div>
    </div>
  );
}

type Aviso = { tipo: "listo" | "existe" | "error"; texto: string; id?: string } | null;

function Guardar() {
  const { estilo, cambiar } = useBorrador();
  const router = useRouter();
  const [aviso, setAviso] = useState<Aviso>(null);
  const [guardando, setGuardando] = useState(false);

  async function guardar(reemplazar: boolean) {
    if (!aId(estilo.nombre)) return setAviso({ tipo: "error", texto: "Escribe un nombre para guardar el estilo." });
    setGuardando(true);
    try {
      const r = await fetch("/api/estilos", { method: "POST", headers: { "content-type": "application/json" }, body: JSON.stringify({ estilo, reemplazar }) });
      const datos = await r.json();
      if (r.status === 409) setAviso({ tipo: "existe", texto: `Ya existe un estilo llamado "${estilo.nombre.trim()}".` });
      else if (!r.ok) setAviso({ tipo: "error", texto: datos.error });
      else {
        cambiar({ nombre: estilo.nombre.trim() });
        setAviso({ tipo: "listo", texto: `Guardado en estilos/${datos.id}.json`, id: datos.id });
        router.refresh();
      }
    } catch {
      setAviso({ tipo: "error", texto: "No se pudo guardar. Revisa que el catálogo siga abierto en tu terminal." });
    } finally {
      setGuardando(false);
    }
  }

  const comando = aviso?.id && `npm run llevar -- ${aviso.id} ../mi-proyecto`;
  return (
    <form onSubmit={(e) => { e.preventDefault(); guardar(false); }} className="borde-t flex flex-col gap-3 bg-superficie p-5">
      <div className="flex items-end gap-2">
        <CampoTexto id="nombre" etiqueta="Nombre del estilo" value={estilo.nombre} maxLength={60} onChange={(e) => { cambiar({ nombre: e.target.value }); setAviso(null); }} className="flex-1" />
        <Boton type="submit" cargando={guardando}>Guardar</Boton>
      </div>
      <div aria-live="polite" className="text-sm empty:hidden">
        {aviso && (
          <div className="flex flex-col gap-2.5">
            <p className={cx("font-medium", aviso.tipo === "listo" ? "text-exito" : aviso.tipo === "error" ? "text-peligro" : "text-texto")}>{aviso.texto}</p>
            {aviso.tipo === "existe" && (
              <div className="flex flex-wrap gap-2">
                <Boton tamano="sm" variante="peligro" onClick={() => guardar(true)}>Reemplazarlo</Boton>
                <span className="self-center text-texto-suave">o cambia el nombre</span>
              </div>
            )}
            {comando && (
              <>
                <p className="text-texto-suave">Para usarlo en un proyecto de Next.js:</p>
                <div className="flex items-center gap-2 rounded-control bg-superficie-2 p-2 pl-3">
                  <code className="min-w-0 flex-1 font-mono text-[0.8125rem] break-words">{comando}</code>
                  <Copiar texto={comando} />
                </div>
              </>
            )}
          </div>
        )}
      </div>
    </form>
  );
}

export function Armador() {
  const [pantalla, setPantalla] = useState<PantallaId>("acceso");
  const [tamano, setTamano] = useState<keyof typeof TAMANOS>("pc");
  useEffect(() => {
    if (matchMedia("(max-width: 640px)").matches) setTamano("celular");
  }, []);
  return (
    <div className="grid grid-cols-[minmax(0,1fr)] lg:h-dvh lg:grid-cols-[25rem_minmax(0,1fr)]">
      <aside aria-label="Opciones del estilo" className="flex min-h-0 flex-col max-lg:order-last lg:border-r lg:border-borde">
        <header className="borde-b flex items-center gap-3 bg-superficie p-5 max-lg:hidden">
          <Volver />
          <h1 className="titulo text-xl">Armar estilo de página</h1>
        </header>
        <div className="min-h-0 flex-1 overflow-y-auto p-5"><Controles /></div>
        <Guardar />
      </aside>
      <main aria-label="Vista previa" className="flex min-h-0 min-w-0 flex-col gap-4 bg-superficie-2 p-4 lg:p-6">
        <div className="flex items-center gap-3 lg:hidden"><Volver /><h1 className="titulo text-xl">Armar estilo de página</h1></div>
        <div className="flex flex-wrap items-center gap-3 [&_[role=group]]:bg-fondo">
          <Conmutador etiqueta="Pantalla" valor={pantalla} alCambiar={setPantalla} opciones={Object.entries(PANTALLAS) as [PantallaId, string][]} />
          <Conmutador etiqueta="Tamaño" valor={tamano} alCambiar={setTamano} opciones={[["pc", "PC"], ["celular", "Celular"]]} />
          <div className="ml-auto"><CambiarModo /></div>
        </div>
        <VistaPrevia pantalla={pantalla} tamano={tamano} irA={setPantalla} />
      </main>
    </div>
  );
}

function Volver() {
  return (
    <Link href="/" aria-label="Volver al catálogo" className="foco -ml-2 grid size-10 place-items-center rounded-control text-texto-suave hover:bg-superficie-2 hover:text-texto">
      <Icono de="izquierda" />
    </Link>
  );
}
