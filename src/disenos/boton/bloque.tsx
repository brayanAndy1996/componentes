import { Girando } from "@/components/ui/iconos";
import type { BotonProps } from "@/components/ui/tipos";
import { cx } from "@/lib/cx";

const VARIANTES = {
  primario: "bg-primario text-sobre-primario",
  secundario: "bg-superficie-2 text-primario-texto",
  terciario: "bg-superficie-2 text-texto",
  contorno: "bg-transparent text-texto [--sombra-bloque:transparent] hover:bg-superficie-2",
  fantasma: "border-transparent! bg-transparent text-texto [--sombra-bloque:transparent] hover:bg-superficie-2",
  suave: "bg-primario-suave text-primario-texto",
  peligro: "bg-peligro-solido text-sobre-peligro",
  "peligro-suave": "bg-peligro-suave text-peligro",
};
const TAMANOS = { sm: "h-9 px-3.5 text-sm gap-1.5", md: "h-11 px-5 text-[0.9375rem] gap-2", lg: "h-13 px-7 text-base gap-2.5" };

/* Bloque: contorno grueso y sombra dura. Al presionar cae sobre su sombra. */
export function Boton({ variante = "primario", tamano = "md", icono, cargando, completo, className, children, disabled, type = "button", ...resto }: BotonProps) {
  return (
    <button
      type={type}
      disabled={disabled || cargando}
      aria-busy={cargando || undefined}
      className={cx(
        "foco mb-[3px] mr-[3px] inline-flex shrink-0 cursor-pointer items-center justify-center whitespace-nowrap rounded-control border-2 border-texto font-texto font-bold",
        "shadow-[3px_3px_0_var(--sombra-bloque,var(--texto))] transition-[translate,box-shadow] duration-100 hover:translate-[1px] hover:shadow-[2px_2px_0_var(--sombra-bloque,var(--texto))] active:translate-[3px] active:shadow-none",
        "disabled:pointer-events-none disabled:opacity-50 motion-reduce:transition-none",
        VARIANTES[variante], TAMANOS[tamano], completo && "w-[calc(100%-3px)]", className,
      )}
      {...resto}
    >
      {cargando ? <Girando /> : icono}
      {children}
    </button>
  );
}
