"use client";
import { type ReactNode, useEffect, useState } from "react";
import { Enlace } from "@/components/ui/base-boton";
import { Icono } from "@/components/ui/iconos";
import { BotonAccion } from "@/components/ui/partes-publicas";
import type { Accion } from "@/components/ui/tipos";

type Props = {
  marca: string;
  /** Las secciones de la página: { texto: "Precios", href: "#precios" } */
  enlaces: { texto: string; href: string }[];
  principal: Accion;
  /** Dónde entra el equipo del negocio. Va discreto, al pie. */
  ingreso?: string;
  pie?: ReactNode;
  children: ReactNode;
};

/* La cabecera y el pie de la página pública. En tu proyecto va en el layout.tsx. */
export function MarcoPublico({ marca, enlaces, principal, ingreso, pie, children }: Props) {
  const [abierto, setAbierto] = useState(false);
  useEffect(() => {
    if (!abierto) return;
    const cerrar = (e: KeyboardEvent) => e.key === "Escape" && setAbierto(false);
    addEventListener("keydown", cerrar);
    return () => removeEventListener("keydown", cerrar);
  }, [abierto]);
  const enlace = "foco flex min-h-11 items-center rounded-control px-3 font-medium whitespace-nowrap hover:bg-superficie-2";

  return (
    <div className="@container bg-fondo font-texto text-texto [--menu-superior:4rem]">
      <header className="borde-b sticky top-0 z-20 bg-superficie">
        <div className="mx-auto flex h-16 max-w-6xl items-center gap-2 px-4 @lg:px-6">
          <p className="min-w-0 truncate"><Enlace href="#inicio" className="titulo foco rounded-sm text-xl @lg:text-2xl">{marca}</Enlace></p>
          <nav aria-label="Principal" className="ml-auto hidden @3xl:block">
            <ul className="flex gap-1">{enlaces.map((e) => <li key={e.href}><Enlace href={e.href} className={enlace}>{e.texto}</Enlace></li>)}</ul>
          </nav>
          <div className="ml-auto flex shrink-0 items-center gap-1 @3xl:ml-3">
            <BotonAccion accion={principal} />
            <button type="button" aria-expanded={abierto} aria-controls="menu-publico" aria-label={abierto ? "Cerrar menú" : "Abrir menú"} onClick={() => setAbierto(!abierto)} className="foco -mr-2 grid size-11 cursor-pointer place-items-center rounded-control hover:bg-superficie-2 @3xl:hidden">
              <Icono de={abierto ? "cerrar" : "menu"} className="size-6" />
            </button>
          </div>
        </div>
        <nav id="menu-publico" hidden={!abierto} aria-label="Secciones" className="borde-t absolute inset-x-0 top-full bg-superficie p-3 shadow-flotante @3xl:hidden">
          <ul>{enlaces.map((e) => <li key={e.href}><Enlace href={e.href} onClick={() => setAbierto(false)} className={`${enlace} text-lg`}>{e.texto}</Enlace></li>)}</ul>
        </nav>
      </header>
      <main>{children}</main>
      <footer className="borde-t bg-superficie">
        <div className="mx-auto flex max-w-6xl flex-wrap items-end justify-between gap-x-10 gap-y-6 px-4 py-10 @lg:px-6">
          <div>
            <p className="titulo text-2xl">{marca}</p>
            {pie && <div className="mt-2 text-texto-suave">{pie}</div>}
          </div>
          {ingreso && <Enlace href={ingreso} className="foco rounded-sm text-sm text-texto-suave underline-offset-4 hover:text-texto hover:underline">Acceso del equipo</Enlace>}
        </div>
      </footer>
    </div>
  );
}
