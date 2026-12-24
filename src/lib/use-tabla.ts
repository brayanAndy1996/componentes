"use client";
import { useMemo, useState } from "react";
import type { TablaProps } from "@/components/ui/tipos";

export type Orden = { columna: string; sentido: "asc" | "desc" } | null;

/* Orden, páginas y selección: lo comparten todos los diseños de tabla. */
export function useTabla<T>({ filas, columnas, idDe, porPagina = 0, seleccion = [], onSeleccion }: Pick<TablaProps<T>, "filas" | "columnas" | "idDe" | "porPagina" | "seleccion" | "onSeleccion">) {
  const [orden, setOrden] = useState<Orden>(null);
  const [paginaPedida, irA] = useState(1);

  const ordenadas = useMemo(() => {
    const columna = columnas.find((c) => c.id === orden?.columna);
    if (!orden || !columna) return filas;
    const signo = orden.sentido === "asc" ? 1 : -1;
    return [...filas].sort((a, b) => {
      const [x, y] = [columna.valor(a), columna.valor(b)];
      const diferencia = typeof x === "number" && typeof y === "number" ? x - y : String(x).localeCompare(String(y), "es", { numeric: true });
      return diferencia * signo;
    });
  }, [filas, columnas, orden]);

  const paginas = porPagina ? Math.max(1, Math.ceil(filas.length / porPagina)) : 1;
  const pagina = Math.min(paginaPedida, paginas); // al filtrar puede haber menos páginas
  const visibles = porPagina ? ordenadas.slice((pagina - 1) * porPagina, pagina * porPagina) : ordenadas;

  // Solo cuentan las filas que siguen en la tabla: un filtro puede haber quitado algunas.
  const marcadas = new Set(seleccion);
  const cuantas = filas.filter((f) => marcadas.has(idDe(f))).length;
  const principal = columnas.find((c) => c.principal) ?? columnas[0];

  return {
    seleccion: onSeleccion && {
      todas: filas.length > 0 && cuantas === filas.length,
      algunas: cuantas > 0 && cuantas < filas.length,
      tiene: (f: T) => marcadas.has(idDe(f)),
      nombre: (f: T) => String(principal.valor(f)),
      alternar: (f: T) => onSeleccion(marcadas.has(idDe(f)) ? seleccion.filter((id) => id !== idDe(f)) : [...seleccion, idDe(f)]),
      alternarTodas: () => onSeleccion(cuantas === filas.length ? [] : filas.map(idDe)),
    },
    visibles,
    pagina,
    paginas,
    irA,
    orden,
    ordenarPor(columna: string) {
      setOrden((o) => (o?.columna !== columna ? { columna, sentido: "asc" } : o.sentido === "asc" ? { columna, sentido: "desc" } : null));
      irA(1);
    },
    ariaSort: (columna: string) =>
      orden?.columna !== columna ? undefined : orden.sentido === "asc" ? ("ascending" as const) : ("descending" as const),
  };
}
