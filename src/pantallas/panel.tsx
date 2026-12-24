"use client";
import { useState } from "react";
import { Boton } from "@/components/ui/boton";
import { Filtros } from "@/components/ui/filtros";
import { Grafico } from "@/components/ui/grafico";
import { Icono } from "@/components/ui/iconos";
import { Ranking } from "@/components/ui/ranking";
import { Resumen } from "@/components/ui/resumen";
import { Tabla } from "@/components/ui/tabla";
import type { DatoResumen, PuntoGrafico } from "@/components/ui/tipos";
import { dinero, dineroEntero } from "@/lib/dinero";

export type PeriodoPanel = {
  id: string;
  /** "7 días" */
  nombre: string;
  /** "los 7 días anteriores" */
  contra: string;
  serie: string;
  serieAnterior: string;
  datos: DatoResumen[];
  puntos: PuntoGrafico[];
  ranking: { id: string; texto: string; detalle?: string; valor: number }[];
};
export type VentaReciente = { id: string; hora: string; detalle: string; medio: string; total: number };

type Props = {
  titulo?: string;
  /** Los periodos que se pueden elegir, ya calculados. */
  periodos: PeriodoPanel[];
  ultimas: VentaReciente[];
  alAbrirCaja?: () => void;
};

export function PantallaPanel({ titulo = "Ventas", periodos, ultimas, alAbrirCaja }: Props) {
  const [id, setId] = useState(periodos[0]?.id);
  const p = periodos.find((x) => x.id === id) ?? periodos[0];
  if (!p) return null;
  return (
    <div className="@container mx-auto flex max-w-6xl flex-col gap-6 px-4 py-8 sm:px-6">
      <div className="flex flex-wrap items-end justify-between gap-4">
        <h1 className="titulo text-[calc(2.25rem*var(--escala-titulo))]">{titulo}</h1>
        {alAbrirCaja && <Boton icono={<Icono de="caja" />} onClick={alAbrirCaja}>Abrir caja</Boton>}
      </div>
      <Filtros etiqueta="Periodo" valor={p.id} onChange={setId} opciones={periodos.map((x) => ({ id: x.id, texto: x.nombre }))} />
      <Resumen etiqueta={`Resumen: ${p.serie.toLowerCase()}`} contra={p.contra} datos={p.datos} />
      <div className="grid grid-cols-[minmax(0,1fr)] gap-4 @4xl:grid-cols-[minmax(0,1.9fr)_minmax(0,1fr)]">
        <Grafico key={p.id} titulo="Ventas por día" puntos={p.puntos} formato={dineroEntero} serie={p.serie} serieAnterior={p.serieAnterior} />
        <Ranking titulo="Lo más vendido" filas={p.ranking} formato={dineroEntero} />
      </div>
      <section aria-labelledby="ultimas" className="flex flex-col gap-3">
        <h2 id="ultimas" className="text-lg font-semibold">Últimas ventas de hoy</h2>
        <Tabla
          etiqueta="Últimas ventas de hoy"
          filas={ultimas}
          idDe={(v) => v.id}
          porPagina={6}
          vacio="Todavía no hay ventas."
          columnas={[
            { id: "detalle", titulo: "Venta", valor: (v) => v.detalle, principal: true },
            { id: "hora", titulo: "Hora", valor: (v) => v.hora, ordenable: true },
            { id: "medio", titulo: "Pago", valor: (v) => v.medio, ordenable: true },
            { id: "total", titulo: "Total", valor: (v) => v.total, celda: (v) => dinero(v.total), numerica: true, ordenable: true },
          ]}
        />
      </section>
    </div>
  );
}
