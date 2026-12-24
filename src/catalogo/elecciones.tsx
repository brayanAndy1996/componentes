"use client";
import { createContext, use, type ReactNode } from "react";
import { type JuegoId, PRINCIPAL } from "@/iconos/lista";
import { DISENOS, type Elecciones, type Estilo, type TipoId } from "@/temas/estilo";

/* Qué diseño usa cada componente, y con qué íconos, en esta parte de la página. */
const Contexto = createContext<Pick<Estilo, "disenos" | "iconos"> | null>(null);

export function ConElecciones({ estilo, children }: { estilo: Pick<Estilo, "disenos" | "iconos">; children: ReactNode }) {
  return <Contexto value={estilo}>{children}</Contexto>;
}

export function useDiseno<T extends TipoId>(tipo: T): Elecciones[T] {
  return use(Contexto)?.disenos[tipo] ?? (DISENOS[tipo][0] as Elecciones[T]);
}

export const useJuego = (): JuegoId => use(Contexto)?.iconos ?? PRINCIPAL;
