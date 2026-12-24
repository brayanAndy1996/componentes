import type { ReactNode } from "react";

/** Los campos de una sección, en una o dos columnas según el espacio. */
export const claseCampos = "grid grid-cols-[minmax(0,1fr)] gap-x-4 gap-y-5 @md:grid-cols-2";

/** Dentro de un diálogo, el pie queda fijo abajo para no tener que buscarlo.
    El diálogo define estas variables (partes-dialogo.tsx); en una página no hacen nada. */
export const clasePie = "[position:var(--pie-posicion,static)] bottom-(--pie-margen) z-2 mx-(--pie-margen) mb-(--pie-margen) bg-(--pie-fondo) px-(--pie-lado) py-(--pie-alto)";

/** Botones del pie: a la derecha en PC, a todo el ancho en celular. */
export const claseBotones = `${clasePie} flex flex-col-reverse gap-2.5 @sm:flex-row @sm:justify-end`;

export function ErrorGeneral({ children }: { children: ReactNode }) {
  if (!children) return null;
  return <p role="alert" className="rounded-control bg-peligro-suave px-4 py-3 text-sm font-medium text-peligro">{children}</p>;
}
