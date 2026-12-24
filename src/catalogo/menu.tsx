"use client";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { CambiarModo, ElegirEstilo } from "@/catalogo/barra";
import { APOYO, TIPOS } from "@/catalogo/registro";
import { cx } from "@/lib/cx";

const ENTRADAS = [
  ...Object.entries(TIPOS).map(([id, t]) => ({ id, nombre: t.nombre, grupo: t.grupo, cuantos: Object.keys(t.disenos).length })),
  ...APOYO.map((a) => ({ ...a, cuantos: 1 })),
];
export const GRUPOS = ["Acciones", "Campos", "Datos", "Ventas", "Página pública", "Navegación", "Ventanas"].map((grupo) => ({ grupo, entradas: ENTRADAS.filter((e) => e.grupo === grupo) }));

export const ENLACE_ARMAR = "foco inline-flex h-11 items-center justify-center rounded-control bg-primario px-4 text-[0.9375rem] font-semibold whitespace-nowrap text-sobre-primario hover:bg-primario-fuerte";

/* Menú del catálogo: a la izquierda en PC, arriba y deslizable en celular. */
export function Menu() {
  const ruta = usePathname();
  const enlace = (href: string) =>
    cx("foco flex min-h-10 items-center justify-between gap-3 lg:min-h-9 rounded-control px-3 text-[0.9375rem] font-medium whitespace-nowrap", ruta === href ? "bg-superficie-2 text-texto" : "text-texto-suave hover:text-texto");
  return (
    <aside aria-label="Menú del catálogo" className="borde-b flex min-w-0 flex-col gap-4 bg-superficie p-4 lg:sticky lg:top-0 lg:h-dvh lg:gap-7 lg:border-b-0 lg:border-r lg:border-borde lg:p-5">
      <div className="flex items-center justify-between gap-3">
        <Link href="/" className="titulo foco rounded-sm text-xl">Componentes</Link>
        <Link href="/armar" className={cx(ENLACE_ARMAR, "lg:hidden")}>Armar estilo</Link>
      </div>
      <nav aria-label="Catálogo" className="-mx-4 flex gap-1 overflow-x-auto px-4 lg:mx-0 lg:flex-1 lg:flex-col lg:gap-4 lg:overflow-y-auto lg:px-0 lg:pb-8 lg:[mask-image:linear-gradient(to_bottom,black_calc(100%-3rem),transparent)]">
        <div className="flex gap-1 lg:flex-col lg:gap-0.5">
          <Link href="/" aria-current={ruta === "/" ? "page" : undefined} className={enlace("/")}>Ver todos</Link>
          <Link href="/iconos" aria-current={ruta === "/iconos" ? "page" : undefined} className={enlace("/iconos")}>Íconos</Link>
        </div>
        {GRUPOS.map(({ grupo, entradas }) => (
          <div key={grupo} className="flex gap-1 lg:flex-col lg:gap-0.5">
            <p className="hidden px-3 pb-1 text-sm text-texto-suave lg:block">{grupo}</p>
            {entradas.map((e) => (
              <Link key={e.id} href={`/componentes/${e.id}`} aria-current={ruta === `/componentes/${e.id}` ? "page" : undefined} className={enlace(`/componentes/${e.id}`)}>
                {e.nombre}
                <span className="text-sm font-normal text-texto-suave" aria-label={e.cuantos === 1 ? "1 diseño" : `${e.cuantos} diseños`}>{e.cuantos}</span>
              </Link>
            ))}
          </div>
        ))}
      </nav>
      <div className="flex items-end gap-2">
        <ElegirEstilo etiquetaOculta={false} className="flex-1" />
        <CambiarModo />
      </div>
      <Link href="/armar" className={cx(ENLACE_ARMAR, "max-lg:hidden")}>Armar estilo de página</Link>
    </aside>
  );
}
