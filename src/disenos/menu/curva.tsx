"use client";
import { Armazon, claseLado, claseNav, EnlacesVerticales, Marca, usePlegado } from "@/components/ui/partes-menu";
import type { MenuProps } from "@/components/ui/tipos";
import { cx } from "@/lib/cx";

const CLASES = {
  enlace: "text-texto hover:bg-[color-mix(in_oklab,var(--superficie)_50%,transparent)]! aria-[current=page]:bg-[color-mix(in_oklab,var(--superficie)_70%,transparent)]! aria-[current=page]:text-primario-texto",
  aparte: "pt-6",
};
const Punta = ({ abajo }: { abajo?: boolean }) => (
  <svg viewBox="0 0 100 100" preserveAspectRatio="none" aria-hidden="true" className={cx("block h-22 w-full shrink-0 text-(--riel)", abajo && "-scale-y-100")}><path d="M100 0C100 55 0 40 0 100H100Z" fill="currentColor" /></svg>
);

/* Curva: el menú sale del costado de la página con una forma suave, a media altura. Empieza solo con íconos. */
export function Menu(menu: MenuProps) {
  const plegar = usePlegado("menu-angosto", true);
  const [plegado, setPlegado] = plegar;
  return (
    <Armazon
      menu={menu}
      plegar={plegar}
      cuenta="foto"
      fondo="@3xl:bg-[linear-gradient(160deg,color-mix(in_oklab,var(--primario)_9%,var(--superficie)),color-mix(in_oklab,var(--primario)_16%,var(--superficie)))]"
      columna="@3xl:my-4 @3xl:mr-4 @3xl:rounded-[2rem] @3xl:bg-fondo @3xl:shadow-flotante"
      barra="@3xl:rounded-t-[2rem] @3xl:bg-fondo"
      campana="rounded-full! bg-superficie shadow-tarjeta"
      lado={
        <aside className={cx(claseLado, "justify-center py-2 pl-3 [--riel:color-mix(in_oklab,var(--primario)_24%,var(--superficie))]", plegado ? "w-23" : "w-60")}>
          <Punta />
          <div className="-my-px flex min-h-0 flex-col gap-4 bg-(--riel) px-3">
            <p className={cx("flex", plegado ? "justify-center" : "px-1")}><Marca {...menu} lema={undefined} plegado={plegado} /></p>
            <nav aria-label="Principal" className={cx(claseNav, "-m-1 flex-initial! p-1")}><EnlacesVerticales clases={CLASES} items={menu.items} activo={menu.activo} plegado={plegado} alDesplegar={() => setPlegado(false)} /></nav>
          </div>
          <Punta abajo />
        </aside>
      }
    />
  );
}
