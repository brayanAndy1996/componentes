"use client";
import { BotonPlegar, Cajon, EnlacesVerticales, usePlegado, Usuario } from "@/components/ui/partes-menu";
import type { MenuProps } from "@/components/ui/tipos";
import { cx } from "@/lib/cx";

/*
 * Lateral: las secciones a la izquierda. Con un clic se oculta y quedan solo
 * los íconos. Con poco ancho se guarda en un cajón que se abre desde arriba.
 */
export function Menu({ children, ...menu }: MenuProps) {
  const { marca, items, activo, usuario, alSalir } = menu;
  const [plegado, setPlegado] = usePlegado();
  return (
    <div className="@container bg-fondo font-texto text-texto">
      <div className="flex min-h-[var(--alto-menu,100dvh)] flex-col @3xl:flex-row">
        <header className="borde-b sticky top-0 z-10 flex h-16 items-center gap-2 bg-superficie px-4 @3xl:hidden">
          <Cajon {...menu} />
          <p className="titulo truncate text-xl">{marca}</p>
        </header>
        <aside className={cx("borde-r sticky top-0 hidden h-[var(--alto-menu,100dvh)] shrink-0 flex-col gap-5 overflow-hidden bg-superficie whitespace-nowrap transition-[width] duration-200 motion-reduce:transition-none @3xl:flex", plegado ? "w-20 px-3 py-4" : "w-60 p-4")}>
          <div className={cx("flex items-center gap-2", plegado ? "justify-center" : "justify-between")}>
            <p className={plegado ? "sr-only" : "titulo min-w-0 truncate pl-3 text-xl"}>{marca}</p>
            <BotonPlegar plegado={plegado} alCambiar={setPlegado} />
          </div>
          <nav aria-label="Principal" className="-m-1 min-h-0 flex-1 overflow-x-hidden overflow-y-auto p-1"><EnlacesVerticales items={items} activo={activo} plegado={plegado} alDesplegar={() => setPlegado(false)} /></nav>
          <div className={cx(plegado && "flex justify-center *:flex-col")}><Usuario nombre={usuario} alSalir={alSalir} conNombre={!plegado} /></div>
        </aside>
        <main className="min-w-0 flex-1">{children}</main>
      </div>
    </div>
  );
}
