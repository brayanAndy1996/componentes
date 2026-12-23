"use client";
import { useMemo, useState } from "react";
import { Boton } from "@/components/ui/boton";
import { CampoFecha } from "@/components/ui/campo-fecha";
import { CampoTexto } from "@/components/ui/campo-texto";
import { Estado, type Tono } from "@/components/ui/estado";
import { Icono } from "@/components/ui/iconos";
import { Seleccion } from "@/components/ui/seleccion";
import { Tabla } from "@/components/ui/tabla";
import type { Columna } from "@/components/ui/tipos";
import { textoFecha } from "@/lib/fechas";

export type Reserva = {
  id: string;
  cliente: string;
  detalle: string; // la clase, la mesa, el servicio...
  fecha: string; // aaaa-mm-dd
  hora: string; // hh:mm
  estado: "confirmada" | "pendiente" | "cancelada";
};

const ESTADOS: Record<Reserva["estado"], { texto: string; tono: Tono }> = {
  confirmada: { texto: "Confirmada", tono: "exito" },
  pendiente: { texto: "Pendiente", tono: "aviso" },
  cancelada: { texto: "Cancelada", tono: "peligro" },
};

type Props = {
  marca: string;
  titulo?: string;
  /** Cómo se llama el cliente y el detalle en este negocio. */
  nombres: { cliente: string; detalle: string };
  reservas: Reserva[];
  alCrear?: () => void;
  alEditar?: (r: Reserva) => void;
  alCancelar?: (r: Reserva) => void;
};

const sinTildes = (t: string) => t.normalize("NFD").replace(/[\u0300-\u036f]/g, "").toLowerCase();

export function PantallaLista({ marca, titulo = "Reservas", nombres, reservas, alCrear, alEditar, alCancelar }: Props) {
  const [texto, setTexto] = useState("");
  const [estado, setEstado] = useState("todos");
  const [fecha, setFecha] = useState<string | null>(null);
  const hayFiltros = !!texto || estado !== "todos" || !!fecha;

  const filas = useMemo(
    () =>
      reservas.filter(
        (r) =>
          (!fecha || r.fecha === fecha) &&
          (estado === "todos" || r.estado === estado) &&
          sinTildes(`${r.cliente} ${r.detalle}`).includes(sinTildes(texto.trim())),
      ),
    [reservas, texto, estado, fecha],
  );

  const columnas: Columna<Reserva>[] = [
    { id: "cliente", titulo: nombres.cliente, valor: (r) => r.cliente, ordenable: true, principal: true },
    { id: "detalle", titulo: nombres.detalle, valor: (r) => r.detalle, ordenable: true },
    { id: "fecha", titulo: "Fecha", valor: (r) => r.fecha, celda: (r) => textoFecha(r.fecha, { weekday: "short", day: "numeric", month: "short" }), ordenable: true },
    { id: "hora", titulo: "Hora", valor: (r) => r.hora, ordenable: true, numerica: true },
    { id: "estado", titulo: "Estado", valor: (r) => r.estado, celda: (r) => <Estado tono={ESTADOS[r.estado].tono}>{ESTADOS[r.estado].texto}</Estado> },
  ];
  const accion = "foco grid size-9 cursor-pointer place-items-center rounded-control text-texto-suave hover:bg-superficie-2 hover:text-texto disabled:pointer-events-none disabled:opacity-30";

  return (
    <div className="min-h-dvh bg-fondo font-texto text-texto">
      <header className="borde-b bg-superficie">
        <div className="mx-auto flex min-h-16 max-w-6xl flex-wrap items-center gap-x-8 gap-y-2 px-4 pt-3 sm:px-6 sm:pt-0">
          <p className="titulo text-xl">{marca}</p>
          <nav aria-label="Principal" className="order-last -mx-1 flex w-full gap-1 overflow-x-auto pb-2 sm:order-none sm:mx-0 sm:w-auto sm:pb-0">
            {["Inicio", titulo, "Clientes"].map((n) => (
              <a key={n} href={`#${n.toLowerCase()}`} aria-current={n === titulo ? "page" : undefined} className="foco rounded-control px-3 py-2 text-[0.9375rem] font-medium text-texto-suave hover:text-texto aria-[current=page]:bg-superficie-2 aria-[current=page]:font-semibold aria-[current=page]:text-texto">
                {n}
              </a>
            ))}
          </nav>
          <span className="ml-auto grid size-9 place-items-center rounded-full bg-acento text-sm font-bold text-sobre-acento" aria-label="Sesión de Rosa Medina" role="img">RM</span>
        </div>
      </header>

      <main className="mx-auto flex max-w-6xl flex-col gap-6 px-4 py-8 sm:px-6">
        <div className="flex flex-wrap items-end justify-between gap-4">
          <h1 className="titulo text-[calc(2.25rem*var(--escala-titulo))]">{titulo}</h1>
          <Boton icono={<Icono de="mas" />} onClick={alCrear}>Nueva reserva</Boton>
        </div>

        <section aria-label="Filtros" className="flex flex-wrap items-end gap-x-4 gap-y-4">
          <CampoTexto etiqueta="Buscar" type="search" placeholder={`${nombres.cliente} o ${nombres.detalle.toLowerCase()}`} icono={<Icono de="buscar" />} value={texto} onChange={(e) => setTexto(e.target.value)} className="flex-[2_1_15rem]" />
          <Seleccion etiqueta="Estado" value={estado} onChange={setEstado} opciones={[{ valor: "todos", texto: "Todos" }, ...Object.entries(ESTADOS).map(([valor, e]) => ({ valor, texto: e.texto }))]} className="flex-[1_1_10rem]" />
          <CampoFecha etiqueta="Fecha" value={fecha} onChange={setFecha} className="flex-[1.5_1_18rem]" />
        </section>

        <div className="flex flex-col gap-3">
          <div className="flex min-h-9 items-center justify-between gap-4 text-sm text-texto-suave">
            <p aria-live="polite">{filas.length === 1 ? "1 reserva" : `${filas.length} reservas`}</p>
            {hayFiltros && (
              <button type="button" onClick={() => { setTexto(""); setEstado("todos"); setFecha(null); }} className="foco inline-flex min-h-9 cursor-pointer items-center gap-1.5 rounded-control px-2 font-semibold text-primario-texto hover:underline">
                <Icono de="cerrar" className="size-4" /> Quitar filtros
              </button>
            )}
          </div>
          <Tabla
            etiqueta={titulo}
            columnas={columnas}
            filas={filas}
            idDe={(r) => r.id}
            porPagina={7}
            vacio="Ninguna reserva coincide con los filtros."
            acciones={(r) => (
              <>
                <button type="button" aria-label={`Editar la reserva de ${r.cliente}`} onClick={() => alEditar?.(r)} className={accion}><Icono de="editar" /></button>
                <button type="button" aria-label={`Cancelar la reserva de ${r.cliente}`} disabled={r.estado === "cancelada"} onClick={() => alCancelar?.(r)} className={accion}><Icono de="cerrar" /></button>
              </>
            )}
          />
        </div>
      </main>
    </div>
  );
}
