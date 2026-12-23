"use client";
import { Cajon, EnlacesVerticales, Usuario } from "@/components/ui/partes-menu";
import type { MenuProps } from "@/components/ui/tipos";

/*
 * Lateral: las secciones siempre a la vista, a la izquierda.
 * Con poco ancho se guarda en un cajón que se abre desde arriba.
 */
export function Menu({ children, ...menu }: MenuProps) {
  const { marca, items, activo, usuario, alSalir } = menu;
  return (
    <div className="@container bg-fondo font-texto text-texto">
      <div className="flex min-h-[var(--alto-menu,100dvh)] flex-col @3xl:flex-row">
        <header className="borde-b sticky top-0 z-10 flex h-16 items-center gap-2 bg-superficie px-4 @3xl:hidden">
          <Cajon {...menu} />
          <p className="titulo truncate text-xl">{marca}</p>
        </header>
        <aside className="borde-r sticky top-0 hidden h-[var(--alto-menu,100dvh)] w-60 shrink-0 flex-col gap-6 overflow-y-auto bg-superficie p-4 @3xl:flex">
          <p className="titulo truncate px-3 pt-2 text-xl">{marca}</p>
          <nav aria-label="Principal" className="flex-1"><EnlacesVerticales items={items} activo={activo} /></nav>
          <Usuario nombre={usuario} alSalir={alSalir} conNombre />
        </aside>
        <main className="min-w-0 flex-1">{children}</main>
      </div>
    </div>
  );
}
