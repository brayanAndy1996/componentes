"use client";
import { Armazon, claseLado, claseNav, Destacado, EnlacesVerticales, LLENO, Marca, usePlegado } from "@/components/ui/partes-menu";
import type { MenuProps } from "@/components/ui/tipos";
import { cx } from "@/lib/cx";

/* Completo: la opción elegida va llena de color, y al pie hay una tarjeta con algo que quieras destacar. */
export function Menu(menu: MenuProps) {
  const plegar = usePlegado();
  const [plegado, setPlegado] = plegar;
  return (
    <Armazon
      menu={menu}
      plegar={plegar}
      lado={
        <aside className={cx(claseLado, "borde-r gap-6 overflow-hidden bg-superficie py-5", plegado ? "w-20 px-3" : "w-64 px-4")}>
          <p className={cx("flex", plegado ? "justify-center" : "px-1")}><Marca {...menu} plegado={plegado} /></p>
          <nav aria-label="Principal" className={cx(claseNav, "-m-1 p-1")}><EnlacesVerticales clases={LLENO} items={menu.items} activo={menu.activo} plegado={plegado} alDesplegar={() => setPlegado(false)} /></nav>
          {menu.destacado && !plegado && <Destacado {...menu.destacado} />}
        </aside>
      }
    />
  );
}
