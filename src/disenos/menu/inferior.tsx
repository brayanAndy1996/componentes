"use client";
import Link from "next/link";
import { iniciales } from "@/components/ui/avatar";
import { Avisos, Usuario } from "@/components/ui/partes-menu";
import type { MenuProps } from "@/components/ui/tipos";

/*
 * Inferior: como una app. En celular, los íconos quedan abajo, al alcance del
 * pulgar; en PC pasan a una franja angosta a la izquierda. Hasta 5 secciones.
 */
export function Menu({ marca, items, activo, usuario, alSalir, children }: MenuProps) {
  return (
    <div className="@container bg-fondo font-texto text-texto">
      {/* --menu-inferior: espacio que ocupa, para lo que flota al pie de la página */}
      <div className="flex min-h-[var(--alto-menu,100dvh)] flex-col [--menu-inferior:4.25rem] @3xl:flex-row @3xl:[--menu-inferior:0px]">
        <header className="flex h-14 items-center justify-between gap-3 px-4 @3xl:hidden">
          <p className="titulo truncate text-xl">{marca}</p>
          <Usuario nombre={usuario} alSalir={alSalir} />
        </header>
        <nav aria-label="Principal" className="borde-t sticky bottom-0 z-10 order-last bg-superficie pb-[env(safe-area-inset-bottom)] @3xl:borde-r @3xl:top-0 @3xl:order-first @3xl:flex @3xl:h-[var(--alto-menu,100dvh)] @3xl:w-24 @3xl:shrink-0 @3xl:flex-col @3xl:items-center @3xl:gap-6 @3xl:overflow-y-auto @3xl:border-t-0 @3xl:py-5">
          <p aria-label={marca} role="img" className="titulo hidden size-12 shrink-0 place-items-center rounded-control bg-primario text-xl text-sobre-primario @3xl:grid">{iniciales(marca)}</p>
          <ul className="grid auto-cols-fr grid-flow-col @3xl:flex @3xl:w-full @3xl:flex-1 @3xl:flex-col @3xl:gap-1 @3xl:px-2">
            {items.map((i) => (
              <li key={i.id} className="min-w-0">
                <Link href={i.href} aria-current={i.id === activo ? "page" : undefined} className="group foco flex h-17 flex-col @3xl:h-16 items-center justify-center gap-1 rounded-control text-xs font-medium text-texto-suave hover:text-texto aria-[current=page]:font-bold aria-[current=page]:text-primario-texto">
                  <span className="relative grid h-8 w-14 place-items-center rounded-pastilla transition-colors group-hover:bg-superficie-2 group-aria-[current=page]:bg-primario-suave">
                    {i.icono}
                    <Avisos cuantos={i.avisos} className="absolute -top-1 right-0.5" />
                  </span>
                  <span className="max-w-full truncate px-0.5">{i.texto}</span>
                </Link>
              </li>
            ))}
          </ul>
          <div className="hidden *:flex-col @3xl:block"><Usuario nombre={usuario} alSalir={alSalir} /></div>
        </nav>
        <main className="min-w-0 flex-1">{children}</main>
      </div>
    </div>
  );
}
