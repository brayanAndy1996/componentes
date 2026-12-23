/*
 * CONTRATOS: qué recibe cada componente, sin importar su diseño.
 * Gracias a esto se puede cambiar un diseño por otro sin tocar las pantallas.
 *
 * Regla de nombres: lo que ya existe en HTML se llama como en HTML
 * (value, onChange, disabled, name...). Lo propio va en español.
 */
import type { ComponentProps, ReactNode } from "react";

export type BotonProps = ComponentProps<"button"> & {
  variante?: "primario" | "secundario" | "suave" | "peligro";
  tamano?: "sm" | "md" | "lg";
  icono?: ReactNode;
  cargando?: boolean;
  /** Ocupa todo el ancho disponible. */
  completo?: boolean;
};

type Campo = {
  etiqueta: string;
  /** Oculta la etiqueta a la vista, pero la mantiene para lectores de pantalla. */
  etiquetaOculta?: boolean;
  ayuda?: ReactNode;
  error?: ReactNode;
  name?: string;
  disabled?: boolean;
  className?: string;
};

export type CampoFechaProps = Campo & {
  /** Fecha como "aaaa-mm-dd", o null si está vacía. */
  value: string | null;
  onChange: (fecha: string | null) => void;
  min?: string;
  max?: string;
};

export type CampoTextoProps = Omit<ComponentProps<"input">, "size"> & Campo & { icono?: ReactNode };

export type Opcion = { valor: string; texto: string };
export type SeleccionProps = Campo & {
  opciones: Opcion[];
  value: string;
  onChange: (valor: string) => void;
};

export type Columna<T> = {
  id: string;
  titulo: string;
  /** Dato simple: se usa para ordenar y, si no hay `celda`, para mostrar. */
  valor: (fila: T) => string | number;
  celda?: (fila: T) => ReactNode;
  ordenable?: boolean;
  /** La columna que identifica a la fila (un nombre). Marca solo una. */
  principal?: boolean;
  numerica?: boolean;
};

export type TablaProps<T> = {
  /** Describe la tabla para lectores de pantalla. */
  etiqueta: string;
  columnas: Columna<T>[];
  filas: T[];
  idDe: (fila: T) => string;
  /** Botones al final de cada fila. */
  acciones?: (fila: T) => ReactNode;
  /** Qué mostrar cuando no hay filas. */
  vacio?: ReactNode;
  /** Filas por página. Sin este valor se muestran todas. */
  porPagina?: number;
};
