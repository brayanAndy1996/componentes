"use client";
import { useEffect, useMemo, useState } from "react";
import { ConElecciones } from "@/catalogo/elecciones";
import { useHoy } from "@/lib/fechas";
import { PantallaAcceso } from "@/pantallas/acceso";
import { EJEMPLOS, reservasDeEjemplo } from "@/pantallas/datos-ejemplo";
import { Mesa, Piscina } from "@/pantallas/ilustraciones";
import { PantallaLista, type Reserva } from "@/pantallas/lista";
import { type Estilo, validarEstilo, variablesDe } from "@/temas/estilo";

export type Modo = "claro" | "oscuro";
export type PantallaId = "acceso" | "lista";
export type Pedido = { pantalla: PantallaId; estilo: Estilo; modo: Modo };

/** La vista avisa con esto al armador que ya puede recibir el estilo. */
export const LISTA = "vista-lista";

/** Para abrir una vista suelta: /vista#... */
export const enHash = (p: Pedido) => `#${encodeURIComponent(JSON.stringify(p))}`;

function leer(dato: unknown): Pedido | null {
  const d = dato as Partial<Pedido> | null;
  const estilo = validarEstilo(d?.estilo);
  if (!estilo) return null;
  return { estilo, pantalla: d?.pantalla === "lista" ? "lista" : "acceso", modo: d?.modo === "oscuro" ? "oscuro" : "claro" };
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
  return (
    <ConElecciones valor={pedido.estilo.disenos}>
      {pedido.pantalla === "acceso" ? <Acceso estilo={pedido.estilo} /> : <Lista key={pedido.estilo.negocio} estilo={pedido.estilo} />}
    </ConElecciones>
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
  const { marca, nombres, filas } = EJEMPLOS[estilo.negocio];
  const iniciales = useMemo(() => (hoy ? reservasDeEjemplo(filas, hoy) : []), [filas, hoy]);
  const [canceladas, setCanceladas] = useState<string[]>([]);
  const reservas = useMemo<Reserva[]>(() => iniciales.map((r) => (canceladas.includes(r.id) ? { ...r, estado: "cancelada" } : r)), [iniciales, canceladas]);
  return <PantallaLista marca={marca} nombres={nombres} reservas={reservas} alCancelar={(r) => setCanceladas((c) => [...c, r.id])} />;
}
