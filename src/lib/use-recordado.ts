"use client";
import { useCallback, useSyncExternalStore } from "react";

/* Una preferencia que se recuerda en este navegador, como el menú oculto. Todos
   los que usan la misma clave cambian a la vez, también en otras pestañas. */
const oyentes = new Set<() => void>();
const memoria = new Map<string, string>(); // si el navegador no deja guardar

function leer(clave: string) {
  try {
    return localStorage.getItem(clave) ?? memoria.get(clave) ?? null;
  } catch {
    return memoria.get(clave) ?? null;
  }
}
function escuchar(avisar: () => void) {
  oyentes.add(avisar);
  addEventListener("storage", avisar);
  return () => {
    oyentes.delete(avisar);
    removeEventListener("storage", avisar);
  };
}

export function useRecordado(clave: string, inicial: string): [string, (valor: string) => void] {
  const valor = useSyncExternalStore(escuchar, () => leer(clave) ?? inicial, () => inicial);
  const cambiar = useCallback(
    (nuevo: string) => {
      memoria.set(clave, nuevo);
      try {
        localStorage.setItem(clave, nuevo);
      } catch {
        /* se recuerda solo hasta recargar */
      }
      oyentes.forEach((avisar) => avisar());
    },
    [clave],
  );
  return [valor, cambiar];
}
