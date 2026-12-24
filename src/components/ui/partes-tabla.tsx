"use client";
import { Casilla } from "@/components/ui/casilla";
import { Icono } from "@/components/ui/iconos";
import type { Columna } from "@/components/ui/tipos";
import type { useTabla } from "@/lib/use-tabla";
import { cx } from "@/lib/cx";

type Tabla = ReturnType<typeof useTabla>;
type Seleccion<T> = NonNullable<ReturnType<typeof useTabla<T>>["seleccion"]>;

/* Marca o desmarca todas las filas, también las de otras páginas. */
export function MarcarTodas<T>({ seleccion, conTexto }: { seleccion: Seleccion<T>; conTexto?: boolean }) {
  return <Casilla etiquetaOculta={!conTexto} checked={seleccion.todas} parcial={seleccion.algunas} onChange={seleccion.alternarTodas}>Seleccionar todas</Casilla>;
}

export function MarcarFila<T>({ seleccion, fila }: { seleccion: Seleccion<T>; fila: T }) {
  return <Casilla etiquetaOculta checked={seleccion.tiene(fila)} onChange={() => seleccion.alternar(fila)}>Seleccionar {seleccion.nombre(fila)}</Casilla>;
}

/* Título de columna; si se puede ordenar, es un botón. */
export function TituloColumna<T>({ columna, tabla }: { columna: Columna<T>; tabla: Pick<Tabla, "orden" | "ordenarPor"> }) {
  if (!columna.ordenable) return columna.titulo;
  const sentido = tabla.orden?.columna === columna.id ? tabla.orden.sentido : null;
  return (
    <button type="button" onClick={() => tabla.ordenarPor(columna.id)} className={cx("foco -mx-1.5 inline-flex cursor-pointer items-center gap-1 rounded-[min(var(--radio),8px)] px-1.5 py-1", columna.numerica && "flex-row-reverse")}>
      {columna.titulo}
      <Icono de={sentido === "asc" ? "arriba" : sentido === "desc" ? "abajo" : "ordenar"} className={cx("size-3.5", !sentido && "opacity-55")} />
    </button>
  );
}

export function Paginacion({ de, tabla: { pagina, paginas, irA }, className }: { de: string; tabla: Pick<Tabla, "pagina" | "paginas" | "irA">; className?: string }) {
  if (paginas < 2) return null;
  const boton = "foco grid size-9 cursor-pointer place-items-center rounded-control text-texto hover:bg-superficie-2 disabled:pointer-events-none disabled:opacity-35";
  return (
    <nav aria-label={`Páginas de ${de}`} className={cx("flex items-center justify-between gap-3 font-texto text-sm text-texto-suave", className)}>
      <span aria-live="polite">Página {pagina} de {paginas}</span>
      <span className="flex gap-1">
        <button type="button" aria-label="Página anterior" disabled={pagina === 1} onClick={() => irA(pagina - 1)} className={boton}><Icono de="izquierda" className="size-4" /></button>
        <button type="button" aria-label="Página siguiente" disabled={pagina === paginas} onClick={() => irA(pagina + 1)} className={boton}><Icono de="derecha" className="size-4" /></button>
      </span>
    </nav>
  );
}

export const VACIO = "No hay resultados.";
