"use client";
import { useRef } from "react";
import { Icono } from "@/components/ui/iconos";
import { Seccion } from "@/components/ui/partes-publicas";
import type { ServiciosProps } from "@/components/ui/tipos";
import { cx } from "@/lib/cx";

const FONDOS = ["bg-primario text-sobre-primario", "bg-acento text-sobre-acento", "bg-superficie-2 text-texto"];

/* Vitrina: piezas grandes de color que se deslizan de lado. Para mostrar lo mejor. */
export function Servicios({ items, ...seccion }: ServiciosProps) {
  const carril = useRef<HTMLUListElement>(null);
  const mover = (sentido: number) => carril.current?.scrollBy({ left: sentido * carril.current.clientWidth * 0.8, behavior: matchMedia("(prefers-reduced-motion: reduce)").matches ? "auto" : "smooth" });
  return (
    <Seccion {...seccion}>
      <div className="-mt-4 flex flex-col gap-5 @4xl:-mt-23 @4xl:gap-10">
        <div className="flex justify-end gap-2">
          {([[-1, "Anteriores", "izquierda"], [1, "Siguientes", "derecha"]] as const).map(([sentido, nombre, icono]) => (
            <button key={nombre} type="button" aria-label={nombre} onClick={() => mover(sentido)} className="borde foco grid size-11 cursor-pointer place-items-center rounded-control bg-superficie text-texto hover:bg-superficie-2"><Icono de={icono} /></button>
          ))}
        </div>
        <ul ref={carril} tabIndex={0} aria-label={`${seccion.titulo}: desliza para ver más`} className="foco -mx-(--orilla) flex snap-x snap-mandatory scroll-px-(--orilla) gap-4 overflow-x-auto px-(--orilla) pb-3 [--orilla:1rem] @lg:[--orilla:calc(max(0px,(100cqi-72rem)/2)+1.5rem)]">
          {items.map((s, i) => (
            <li key={s.id} className={cx("relative flex min-h-96 w-[min(19rem,78cqi)] shrink-0 snap-start flex-col gap-2 overflow-hidden rounded-tarjeta p-6", FONDOS[i % 3])}>
              {s.etiqueta && <span className="self-start rounded-pastilla bg-superficie px-3 py-1 text-[0.8125rem] font-semibold text-texto">{s.etiqueta}</span>}
              {s.icono && <span aria-hidden="true" className="absolute -top-4 -right-10 opacity-25 [&_svg]:size-56 [&_svg]:stroke-1">{s.icono}</span>}
              <h3 className="titulo relative mt-auto text-3xl">{s.nombre}</h3>
              {s.descripcion && <p className="relative text-pretty">{s.descripcion}</p>}
              {s.precio && <p className="relative pt-1 text-xl font-bold">{s.precio}</p>}
            </li>
          ))}
        </ul>
      </div>
    </Seccion>
  );
}
