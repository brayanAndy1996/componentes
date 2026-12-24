"use client";
import { type KeyboardEvent, type PointerEvent, useState } from "react";
import type { PuntoGrafico } from "@/components/ui/tipos";

/** El tope y las marcas del eje, en números redondos: 0, 500, 1000... */
export function escala(puntos: PuntoGrafico[]): { tope: number; marcas: number[] } {
  const mayor = Math.max(0, ...puntos.flatMap((p) => [p.valor, p.anterior ?? 0]));
  if (!mayor) return { tope: 1, marcas: [0] };
  const bruto = mayor / 4;
  const orden = 10 ** Math.floor(Math.log10(bruto));
  const paso = [1, 2, 2.5, 5, 10].map((m) => m * orden).find((p) => p >= bruto)!;
  const cuantas = Math.ceil(mayor / paso);
  return { tope: paso * cuantas, marcas: Array.from({ length: cuantas + 1 }, (_, i) => i * paso) };
}

/** Qué punto se está mirando, con el mouse, el dedo o las flechas del teclado. */
export function usePuntoActivo(cuantos: number) {
  const [activo, setActivo] = useState<number | null>(null);
  const alMover = (e: PointerEvent<HTMLElement>) => {
    const { left, width } = e.currentTarget.getBoundingClientRect();
    setActivo(Math.min(cuantos - 1, Math.max(0, Math.floor(((e.clientX - left) / width) * cuantos))));
  };
  return {
    activo: activo !== null && activo < cuantos ? activo : null,
    eventos: {
      onPointerMove: alMover,
      onPointerDown: alMover,
      onPointerLeave: () => setActivo(null),
      onFocus: () => setActivo((a) => a ?? cuantos - 1),
      onBlur: () => setActivo(null),
      onKeyDown: (e: KeyboardEvent) => {
        const a = activo ?? cuantos - 1;
        const destino = { ArrowLeft: a - 1, ArrowRight: a + 1, Home: 0, End: cuantos - 1 }[e.key];
        if (destino === undefined) return;
        e.preventDefault();
        setActivo(Math.min(cuantos - 1, Math.max(0, destino)));
      },
    },
  };
}
