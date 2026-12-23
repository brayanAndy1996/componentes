"use client";
import { createContext, use, useEffect, useMemo, useState, type ReactNode } from "react";
import type { Guardado } from "@/catalogo/estilos-guardados";
import type { Modo } from "@/catalogo/vista";
import { type Estilo, validarEstilo } from "@/temas/estilo";

/* El estilo que estás armando. Todo el catálogo se muestra con él. */
type Borrador = {
  guardados: Guardado[];
  estilo: Estilo;
  modo: Modo;
  cambiar: (parte: Partial<Estilo>) => void;
  cambiarModo: (modo: Modo) => void;
};

const Contexto = createContext<Borrador | null>(null);
const CLAVE = "componentes:borrador";

export function ProveedorBorrador({ guardados, children }: { guardados: Guardado[]; children: ReactNode }) {
  const [estilo, setEstilo] = useState(guardados[0].estilo);
  const [modo, setModo] = useState<Modo>("claro");
  const [listo, setListo] = useState(false);

  // Al abrir: recupera lo que quedó a medias y el modo del sistema.
  useEffect(() => {
    let previo: { estilo?: unknown; modo?: unknown } = {};
    try {
      previo = JSON.parse(localStorage.getItem(CLAVE) ?? "{}") ?? {};
    } catch {
      /* sin almacenamiento, empieza de cero */
    }
    const recuperado = validarEstilo(previo.estilo);
    if (recuperado) setEstilo(recuperado);
    const oscuro = previo.modo ? previo.modo === "oscuro" : matchMedia("(prefers-color-scheme: dark)").matches;
    setModo(oscuro ? "oscuro" : "claro");
    setListo(true);
  }, []);

  useEffect(() => {
    if (!listo) return;
    document.documentElement.dataset.modo = modo;
    try {
      localStorage.setItem(CLAVE, JSON.stringify({ estilo, modo }));
    } catch {
      /* da igual: solo se pierde al cerrar */
    }
  }, [estilo, modo, listo]);

  const valor = useMemo<Borrador>(
    () => ({ guardados, estilo, modo, cambiar: (parte) => setEstilo((e) => ({ ...e, ...parte })), cambiarModo: setModo }),
    [guardados, estilo, modo],
  );
  return <Contexto value={valor}>{children}</Contexto>;
}

export function useBorrador() {
  const valor = use(Contexto);
  if (!valor) throw new Error("useBorrador necesita <ProveedorBorrador>");
  return valor;
}

/** El estilo guardado idéntico al borrador, si lo hay. */
export const guardadoIgual = (guardados: Guardado[], estilo: Estilo) =>
  guardados.find((g) => JSON.stringify(validarEstilo(g.estilo)) === JSON.stringify(validarEstilo(estilo)));
