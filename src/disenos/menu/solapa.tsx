"use client";
import { Armazon, claseLado, claseNav, EnlacesVerticales, Marca, usePlegado } from "@/components/ui/partes-menu";
import type { MenuProps } from "@/components/ui/tipos";
import { cx } from "@/lib/cx";

/* La elegida llega hasta el borde de la pantalla y se levanta del fondo. En las demás, una marca azul aparece al pasar. */
const ENLACE = "text-texto hover:bg-transparent! before:absolute before:inset-y-2.5 before:w-1 before:rounded-r-full hover:before:bg-primario-texto aria-[current=page]:ml-0! aria-[current=page]:rounded-l-none! aria-[current=page]:bg-[light-dark(var(--superficie),color-mix(in_oklab,var(--superficie)_84%,var(--texto)))]! aria-[current=page]:text-primario-texto aria-[current=page]:shadow-tarjeta aria-[current=page]:before:hidden";
const ANCHA = "ml-4 w-[calc(100%-2rem)]! before:-left-4 aria-[current=page]:w-[calc(100%-1rem)]! aria-[current=page]:pl-7!";
const ANGOSTA = "ml-3 w-[calc(100%-1.5rem)]! before:-left-3 aria-[current=page]:w-[calc(100%-0.75rem)]! aria-[current=page]:pl-3!";

/* Solapa: fondo gris suave, y la opción elegida sale del borde como una solapa blanca. */
export function Menu(menu: MenuProps) {
  const plegar = usePlegado();
  const [plegado, setPlegado] = plegar;
  return (
    <Armazon
      menu={menu}
      plegar={plegar}
      buscador="inicio"
      campana="rounded-full! bg-superficie shadow-tarjeta"
      lado={
        <aside className={cx(claseLado, "gap-7 border-r border-[color-mix(in_oklab,var(--borde)_40%,transparent)] bg-[linear-gradient(to_right,var(--superficie-2),color-mix(in_oklab,var(--superficie-2)_35%,var(--fondo)))] py-6", plegado ? "w-20" : "w-64")}>
          <p className={cx("flex", plegado ? "justify-center" : "px-5")}><Marca {...menu} plegado={plegado} /></p>
          <nav aria-label="Principal" className={cx(claseNav, "py-3")}>
            <EnlacesVerticales clases={{ enlace: cx(ENLACE, plegado ? ANGOSTA : ANCHA), hija: "text-texto aria-[current=page]:text-primario-texto", aparte: "mt-3 pt-3" }} items={menu.items} activo={menu.activo} plegado={plegado} alDesplegar={() => setPlegado(false)} />
          </nav>
        </aside>
      }
    />
  );
}
