"use client";
import { type MouseEvent, type ReactNode, useEffect, useMemo, useState } from "react";
import { ConElecciones } from "@/catalogo/elecciones";
import { useHoy } from "@/lib/fechas";
import { PantallaAcceso } from "@/pantallas/acceso";
import { EJEMPLOS, reservasDeEjemplo, turnosDeEjemplo } from "@/pantallas/datos-ejemplo";
import { PantallaHorario } from "@/pantallas/horario";
import { Mesa, Piscina } from "@/pantallas/ilustraciones";
import { PantallaLista, type Reserva } from "@/pantallas/lista";
import { Marco, SECCIONES } from "@/pantallas/marco";
import { type Estilo, validarEstilo, variablesDe } from "@/temas/estilo";

export type Modo = "claro" | "oscuro";
export const PANTALLAS = { acceso: "Acceso", lista: "Lista con filtros", horario: "Horario" } as const;
export type PantallaId = keyof typeof PANTALLAS;
export type Pedido = { pantalla: PantallaId; estilo: Estilo; modo: Modo };

/** La vista avisa con esto al armador que ya puede recibir el estilo. */
export const LISTA = "vista-lista";
/** Y con esto, que se eligió otra pantalla desde su propio menú. */
export type IrA = { irA: PantallaId };

/** Para abrir una vista suelta: /vista#... */
export const enHash = (p: Pedido) => `#${encodeURIComponent(JSON.stringify(p))}`;

function leer(dato: unknown): Pedido | null {
  const d = dato as Partial<Pedido> | null;
  const estilo = validarEstilo(d?.estilo);
  if (!estilo) return null;
  return { estilo, pantalla: d?.pantalla && Object.hasOwn(PANTALLAS, d.pantalla) ? d.pantalla : "acceso", modo: d?.modo === "oscuro" ? "oscuro" : "claro" };
}

/* Una pantalla completa con un estilo. Vive en un iframe del armador, que le
   manda cada cambio por mensaje; así se ve igual que en un proyecto real. */
export function Vista() {
  const [pedido, setPedido] = useState<Pedido | null>(null);

  useEffect(() => {
    try {
      setPedido(leer(JSON.parse(decodeURIComponent(location.hash.slice(1)))));
    } catch {
      /* sin estilo en la dirección: espera el mensaje del armador */
    }
    const oir = (e: MessageEvent) => {
      if (e.source !== window.parent) return;
      const nuevo = leer(e.data);
      if (nuevo) setPedido(nuevo);
    };
    addEventListener("message", oir);
    if (window.parent !== window) window.parent.postMessage(LISTA, location.origin);
    return () => removeEventListener("message", oir);
  }, []);

  useEffect(() => {
    if (!pedido) return;
    const raiz = document.documentElement;
    raiz.dataset.modo = pedido.modo;
    for (const [k, v] of Object.entries(variablesDe(pedido.estilo))) raiz.style.setProperty(k, v);
  }, [pedido]);

  if (!pedido) return null;
  const { pantalla, estilo } = pedido;
  const irA = (destino: PantallaId) => {
    setPedido({ ...pedido, pantalla: destino });
    if (window.parent !== window) window.parent.postMessage({ irA: destino } satisfies IrA, location.origin);
  };
  return (
    <ConElecciones valor={estilo.disenos}>
      {pantalla === "acceso" ? (
        <Acceso estilo={estilo} />
      ) : (
        <DentroDelMenu key={estilo.negocio} estilo={estilo} pantalla={pantalla} irA={irA}>
          {pantalla === "lista" ? <Lista estilo={estilo} /> : <Horario estilo={estilo} />}
        </DentroDelMenu>
      )}
    </ConElecciones>
  );
}

/* El menú de muestra: solo lleva a las pantallas que ya existen. */
function DentroDelMenu({ estilo, pantalla, irA, children }: { estilo: Estilo; pantalla: PantallaId; irA: (p: PantallaId) => void; children: ReactNode }) {
  const { marca, usuario } = EJEMPLOS[estilo.negocio];
  const alTocar = (e: MouseEvent) => {
    const direccion = (e.target as Element).closest("a")?.getAttribute("href");
    const seccion = SECCIONES.find((s) => direccion?.endsWith(s.href));
    if (!seccion) return;
    e.preventDefault();
    if (Object.hasOwn(PANTALLAS, seccion.id)) irA(seccion.id as PantallaId);
  };
  return (
    <div onClickCapture={alTocar}>
      <Marco marca={marca} activo={pantalla} usuario={usuario} alSalir={() => irA("acceso")}>{children}</Marco>
    </div>
  );
}

function Acceso({ estilo }: { estilo: Estilo }) {
  const Dibujo = estilo.negocio === "natacion" ? Piscina : Mesa;
  return (
    <PantallaAcceso
      marca={EJEMPLOS[estilo.negocio].marca}
      imagen={<Dibujo />}
      alEntrar={async () => {
        await new Promise((r) => setTimeout(r, 900));
        return "Esta es una pantalla de muestra: aquí conectarás tu inicio de sesión.";
      }}
    />
  );
}

function Lista({ estilo }: { estilo: Estilo }) {
  const hoy = useHoy();
  const { nombres, filas } = EJEMPLOS[estilo.negocio];
  const iniciales = useMemo(() => (hoy ? reservasDeEjemplo(filas, hoy) : []), [filas, hoy]);
  const [canceladas, setCanceladas] = useState<string[]>([]);
  const reservas = useMemo<Reserva[]>(() => iniciales.map((r) => (canceladas.includes(r.id) ? { ...r, estado: "cancelada" } : r)), [iniciales, canceladas]);
  return <PantallaLista nombres={nombres} reservas={reservas} alCancelar={(r) => setCanceladas((c) => [...c, r.id])} />;
}

function Horario({ estilo }: { estilo: Estilo }) {
  const hoy = useHoy();
  const { crear, clases } = EJEMPLOS[estilo.negocio];
  const turnos = useMemo(() => (hoy ? turnosDeEjemplo(clases, hoy) : []), [clases, hoy]);
  return <PantallaHorario crear={crear} turnos={turnos} />;
}
