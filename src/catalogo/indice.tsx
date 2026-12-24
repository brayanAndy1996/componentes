"use client";
import Link from "next/link";
import { useBorrador } from "@/catalogo/borrador";
import { ConEstilo } from "@/catalogo/con-estilo";
import { DEMOS, DEMOS_APOYO, ES_ANCHO, Miniatura } from "@/catalogo/demos";
import { GRUPOS } from "@/catalogo/menu";
import type { ApoyoId } from "@/catalogo/registro";
import { cx } from "@/lib/cx";
import type { TipoId } from "@/temas/estilo";

/* Los anchos van al final. */
const TARJETAS = GRUPOS.flatMap((g) => g.entradas).sort((a, b) => Number(a.id in ES_ANCHO) - Number(b.id in ES_ANCHO));
const esTipo = (id: string): id is TipoId => id in DEMOS;

/* Portada: un componente por tarjeta, con el diseño elegido en el borrador. */
export function Indice() {
  const { estilo } = useBorrador();
  return (
    <ul className="grid gap-5 sm:grid-cols-2 xl:grid-cols-3">
      {TARJETAS.map((e) => {
        const Demo = esTipo(e.id) ? DEMOS[e.id] : null;
        const Apoyo = Demo ? null : DEMOS_APOYO[e.id as ApoyoId];
        return (
          <li key={e.id} className={cx("borde relative flex min-w-0 flex-col overflow-hidden rounded-tarjeta bg-superficie shadow-tarjeta has-[a:hover]:border-primario-texto")}>
            <div inert className="flex-1">
              <ConEstilo className={cx("relative isolate overflow-hidden", e.id in ES_ANCHO ? "h-60" : "grid h-full min-h-52 grid-cols-[minmax(0,1fr)] place-items-center p-6")}>
                {e.id in ES_ANCHO ? <Miniatura tipo={e.id as TipoId} diseno={estilo.disenos[e.id as TipoId]} ancho={1120} escala={0.42} /> : Demo ? <div className="flex w-full justify-center"><Demo diseno={estilo.disenos[e.id as TipoId]} breve /></div> : Apoyo && <Apoyo breve />}
              </ConEstilo>
            </div>
            <Link href={`/componentes/${e.id}`} className="foco borde-t flex items-center justify-between gap-3 px-5 py-4 after:absolute after:inset-0">
              <span className="font-semibold">{e.nombre}</span>
              <span className="text-sm text-texto-suave">{e.cuantos === 1 ? "1 diseño" : `${e.cuantos} diseños`}</span>
            </Link>
          </li>
        );
      })}
      <li className="relative flex min-h-52 flex-col justify-end gap-2 rounded-tarjeta bg-primario p-6 text-sobre-primario hover:bg-primario-fuerte xl:col-span-3">
        <Link href="/armar" className="titulo text-2xl outline-offset-4 after:absolute after:inset-0 after:rounded-tarjeta focus-visible:outline-2">Armar estilo de página</Link>
        <p className="max-w-xs text-[0.9375rem]">Combina colores, tipografía y diseños, y mira pantallas completas.</p>
      </li>
    </ul>
  );
}
