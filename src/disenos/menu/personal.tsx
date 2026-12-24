"use client";
import { Avatar } from "@/components/ui/avatar";
import { Boton } from "@/components/ui/boton";
import { Icono } from "@/components/ui/iconos";
import { Armazon, claseDesplegable, claseLado, claseNav, Desplegable, EnlacesVerticales, Marca, usePlegado } from "@/components/ui/partes-menu";
import type { MenuProps } from "@/components/ui/tipos";
import { cx } from "@/lib/cx";

/* La elegida lleva un canto oscuro que asoma por la izquierda. */
const CLASES = { enlace: "text-texto aria-[current=page]:bg-primario aria-[current=page]:text-sobre-primario aria-[current=page]:before:absolute aria-[current=page]:before:inset-y-0 aria-[current=page]:before:-left-1.5 aria-[current=page]:before:-z-1 aria-[current=page]:before:w-6 aria-[current=page]:before:rounded-l-[min(var(--radio),14px)] aria-[current=page]:before:bg-texto" };

/* Personal: la persona va primero, con su foto grande. Menú y página son dos tarjetas sobre un fondo gris. */
export function Menu(menu: MenuProps) {
  const plegar = usePlegado();
  const [plegado, setPlegado] = plegar;
  const { usuario, cargo, alSalir, destacado } = menu;
  const persona = (
    <span className="flex flex-col items-center gap-2.5">
      <Avatar nombre={usuario} className={cx("bg-primario-suave text-primario-texto", plegado ? "size-11 text-sm" : "size-20 text-2xl")} />
      <span className={plegado ? "sr-only" : "text-center leading-tight"}>
        <span className="flex items-center justify-center gap-1 font-semibold">{usuario}{alSalir && <Icono de="abajo" className="size-4 text-texto-suave" />}</span>
        {cargo && <span className="block text-[0.8125rem] font-normal text-texto-suave">{cargo}</span>}
      </span>
    </span>
  );
  return (
    <Armazon
      menu={menu}
      plegar={plegar}
      buscador="inicio"
      cuenta="no"
      fondo="@3xl:gap-3 @3xl:bg-[color-mix(in_oklab,var(--texto)_9%,var(--superficie-2))] @3xl:px-3"
      columna="@3xl:my-3 @3xl:rounded-[1.75rem] @3xl:bg-fondo"
      barra="@3xl:rounded-t-[1.75rem] @3xl:bg-fondo"
      campana="rounded-full! bg-superficie shadow-tarjeta"
      lado={
        <aside className={cx(claseLado, "top-3! my-3 h-[calc(var(--alto-menu,100dvh)-1.5rem)]! gap-5 overflow-hidden rounded-[1.75rem] bg-superficie py-5", plegado ? "w-20 px-3" : "w-60 px-4")}>
          <p className="flex justify-center"><Marca {...menu} lema={undefined} plegado={plegado} /></p>
          <div className="flex justify-center">
            {alSalir ? (
              <Desplegable etiqueta="Tu cuenta" className="p-1" boton={persona}>
                {(cerrar) => <button type="button" onClick={() => { cerrar(); alSalir(); }} className={claseDesplegable}><Icono de="salir" /> Cerrar sesión</button>}
              </Desplegable>
            ) : persona}
          </div>
          <nav aria-label="Principal" className={cx(claseNav, "isolate -mx-2 -my-1 px-2 py-1")}><EnlacesVerticales clases={CLASES} items={menu.items} activo={menu.activo} plegado={plegado} alDesplegar={() => setPlegado(false)} /></nav>
          {destacado && !plegado && (
            <div className="hidden shrink-0 pt-7 whitespace-normal [@container_lado_(min-height:46rem)]:block">
              <div className="relative rounded-[1.25rem] bg-texto px-4 pt-10 pb-5 text-center text-fondo">
                <span aria-hidden="true" className="absolute -top-7 left-1/2 grid size-14 -translate-x-1/2 place-items-center overflow-hidden rounded-full border-4 border-superficie bg-primario text-sobre-primario *:size-full *:object-cover">{destacado.imagen ?? <Icono de="estrella" className="size-6!" />}</span>
                <p className="font-bold">{destacado.titulo}</p>
                <p className="mt-1 mb-3.5 text-sm text-pretty">{destacado.texto}</p>
                <Boton tamano="sm" href={destacado.accion.href} onClick={destacado.accion.onClick}>{destacado.accion.texto}</Boton>
              </div>
            </div>
          )}
        </aside>
      }
    />
  );
}
