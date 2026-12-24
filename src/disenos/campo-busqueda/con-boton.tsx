"use client";
import { claseCaja } from "@/components/ui/campo";
import { CuerpoBusqueda } from "@/components/ui/partes-busqueda";
import type { CampoBusquedaProps } from "@/components/ui/tipos";
import { cx } from "@/lib/cx";

/*
 * Con botón: se escribe y se confirma. Con `alBuscar`, el botón la llama; con
 * `name`, envía el formulario. Si solo filtra con cada letra, no hay botón.
 */
export function CampoBusqueda(props: CampoBusquedaProps) {
  const confirma = !!(props.alBuscar || props.name);
  return (
    <CuerpoBusqueda
      {...props}
      claseCaja={cx(claseCaja, "gap-2.5 pl-3.5", confirma ? "py-1 pr-1" : "pr-3.5")}
      final={(buscar) => confirma && (
        <button
          type={props.alBuscar ? "button" : "submit"}
          onClick={props.alBuscar && buscar}
          disabled={props.disabled || props.cargando}
          className="foco ml-0.5 h-10 shrink-0 cursor-pointer rounded-[max(calc(var(--radio)-4px),0px)] bg-primario px-4 text-sm font-semibold text-sobre-primario transition-colors duration-150 hover:bg-primario-fuerte disabled:cursor-default"
        >
          Buscar
        </button>
      )}
    />
  );
}
