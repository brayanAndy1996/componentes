import type { ReactNode } from "react";
import { textoFecha } from "@/lib/fechas";

export type Evento = {
  id: string;
  /** "aaaa-mm-dd" */
  fecha: string;
  hora?: string;
  titulo: string;
  detalle?: string;
  icono?: ReactNode;
  /** A la derecha: un estado o un monto. */
  extra?: ReactNode;
};

/* Lo que ha pasado, en orden, unido por una línea. */
export function Historial({ grupos, vacio = "Todavía no hay nada por aquí." }: { grupos: { id: string; titulo: string; eventos: Evento[] }[]; vacio?: ReactNode }) {
  const conAlgo = grupos.filter((g) => g.eventos.length);
  if (!conAlgo.length) return <p className="py-12 text-center font-texto text-texto-suave">{vacio}</p>;
  return (
    <div className="flex flex-col gap-8 font-texto text-texto">
      {conAlgo.map((g) => (
        <div key={g.id} role="group" aria-label={g.titulo}>
          <h2 className="mb-4 text-lg font-semibold">{g.titulo}</h2>
          <ol>
            {g.eventos.map((e) => (
              <li key={e.id} className="group relative flex gap-4 pb-6 last:pb-0">
                <span aria-hidden="true" className="absolute top-10 bottom-0 left-5 w-0.5 -translate-x-1/2 bg-superficie-2 group-last:hidden" />
                <span aria-hidden="true" className="grid size-10 shrink-0 place-items-center rounded-full bg-primario-suave text-primario-texto [&_svg]:size-5">{e.icono ?? <span className="size-2.5 rounded-full bg-current" />}</span>
                <div className="flex min-w-0 flex-1 flex-wrap items-start justify-between gap-x-4 gap-y-1.5">
                  <div className="min-w-0 flex-[1_1_12rem]">
                    <p className="leading-snug font-semibold">{e.titulo}</p>
                    <p className="mt-0.5 text-sm text-texto-suave"><time dateTime={e.hora ? `${e.fecha}T${e.hora}` : e.fecha}>{textoFecha(e.fecha, { weekday: "short", day: "numeric", month: "short" })}{e.hora && `, ${e.hora}`}</time>{e.detalle && `. ${e.detalle}`}</p>
                  </div>
                  {e.extra && <div className="pt-0.5 font-semibold tabular-nums">{e.extra}</div>}
                </div>
              </li>
            ))}
          </ol>
        </div>
      ))}
    </div>
  );
}
