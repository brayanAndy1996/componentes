"use client";
import { BotonPlegar, BuscarEnTodo, Cuenta, Destacado, EnlacesVerticales, Marca, Notificaciones, PanelLateral, usePlegado, Usuario } from "@/components/ui/partes-menu";
import type { MenuProps } from "@/components/ui/tipos";
import { cx } from "@/lib/cx";

/*
 * Completo: las secciones a la izquierda, con la elegida llena de color, y una
 * barra arriba con buscador, avisos y usuario. Con un clic se oculta y quedan
 * solo los íconos. En celular se guarda en un cajón.
 */
export function Menu({ marca, lema, logo, items, activo, usuario, cargo, alSalir, busqueda, notificaciones, destacado, children }: MenuProps) {
  const [plegado, setPlegado] = usePlegado();
  return (
    <div className="@container bg-fondo font-texto text-texto">
      <div className="flex min-h-[var(--alto-menu,100dvh)] [--menu-superior:4rem] @3xl:[--menu-superior:4.75rem]">
        <aside className={cx("borde-r sticky top-0 hidden h-[var(--alto-menu,100dvh)] shrink-0 flex-col gap-6 overflow-hidden bg-superficie py-5 whitespace-nowrap transition-[width] duration-200 [container:lado/size] motion-reduce:transition-none @3xl:flex", plegado ? "w-20 px-3" : "w-64 px-4")}>
          <p className={cx("flex", plegado ? "justify-center" : "px-1")}><Marca marca={marca} lema={lema} logo={logo} plegado={plegado} /></p>
          <nav aria-label="Principal" className="-m-1 min-h-0 flex-1 overflow-x-hidden overflow-y-auto p-1"><EnlacesVerticales lleno items={items} activo={activo} plegado={plegado} alDesplegar={() => setPlegado(false)} /></nav>
          {destacado && !plegado && <Destacado {...destacado} />}
        </aside>

        <div className="flex min-w-0 flex-1 flex-col">
          <header className="borde-b sticky top-0 z-10 flex h-16 items-center gap-2 bg-superficie px-4 @3xl:h-19 @3xl:gap-3 @3xl:border-b-0 @3xl:bg-fondo @3xl:px-6">
            <PanelLateral titulo={<Marca marca={marca} lema={lema} logo={logo} />} className="@3xl:hidden">
              {(cerrar) => (
                <>
                  {busqueda && <BuscarEnTodo {...busqueda} alIr={cerrar} />}
                  <nav aria-label="Principal" className="flex-1"><EnlacesVerticales lleno items={items} activo={activo} alIr={cerrar} /></nav>
                  {destacado && <Destacado {...destacado} alIr={cerrar} />}
                  <Usuario nombre={usuario} alSalir={alSalir} conNombre />
                </>
              )}
            </PanelLateral>
            <p className="titulo min-w-0 flex-1 truncate text-xl @3xl:hidden">{marca}</p>
            <BotonPlegar plegado={plegado} alCambiar={setPlegado} className="-ml-2 hidden! @3xl:grid!" />
            {/* El buscador va redondo y blanco, sin importar los bordes del estilo. */}
            <div className="hidden flex-1 justify-end px-2 [--campo:var(--superficie)] [--radio:var(--radio-pastilla)] @3xl:flex">{busqueda && <BuscarEnTodo {...busqueda} className="w-full max-w-md" />}</div>
            {notificaciones && <Notificaciones lista={notificaciones} />}
            <div className="hidden @3xl:block"><Cuenta usuario={usuario} cargo={cargo} alSalir={alSalir} /></div>
          </header>
          <main className="min-w-0 flex-1">{children}</main>
        </div>
      </div>
    </div>
  );
}
