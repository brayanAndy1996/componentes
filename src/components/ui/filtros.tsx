import { cx } from "@/lib/cx";

type Props<T extends string> = {
  /** Describe el grupo para lectores de pantalla. */
  etiqueta: string;
  opciones: { id: T; texto: string; cuantos?: number }[];
  valor: T;
  onChange: (id: T) => void;
  className?: string;
};

/* Filtros rápidos: todas las opciones a la vista y una elegida. Con poco ancho se deslizan. */
export function Filtros<T extends string>({ etiqueta, opciones, valor, onChange, className }: Props<T>) {
  return (
    <div role="group" aria-label={etiqueta} className={cx("-m-1 flex gap-2 overflow-x-auto p-1 font-texto", className)}>
      {opciones.map((o) => (
        <button key={o.id} type="button" aria-pressed={o.id === valor} onClick={() => onChange(o.id)} className="borde foco inline-flex h-10 shrink-0 cursor-pointer items-center gap-2 rounded-pastilla bg-superficie px-4 text-sm font-semibold text-texto hover:border-primario-texto aria-pressed:border-texto aria-pressed:bg-texto aria-pressed:text-fondo">
          {o.texto}
          {o.cuantos !== undefined && <span className="font-medium tabular-nums">{o.cuantos}</span>}
        </button>
      ))}
    </div>
  );
}
