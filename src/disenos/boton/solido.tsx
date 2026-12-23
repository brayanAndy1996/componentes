import { Girando } from "@/components/ui/iconos";
import type { BotonProps } from "@/components/ui/tipos";
import { cx } from "@/lib/cx";

const GRIS = "bg-superficie-2 hover:bg-[color-mix(in_oklab,var(--superficie-2)_90%,var(--texto))]";
const VARIANTES = {
  primario: "bg-primario text-sobre-primario hover:bg-primario-fuerte",
  secundario: `${GRIS} text-primario-texto`,
  terciario: `${GRIS} text-texto`,
  contorno: "borde bg-transparent text-texto hover:bg-superficie-2",
  fantasma: "bg-transparent text-texto hover:bg-superficie-2",
  suave: "bg-primario-suave text-primario-texto hover:bg-[color-mix(in_oklab,var(--primario)_18%,var(--superficie))]",
  peligro: "bg-peligro-solido text-sobre-peligro hover:bg-peligro-solido-fuerte",
  "peligro-suave": "bg-peligro-suave text-peligro hover:bg-[color-mix(in_oklab,var(--peligro-solido)_24%,var(--superficie))]",
};
const TAMANOS = { sm: "h-9 px-3.5 text-sm gap-1.5", md: "h-11 px-5 text-[0.9375rem] gap-2", lg: "h-13 px-7 text-base gap-2.5" };

/* Sólido: color plano, sin bordes. Se encoge un poco al presionar. */
export function Boton({ variante = "primario", tamano = "md", icono, cargando, completo, className, children, disabled, type = "button", ...resto }: BotonProps) {
  return (
    <button
      type={type}
      disabled={disabled || cargando}
      aria-busy={cargando || undefined}
      className={cx(
        "foco inline-flex shrink-0 cursor-pointer items-center justify-center whitespace-nowrap rounded-control font-texto font-semibold transition duration-150",
        "active:scale-[0.97] disabled:pointer-events-none disabled:opacity-50 motion-reduce:transition-none motion-reduce:active:scale-100",
        VARIANTES[variante], TAMANOS[tamano], completo && "w-full", className,
      )}
      {...resto}
    >
      {cargando ? <Girando /> : icono}
      {children}
    </button>
  );
}
