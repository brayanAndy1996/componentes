"use client";
import { Armazon, claseLado, claseNav, EnlacesVerticales, Marca, usePlegado, Usuario } from "@/components/ui/partes-menu";
import type { MenuProps } from "@/components/ui/tipos";
import { cx } from "@/lib/cx";

const CLASES = { enlace: "text-texto hover:bg-[color-mix(in_oklab,var(--superficie)_45%,transparent)]! aria-[current=page]:bg-[color-mix(in_oklab,var(--superficie)_85%,transparent)]! aria-[current=page]:shadow-control aria-[current=page]:[&_svg]:text-primario-texto" };

/* Degradado: el color de la marca baja desde arriba y se aclara. La página va encima, como una hoja. */
export function Menu(menu: MenuProps) {
  const plegar = usePlegado();
  const [plegado, setPlegado] = plegar;
  return (
    <Armazon
      menu={menu}
      plegar={plegar}
      cuenta="no"
      fondo="@3xl:bg-[linear-gradient(165deg,color-mix(in_oklab,var(--primario)_34%,var(--superficie)),color-mix(in_oklab,var(--primario)_15%,var(--superficie))_24rem,color-mix(in_oklab,var(--acento)_7%,var(--superficie))_60rem)]"
      columna="@3xl:my-2.5 @3xl:mr-2.5 @3xl:rounded-[1.5rem] @3xl:bg-fondo @3xl:shadow-tarjeta"
      barra="@3xl:rounded-t-[1.5rem] @3xl:bg-fondo"
      lado={
        <aside className={cx(claseLado, "gap-6 overflow-hidden py-6 [--acento:var(--primario)] [--sobre-acento:var(--sobre-primario)]", plegado ? "w-20 px-3" : "w-64 px-4")}>
          <p className={cx("flex", plegado ? "justify-center" : "px-1")}><Marca {...menu} lema={undefined} plegado={plegado} /></p>
          <nav aria-label="Principal" className={cx(claseNav, "-m-1 p-1")}>
            {!plegado && menu.lema && <p className="mb-2 px-3 text-sm font-bold">{menu.lema}</p>}
            <EnlacesVerticales clases={CLASES} items={menu.items} activo={menu.activo} plegado={plegado} alDesplegar={() => setPlegado(false)} />
          </nav>
          <div className={cx("shrink-0 rounded-[min(var(--radio-tarjeta),18px)] bg-[color-mix(in_oklab,var(--superficie)_75%,transparent)] p-2 [--texto-suave:var(--texto)]", plegado && "flex justify-center *:flex-col")}>
            <Usuario nombre={menu.usuario} cargo={menu.cargo} alSalir={menu.alSalir} conNombre={!plegado} />
          </div>
        </aside>
      }
    />
  );
}
