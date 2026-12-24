import type { ReactNode } from "react";

type Fila = { id: string; texto: string; detalle?: ReactNode; valor: number };

/* De mayor a menor: lo más vendido, quién más compra... La barra compara y el número precisa. */
export function Ranking({ titulo, filas, formato }: { titulo: string; filas: Fila[]; formato: (n: number) => string }) {
  const ordenadas = [...filas].sort((a, b) => b.valor - a.valor);
  const mayor = ordenadas[0]?.valor || 1;
  return (
    <section className="borde flex min-w-0 flex-col gap-4 rounded-[min(var(--radio-tarjeta),24px)] bg-superficie p-5 font-texto text-texto shadow-tarjeta">
      <h2 className="text-lg font-semibold">{titulo}</h2>
      {ordenadas.length ? (
        <ol className="flex flex-col gap-4">
          {ordenadas.map((f) => (
            <li key={f.id}>
              <p className="flex items-baseline justify-between gap-4 text-[0.9375rem]">
                <span className="min-w-0 truncate font-medium">{f.texto}</span>
                <span className="shrink-0 font-semibold tabular-nums">{formato(f.valor)}</span>
              </p>
              <span aria-hidden="true" className="mt-1.5 block h-2 rounded-r-[min(var(--radio),4px)] bg-primario-texto" style={{ width: `${Math.max(1, (f.valor / mayor) * 100)}%` }} />
              {f.detalle && <p className="mt-1 text-[0.8125rem] text-texto-suave">{f.detalle}</p>}
            </li>
          ))}
        </ol>
      ) : (
        <p className="py-6 text-center text-texto-suave">Todavía no hay datos.</p>
      )}
    </section>
  );
}
