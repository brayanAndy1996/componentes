"use client";
import { Avatar, iniciales } from "@/components/ui/avatar";
import { Boton } from "@/components/ui/boton";
import { Icono } from "@/components/ui/iconos";
import { Armazon, claseLado, claseNav, type ClasesEnlaces, EnlacesVerticales, usePlegado } from "@/components/ui/partes-menu";
import type { MenuProps } from "@/components/ui/tipos";
import { cx } from "@/lib/cx";

/* Todo es del mismo material: la luz viene de arriba a la izquierda y la sombra cae al otro lado. */
const MATERIAL = "@3xl:[--pieza:color-mix(in_oklab,var(--primario)_6%,var(--superficie))] @3xl:[--luz:light-dark(var(--superficie),color-mix(in_oklab,var(--texto)_9%,var(--superficie)))] @3xl:[--sombra:light-dark(color-mix(in_oklab,var(--primario)_22%,transparent),rgb(0_0_0/0.55))]";
const ALZADO = "shadow-[-3px_-3px_8px_var(--luz),4px_5px_12px_var(--sombra)]";
const HUNDIDO = "shadow-[inset_2px_2px_5px_var(--sombra),inset_-2px_-2px_5px_var(--luz)]";
const ELEGIDA = "aria-[current=page]:border-(--luz) aria-[current=page]:bg-(--luz)! aria-[current=page]:text-texto aria-[current=page]:shadow-[-2px_-2px_6px_var(--luz),2px_3px_8px_var(--sombra)]";
const CLASES: ClasesEnlaces = {
  enlace: cx("border border-transparent font-semibold! text-texto hover:bg-transparent! hover:text-primario-texto [&>span:first-child]:text-primario-texto [&>span:first-child_svg[fill=none]]:fill-[color-mix(in_oklab,var(--primario)_16%,transparent)]", ELEGIDA),
  hija: cx("border border-transparent text-texto-suave hover:bg-transparent! hover:text-texto pl-11.5!", ELEGIDA),
  hijas: "-mx-1 px-1",
  aparte: "mt-2",
  abiertas: true,
  flecha: true,
};

/* Relieve: superficies suaves que se levantan del fondo. El menú va por delante de la página, y al pie está la persona. */
export function Menu(menu: MenuProps) {
  const plegar = usePlegado();
  const [plegado, setPlegado] = plegar;
  const { marca, logo, items, activo, usuario, cargo, alSalir, destacado } = menu;
  return (
    <Armazon
      menu={menu}
      plegar={plegar}
      cuenta="no"
      fondo={cx(MATERIAL, "@3xl:bg-[linear-gradient(150deg,color-mix(in_oklab,var(--primario)_13%,var(--fondo)),color-mix(in_oklab,var(--primario)_21%,var(--fondo)))]")}
      columna="@3xl:mt-9 @3xl:mr-4 @3xl:-ml-6 @3xl:rounded-tr-[1.75rem] @3xl:bg-(--pieza) @3xl:pl-6"
      barra={cx("@3xl:rounded-tr-[1.75rem] @3xl:bg-(--pieza)", "@3xl:[&_input]:[--texto-suave:var(--texto)] @3xl:[&>div]:[--borde:transparent] @3xl:[&>div]:[--campo:color-mix(in_oklab,var(--primario)_4%,var(--pieza))] @3xl:[&_div:has(>input)]:shadow-[inset_2px_2px_5px_var(--sombra),inset_-2px_-2px_5px_var(--luz)]")}
      campana={cx("rounded-full! bg-(--pieza)", ALZADO)}
      lado={
        <aside className={cx(claseLado, "top-4! z-20 my-4 ml-4 h-[calc(var(--alto-menu,100dvh)-2rem)]! gap-5 rounded-[1.75rem] bg-(--pieza) py-6 shadow-[-4px_-4px_14px_color-mix(in_oklab,var(--luz)_70%,transparent),10px_10px_28px_var(--sombra)]", plegado ? "w-20 px-3" : "w-64 px-5")}>
          <p className={cx("flex min-w-0 items-center gap-3 font-semibold", plegado ? "justify-center" : "px-3")}>
            <span aria-hidden="true" className="grid size-7 shrink-0 place-items-center text-primario-texto [&_svg]:size-6.5">{logo ?? iniciales(marca)}</span>
            <span className={plegado ? "sr-only" : "min-w-0 truncate text-lg"}>{marca}</span>
          </p>
          <nav aria-label="Principal" className={cx(claseNav, "-m-2 p-2 [--acento:color-mix(in_oklab,var(--primario)_16%,var(--superficie))] [--sobre-acento:var(--primario-texto)]")}>
            <EnlacesVerticales clases={CLASES} items={items} activo={activo} plegado={plegado} alDesplegar={() => setPlegado(false)} />
          </nav>
          {alSalir && (
            <button type="button" title={plegado ? "Cerrar sesión" : undefined} onClick={alSalir} className={cx("foco flex min-h-11 shrink-0 cursor-pointer items-center gap-3 rounded-control text-[0.9375rem] font-semibold hover:text-primario-texto", plegado ? "justify-center" : "px-3")}>
              <Icono de="salir" className="size-5.5 text-primario-texto" />
              <span className={plegado ? "sr-only" : undefined}>Cerrar sesión</span>
            </button>
          )}
          <div className="flex shrink-0 flex-col items-center text-center leading-tight">
            <span className={cx("rounded-full p-1.5", HUNDIDO, !plegado && "mb-3 hidden [@container_lado_(min-height:40rem)]:block")}><Avatar nombre={usuario} className={cx("bg-primario text-sobre-primario", plegado ? "size-9 text-sm" : "size-16 text-xl")} /></span>
            <p className={plegado ? "sr-only" : undefined}>
              <span className="block font-semibold">{usuario}</span>
              {cargo && <span className="mt-0.5 block text-sm text-texto-suave">{cargo}</span>}
            </p>
            {destacado && !plegado && (
              <div className="mt-3 hidden w-full flex-col items-center gap-2.5 [@container_lado_(min-height:48rem)]:flex">
                <p className="text-sm font-semibold text-primario-texto">{destacado.titulo}</p>
                <Boton tamano="sm" completo href={destacado.accion.href} onClick={destacado.accion.onClick}>{destacado.accion.texto}</Boton>
              </div>
            )}
          </div>
        </aside>
      }
    />
  );
}
