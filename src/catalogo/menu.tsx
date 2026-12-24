"use client";
import Link from "next/link";
import { usePathname } from "next/navigation";
import type { ReactNode } from "react";
import { CambiarModo, ElegirEstilo } from "@/catalogo/barra";
import { APOYO, TIPOS } from "@/catalogo/registro";
import { Icono, type IconoId } from "@/components/ui/iconos";
import { BotonPlegar, Destacado, EnlacesVerticales, LLENO, Marca, PanelLateral, usePlegado } from "@/components/ui/partes-menu";
import type { ItemMenu } from "@/components/ui/tipos";
import { cx } from "@/lib/cx";

const ENTRADAS = [
  ...Object.entries(TIPOS).map(([id, t]) => ({ id, nombre: t.nombre, grupo: t.grupo, cuantos: Object.keys(t.disenos).length })),
  ...APOYO.map((a) => ({ ...a, cuantos: 1 })),
];
const ICONOS_GRUPO = { Acciones: "cursor", Campos: "campo", Datos: "tablero", Ventas: "carrito", "Página pública": "web", Navegación: "brujula", Ventanas: "ventanas" } satisfies Record<string, IconoId>;
export const GRUPOS = Object.keys(ICONOS_GRUPO).map((grupo) => ({ grupo, entradas: ENTRADAS.filter((e) => e.grupo === grupo) }));

const ITEMS: ItemMenu[] = [
  { id: "/", texto: "Ver todos", href: "/", icono: <Icono de="inicio" /> },
  { id: "/iconos", texto: "Íconos", href: "/iconos", icono: <Icono de="estrella" /> },
  ...GRUPOS.map(({ grupo, entradas }) => ({
    id: grupo,
    texto: grupo,
    href: `/componentes/${entradas[0].id}`,
    icono: <Icono de={ICONOS_GRUPO[grupo as keyof typeof ICONOS_GRUPO]} />,
    hijos: entradas.map((e) => ({
      id: `/componentes/${e.id}`,
      texto: e.nombre,
      href: `/componentes/${e.id}`,
      extra: <span className="text-sm font-normal tabular-nums"><span className="sr-only">, </span>{e.cuantos}<span className="sr-only">{e.cuantos === 1 ? " diseño" : " diseños"}</span></span>,
    })),
  })),
];

const MARCA = <Marca marca="Mi Catálogo" lema="Componentes y estilos" logo={<Icono de="paleta" />} />;
const ARMAR = { titulo: "Arma tu estilo", texto: "Elige colores, letra y diseños, y míralos en pantallas completas.", accion: { texto: "Armar estilo de página", href: "/armar" } };

/* El menú del catálogo y la página a su lado. Se oculta con un clic, y en
   celular se guarda en un cajón. */
export function ConMenu({ children }: { children: ReactNode }) {
  const ruta = usePathname();
  const [plegado, setPlegado] = usePlegado("catalogo");
  return (
    <div className="flex min-h-dvh flex-col lg:flex-row">
      <header className="borde-b sticky top-0 z-20 flex h-18 items-center gap-2 bg-superficie px-4 lg:hidden">
        <PanelLateral titulo={MARCA}>
          {(cerrar) => (
            <>
              <nav aria-label="Catálogo" className="flex-1"><EnlacesVerticales clases={LLENO} items={ITEMS} activo={ruta} alIr={cerrar} /></nav>
              <ElegirEstilo etiquetaOculta={false} />
              <Destacado {...ARMAR} alIr={cerrar} />
            </>
          )}
        </PanelLateral>
        <Link href="/" className="foco min-w-0 flex-1 rounded-control">{MARCA}</Link>
        <CambiarModo />
      </header>

      <aside aria-label="Menú del catálogo" className={cx("borde-r sticky top-0 hidden h-dvh shrink-0 flex-col gap-5 overflow-hidden bg-superficie py-5 whitespace-nowrap transition-[width] duration-200 motion-reduce:transition-none lg:flex", plegado ? "w-20 px-3" : "w-72 px-4")}>
        <div className={cx("flex items-center gap-2", plegado ? "flex-col" : "justify-between")}>
          <Link href="/" className="foco min-w-0 rounded-control p-1">
            <Marca marca="Mi Catálogo" lema="Componentes y estilos" logo={<Icono de="paleta" />} plegado={plegado} />
          </Link>
          <BotonPlegar plegado={plegado} alCambiar={setPlegado} />
        </div>
        <nav aria-label="Catálogo" className="-m-1 min-h-0 flex-1 overflow-x-hidden overflow-y-auto p-1"><EnlacesVerticales clases={LLENO} items={ITEMS} activo={ruta} plegado={plegado} alDesplegar={() => setPlegado(false)} /></nav>
        <div className={cx("flex items-end gap-2", plegado && "justify-center")}>
          {!plegado && <ElegirEstilo etiquetaOculta={false} className="flex-1" />}
          <CambiarModo />
        </div>
        {plegado
          ? <Link href="/armar" aria-label="Armar estilo de página" title="Armar estilo de página" className="foco mx-auto grid size-11 shrink-0 place-items-center rounded-control bg-primario text-sobre-primario hover:bg-primario-fuerte"><Icono de="paleta" className="size-5.5" /></Link>
          : <Destacado {...ARMAR} />}
      </aside>

      <main className="min-w-0 flex-1 px-4 py-8 sm:px-8 lg:py-10">{children}</main>
    </div>
  );
}
