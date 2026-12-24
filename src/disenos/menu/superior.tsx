"use client";
import Link from "next/link";
import { Avisos, Cajon, Usuario } from "@/components/ui/partes-menu";
import type { MenuProps } from "@/components/ui/tipos";

/*
 * Superior: una barra arriba y todo el ancho libre para la página.
 * Con poco ancho, las secciones pasan a un cajón.
 */
export function Menu({ children, ...menu }: MenuProps) {
  const { marca, items, activo, usuario, alSalir } = menu;
  return (
    <div className="@container bg-fondo font-texto text-texto">
      <div className="flex min-h-[var(--alto-menu,100dvh)] flex-col [--menu-superior:4rem]">
        <header className="borde-b sticky top-0 z-10 bg-superficie">
          <div className="mx-auto flex h-16 max-w-6xl items-center gap-2 px-4 @3xl:gap-8 @3xl:px-6">
            <Cajon {...menu} className="@3xl:hidden" />
            <p className="titulo truncate text-xl">{marca}</p>
            <nav aria-label="Principal" className="hidden @3xl:block">
              <ul className="flex gap-1">
                {items.map((i) => (
                  <li key={i.id}>
                    <Link href={i.href} aria-current={i.id === activo ? "page" : undefined} className="foco flex min-h-10 items-center gap-2 rounded-control px-3 text-[0.9375rem] font-medium whitespace-nowrap text-texto-suave hover:text-texto aria-[current=page]:bg-superficie-2 aria-[current=page]:font-semibold aria-[current=page]:text-texto">
                      {i.texto}
                      <Avisos cuantos={i.avisos} />
                    </Link>
                  </li>
                ))}
              </ul>
            </nav>
            <div className="ml-auto hidden @3xl:block"><Usuario nombre={usuario} alSalir={alSalir} /></div>
          </div>
        </header>
        <main className="min-w-0 flex-1">{children}</main>
      </div>
    </div>
  );
}
