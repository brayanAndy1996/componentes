import { Icono } from "@/components/ui/iconos";
import type { DatoResumen } from "@/components/ui/tipos";
import { cx } from "@/lib/cx";

/** "frente a los 7 días anteriores", "frente al día anterior" */
export const frenteA = (contra: string) => `frente a ${contra}`.replace("a el ", "al ");

/* Cuánto subió o bajó. El color dice si es bueno, y la flecha y el signo lo repiten. */
export function Cambio({ dato, contra, className }: { dato: DatoResumen; contra?: string; className?: string }) {
  if (dato.cambio === undefined) return null;
  const n = Math.round(dato.cambio);
  const bueno = n === 0 ? null : n > 0 !== !!dato.subirEsMalo;
  return (
    <span className={cx("flex flex-wrap items-center gap-x-1.5 text-sm", className)}>
      <span className={cx("inline-flex items-center gap-0.5 font-semibold", bueno === null ? "text-texto-suave" : bueno ? "text-exito" : "text-peligro")}>
        {n !== 0 && <Icono de={n > 0 ? "arriba" : "abajo"} className="size-4" />}
        {n > 0 ? `+${n}` : n} %
      </span>
      {contra && <span className="text-texto-suave">{frenteA(contra)}</span>}
    </span>
  );
}

/* Línea pequeña sin ejes: solo la forma. El valor exacto está al lado. */
export function Tendencia({ valores, relleno, className }: { valores: number[]; relleno?: boolean; className?: string }) {
  if (valores.length < 2) return null;
  const [min, max] = [Math.min(...valores), Math.max(...valores)];
  const y = (v: number) => (max === min ? 50 : 92 - ((v - min) / (max - min)) * 84);
  const puntos = valores.map((v, i) => `${(i / (valores.length - 1)) * 100},${y(v)}`).join(" ");
  return (
    <span aria-hidden="true" className={cx("relative block", className)}>
      <svg viewBox="0 0 100 100" preserveAspectRatio="none" className="absolute inset-0 size-full overflow-visible">
        {relleno && <polygon points={`0,100 ${puntos} 100,100`} fill="currentColor" opacity=".12" />}
        <polyline points={puntos} fill="none" stroke="currentColor" strokeWidth="2" strokeLinejoin="round" strokeLinecap="round" vectorEffect="non-scaling-stroke" opacity={relleno ? 1 : 0.55} />
      </svg>
      <span className="absolute -right-1 size-2 -translate-y-1/2 rounded-full bg-current" style={{ top: `${y(valores.at(-1)!)}%` }} />
    </span>
  );
}
