"use client";
import { Boton } from "@/components/ui/boton";
import { Armazon, claseLado, claseNav, EnlacesVerticales, Marca, usePlegado } from "@/components/ui/partes-menu";
import type { MenuProps } from "@/components/ui/tipos";
import { cx } from "@/lib/cx";

const CLASES = {
  enlace: "text-texto aria-[current=page]:bg-primario-suave aria-[current=page]:shadow-[3px_5px_10px_-4px_color-mix(in_oklab,var(--texto)_28%,transparent)]",
  aparte: "mt-auto pt-6",
};

/* Sobrio: el menú y la barra son una sola pieza blanca que enmarca la página. Al pie, un botón principal. */
export function Menu(menu: MenuProps) {
  const plegar = usePlegado();
  const [plegado, setPlegado] = plegar;
  const accion = menu.destacado?.accion;
  return (
    <Armazon
      menu={menu}
      plegar={plegar}
      buscador="inicio"
      cuenta="foto"
      fondo="@3xl:bg-superficie"
      barra="@3xl:bg-superficie @3xl:[&_input]:[--texto-suave:var(--texto)] @3xl:[&>div]:[--campo:var(--superficie-2)]"
      pagina="@3xl:rounded-tl-[1.75rem] @3xl:bg-[color-mix(in_oklab,var(--primario)_6%,var(--fondo))] @3xl:shadow-[inset_3px_3px_8px_-4px_color-mix(in_oklab,var(--texto)_22%,transparent)]"
      campana="rounded-full! bg-superficie shadow-tarjeta"
      lado={
        <aside className={cx(claseLado, "gap-7 overflow-hidden bg-superficie py-5", plegado ? "w-20 px-3" : "w-60 px-4")}>
          <p className={cx("flex", plegado ? "justify-center" : "px-1")}><Marca {...menu} lema={undefined} plegado={plegado} /></p>
          <nav aria-label="Principal" className={cx(claseNav, "-mx-2 -my-1 px-2 py-1")}><EnlacesVerticales clases={CLASES} items={menu.items} activo={menu.activo} plegado={plegado} alDesplegar={() => setPlegado(false)} /></nav>
          {accion && !plegado && <Boton completo href={accion.href} onClick={accion.onClick}>{accion.texto}</Boton>}
        </aside>
      }
    />
  );
}
