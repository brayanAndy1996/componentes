"use client";
import { useEffect, useRef, useState } from "react";
import { Boton } from "@/components/ui/boton";
import { CampoRango } from "@/components/ui/campo-rango";
import { Filtros } from "@/components/ui/filtros";
import { Grafico } from "@/components/ui/grafico";
import { Icono } from "@/components/ui/iconos";
import { Ranking } from "@/components/ui/ranking";
import { Resumen } from "@/components/ui/resumen";
import { Tabla } from "@/components/ui/tabla";
import type { DatoResumen, PuntoGrafico, Rango } from "@/components/ui/tipos";
import { dinero, dineroEntero } from "@/lib/dinero";
import { esteMes, mismoRango, ultimosDias } from "@/lib/periodo";

/** Lo que se muestra de un rango de fechas. Los nombres y los puntos salen de lib/periodo.ts. */
export type PeriodoPanel = {
  /** "Últimos 7 días", "1–15 dic 2026" */
  serie: string;
  serieAnterior: string;
  /** Con qué se compara: "los 7 días anteriores". */
  contra: string;
  unidad: "día" | "semana" | "mes";
  datos: DatoResumen[];
  puntos: PuntoGrafico[];
  ranking: { id: string; texto: string; detalle?: string; valor: number }[];
};
export type VentaReciente = { id: string; hora: string; detalle: string; medio: string; total: number };

type Props = {
  titulo?: string;
  /** Las fechas que se están viendo. */
  rango: Rango;
  /** Se llama con cada rango válido: pide sus datos y pásalos en `periodo`. */
  onRango: (rango: Rango) => void;
  periodo: PeriodoPanel;
  /** "aaaa-mm-dd". No se puede elegir un día después. */
  hoy: string;
  /** El primer día con ventas guardadas. */
  min?: string;
  ultimas: VentaReciente[];
  alAbrirCaja?: () => void;
};

export function PantallaPanel({ titulo = "Ventas", rango, onRango, periodo: p, hoy, min, ultimas, alAbrirCaja }: Props) {
  // Lo escrito en el campo, que a medio escribir puede no ser válido. Sigue a `rango` cuando cambia desde fuera.
  const [campo, setCampo] = useState<Rango | null>(rango);
  const [visto, setVisto] = useState(rango);
  if (!mismoRango(visto, rango)) {
    setVisto(rango);
    setCampo(rango);
  }
  // Espera a que se termine de escribir, para no pedir los datos de una fecha a medias.
  const espera = useRef<ReturnType<typeof setTimeout>>(undefined);
  useEffect(() => () => clearTimeout(espera.current), []);
  const alEscribir = (r: Rango | null) => {
    setCampo(r);
    clearTimeout(espera.current);
    if (r && r.desde <= r.hasta && r.hasta <= hoy && (!min || r.desde >= min)) espera.current = setTimeout(() => onRango(r), 500);
  };
  const rapidos = [
    { id: "7", texto: "7 días", ...ultimosDias(hoy, 7) },
    { id: "30", texto: "30 días", ...ultimosDias(hoy, 30) },
    { id: "mes", texto: "Este mes", ...esteMes(hoy) },
  ];
  return (
    <div className="@container mx-auto flex max-w-6xl flex-col gap-6 px-4 py-8 sm:px-6">
      <div className="flex flex-wrap items-end justify-between gap-4">
        <h1 className="titulo text-[calc(2.25rem*var(--escala-titulo))]">{titulo}</h1>
        {alAbrirCaja && <Boton icono={<Icono de="caja" />} onClick={alAbrirCaja}>Abrir caja</Boton>}
      </div>
      <div className="flex flex-wrap items-center justify-between gap-x-6 gap-y-3">
        <Filtros
          etiqueta="Periodo"
          valor={rapidos.find((r) => mismoRango(r, rango))?.id ?? ""}
          onChange={(id) => {
            clearTimeout(espera.current);
            const { desde, hasta } = rapidos.find((r) => r.id === id)!;
            onRango({ desde, hasta });
          }}
          opciones={rapidos}
        />
        <CampoRango etiqueta="Fechas" etiquetaOculta value={campo} onChange={alEscribir} min={min} max={hoy} className="w-full @xl:w-76" />
      </div>
      <Resumen etiqueta={`Resumen: ${p.serie.toLowerCase()}`} contra={p.contra} datos={p.datos} />
      <div className="grid grid-cols-[minmax(0,1fr)] gap-4 @4xl:grid-cols-[minmax(0,1.9fr)_minmax(0,1fr)]">
        <Grafico titulo={`Ventas por ${p.unidad}`} unidad={p.unidad[0].toUpperCase() + p.unidad.slice(1)} puntos={p.puntos} formato={dineroEntero} serie={p.serie} serieAnterior={p.serieAnterior} />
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
