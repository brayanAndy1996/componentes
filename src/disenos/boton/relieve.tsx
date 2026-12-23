import { Girando } from "@/components/ui/iconos";
import type { BotonProps } from "@/components/ui/tipos";
import { cx } from "@/lib/cx";

const CANTO_GRIS = "[--canto:color-mix(in_oklab,var(--superficie-2)_74%,var(--texto))]";
const VARIANTES = {
  primario: "bg-primario text-sobre-primario [--canto:color-mix(in_oklab,var(--primario)_62%,black)]",
  secundario: `bg-superficie-2 text-primario-texto ${CANTO_GRIS}`,
  terciario: `bg-superficie-2 text-texto ${CANTO_GRIS}`,
  contorno: "bg-superficie text-texto ring-1 ring-inset ring-borde [--canto:color-mix(in_oklab,var(--superficie)_72%,var(--texto))]",
  fantasma: "bg-transparent text-texto hover:bg-superficie-2 [--canto:transparent]",
  suave: "bg-primario-suave text-primario-texto [--canto:color-mix(in_oklab,var(--primario)_42%,var(--superficie))]",
  peligro: "bg-peligro-solido text-sobre-peligro [--canto:color-mix(in_oklab,var(--peligro-solido)_62%,black)]",
  "peligro-suave": "bg-peligro-suave text-peligro [--canto:color-mix(in_oklab,var(--peligro-solido)_52%,var(--superficie))]",
};
const TAMANOS = { sm: "h-9 px-3.5 text-sm gap-1.5", md: "h-11 px-5 text-[0.9375rem] gap-2", lg: "h-13 px-7 text-base gap-2.5" };

/* Relieve: tiene un canto debajo, como una tecla, y se hunde al presionar. */
export function Boton({ variante = "primario", tamano = "md", icono, cargando, completo, className, children, disabled, type = "button", ...resto }: BotonProps) {
  return (
    <button
      type={type}
      disabled={disabled || cargando}
      aria-busy={cargando || undefined}
      className={cx(
        "foco mb-1 inline-flex shrink-0 cursor-pointer items-center justify-center whitespace-nowrap rounded-control font-texto font-bold transition-[translate,box-shadow,filter] duration-100",
        "shadow-[0_4px_0_var(--canto)] hover:brightness-[1.04] active:translate-y-[3px] active:shadow-[0_1px_0_var(--canto)]",
        "disabled:pointer-events-none disabled:opacity-50 motion-reduce:transition-none",
        VARIANTES[variante], TAMANOS[tamano], completo && "w-full", className,
      )}
      {...resto}
    >
      {cargando ? <Girando /> : icono}
      {children}
    </button>
  );
}
