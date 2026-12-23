"use client";
import { createContext, use, type ReactNode } from "react";
import { DISENOS, type Elecciones, type TipoId } from "@/temas/estilo";

/* Qué diseño usa cada componente en esta parte de la página. */
const Contexto = createContext<Elecciones | null>(null);

export function ConElecciones({ valor, children }: { valor: Elecciones; children: ReactNode }) {
  return <Contexto value={valor}>{children}</Contexto>;
}

export function useDiseno<T extends TipoId>(tipo: T): Elecciones[T] {
  return use(Contexto)?.[tipo] ?? (DISENOS[tipo][0] as Elecciones[T]);
}
