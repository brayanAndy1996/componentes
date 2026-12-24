"use client";
import { Icono } from "@/components/ui/iconos";
import { Armazon, claseLado, claseNav, EnlacesVerticales, Marca, usePlegado } from "@/components/ui/partes-menu";
import { INVERTIDO, SOBRE_PRIMARIO } from "@/components/ui/partes-publicas";
import type { MenuProps } from "@/components/ui/tipos";
import { cx } from "@/lib/cx";

/* La elegida toma el color de la página, y dos esquinas al revés (::before y ::after) la unen con ella. */
const ESQUINA = "aria-[current=page]:before:pointer-events-none aria-[current=page]:after:pointer-events-none aria-[current=page]:before:absolute aria-[current=page]:before:right-0 aria-[current=page]:before:-top-5 aria-[current=page]:before:size-5 aria-[current=page]:before:bg-[radial-gradient(circle_at_0_0,transparent_1.22rem,var(--fondo)_1.25rem)] aria-[current=page]:after:absolute aria-[current=page]:after:right-0 aria-[current=page]:after:-bottom-5 aria-[current=page]:after:size-5 aria-[current=page]:after:bg-[radial-gradient(circle_at_0_100%,transparent_1.22rem,var(--fondo)_1.25rem)]";
const CLASES = {
  enlace: cx("ml-3 min-h-12! w-[calc(100%-0.75rem)]! rounded-l-full! rounded-r-none! pr-3 text-texto focus-visible:-outline-offset-2! aria-[current=page]:bg-fondo! aria-[current=page]:text-(--marca)", ESQUINA),
  hija: "text-texto aria-[current=page]:bg-fondo! aria-[current=page]:text-(--marca)",
  aparte: "mt-auto pt-6",
};

/* Muesca: una franja del color de la marca, y la opción elegida se abre hacia la página. Empieza solo con íconos. */
export function Menu(menu: MenuProps) {
  const plegar = usePlegado("menu-angosto", true);
  const [plegado, setPlegado] = plegar;
  return (
    <Armazon
      menu={menu}
      plegar={plegar}
      buscador="inicio"
      cuenta="sin-salir"
      lado={
        <aside className={cx(claseLado, "top-3! my-3 ml-3 h-[calc(var(--alto-menu,100dvh)-1.5rem)]! overflow-hidden rounded-[1.75rem] [--marca:var(--primario-texto)]", SOBRE_PRIMARIO, plegado ? "w-20" : "w-60")}>
          <div className={cx("flex min-h-0 flex-1 flex-col gap-3 py-5 [--texto-suave:var(--sp)]", INVERTIDO)}>
            <p className={cx("flex", plegado ? "justify-center" : "px-4")}><Marca {...menu} plegado={plegado} /></p>
            <nav aria-label="Principal" className={cx(claseNav, "py-5")}><EnlacesVerticales clases={CLASES} items={menu.items} activo={menu.activo} plegado={plegado} alDesplegar={() => setPlegado(false)} /></nav>
            {menu.alSalir && (
              <button type="button" title={plegado ? "Cerrar sesión" : undefined} onClick={menu.alSalir} className={cx("foco mx-3 flex min-h-11 shrink-0 cursor-pointer items-center gap-3 rounded-full px-3 text-[0.9375rem] font-medium text-texto hover:bg-superficie-2", plegado && "justify-center")}>
                <Icono de="salir" className="size-5.5" />
                <span className={cx(plegado && "sr-only")}>Cerrar sesión</span>
              </button>
            )}
          </div>
        </aside>
      }
    />
  );
}
