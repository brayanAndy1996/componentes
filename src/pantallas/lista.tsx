"use client";
import { useMemo, useState } from "react";
import { BarraFlotante } from "@/components/ui/barra-flotante";
import { Boton } from "@/components/ui/boton";
import { CampoFecha } from "@/components/ui/campo-fecha";
import { CampoTexto } from "@/components/ui/campo-texto";
import { Dialogo } from "@/components/ui/dialogo";
import { Estado, type Tono } from "@/components/ui/estado";
import { Icono } from "@/components/ui/iconos";
import { Seleccion } from "@/components/ui/seleccion";
import { Tabla } from "@/components/ui/tabla";
import type { Columna } from "@/components/ui/tipos";
import { textoFecha } from "@/lib/fechas";
import { type DatosReserva, FormularioReserva } from "@/pantallas/formulario-reserva";

export type Reserva = {
  id: string;
  cliente: string;
  detalle: string; // la clase, la mesa, el servicio...
  fecha: string; // aaaa-mm-dd
  hora: string; // hh:mm
  estado: "confirmada" | "pendiente" | "cancelada";
  telefono?: string;
  correo?: string;
  notas?: string;
};

export const ESTADOS: Record<Reserva["estado"], { texto: string; tono: Tono }> = {
  confirmada: { texto: "Confirmada", tono: "exito" },
  pendiente: { texto: "Pendiente", tono: "aviso" },
  cancelada: { texto: "Cancelada", tono: "peligro" },
};

type Props = {
  titulo?: string;
  /** Cómo se llama el cliente y el detalle en este negocio. */
  nombres: { cliente: string; detalle: string };
  reservas: Reserva[];
  /** Las clases, mesas o servicios que se pueden elegir al reservar. */
  servicios: string[];
  /** Guarda una reserva: nueva si no hay id, o los cambios de una existente. */
  alGuardar: (datos: DatosReserva, id?: string) => void | Promise<void>;
  /** Cambia el estado de una o varias reservas a la vez. */
  alCambiarEstado: (ids: string[], estado: Reserva["estado"]) => void | Promise<void>;
};

const sinTildes = (t: string) => t.normalize("NFD").replace(/[\u0300-\u036f]/g, "").toLowerCase();

export function PantallaLista({ titulo = "Reservas", nombres, reservas, servicios, alGuardar, alCambiarEstado }: Props) {
  const [texto, setTexto] = useState("");
  const [estado, setEstado] = useState("todos");
  const [fecha, setFecha] = useState<string | null>(null);
  // La ventana abierta. Se recuerda la última reserva para que no cambie mientras se cierra.
  const [ventana, setVentana] = useState<{ tipo: "editar" | "cancelar" | null; reservas: Reserva[]; vez: number }>({ tipo: null, reservas: [], vez: 0 });
  const abrir = (tipo: "editar" | "cancelar", ...reservas: Reserva[]) => setVentana((v) => ({ tipo, reservas, vez: v.vez + 1 }));
  const [enEdicion] = ventana.reservas;
  const [seleccion, setSeleccion] = useState<string[]>([]);
  const cerrar = () => setVentana((v) => ({ ...v, tipo: null }));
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

  // Solo se actúa sobre lo que se ve: si un filtro oculta una marcada, no cuenta.
  const marcadas = filas.filter((r) => seleccion.includes(r.id));

  const columnas: Columna<Reserva>[] = [
    { id: "cliente", titulo: nombres.cliente, valor: (r) => r.cliente, ordenable: true, principal: true },
    { id: "detalle", titulo: nombres.detalle, valor: (r) => r.detalle, ordenable: true },
    { id: "fecha", titulo: "Fecha", valor: (r) => r.fecha, celda: (r) => textoFecha(r.fecha, { weekday: "short", day: "numeric", month: "short" }), ordenable: true },
    { id: "hora", titulo: "Hora", valor: (r) => r.hora, ordenable: true, numerica: true },
    { id: "estado", titulo: "Estado", valor: (r) => r.estado, celda: (r) => <Estado tono={ESTADOS[r.estado].tono}>{ESTADOS[r.estado].texto}</Estado> },
  ];
  const accion = "foco grid size-9 cursor-pointer place-items-center rounded-control text-texto-suave hover:bg-superficie-2 hover:text-texto disabled:pointer-events-none disabled:opacity-30";

  return (
    <div className="mx-auto flex max-w-6xl flex-col gap-6 px-4 py-8 sm:px-6">
      <div className="flex flex-wrap items-end justify-between gap-4">
        <h1 className="titulo text-[calc(2.25rem*var(--escala-titulo))]">{titulo}</h1>
        <Boton icono={<Icono de="mas" />} onClick={() => abrir("editar")}>Nueva reserva</Boton>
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
          seleccion={seleccion}
          onSeleccion={setSeleccion}
          vacio="Ninguna reserva coincide con los filtros."
          acciones={(r) => (
            <>
              <button type="button" aria-label={`Editar la reserva de ${r.cliente}`} onClick={() => abrir("editar", r)} className={accion}><Icono de="editar" /></button>
              <button type="button" aria-label={`Cancelar la reserva de ${r.cliente}`} disabled={r.estado === "cancelada"} onClick={() => abrir("cancelar", r)} className={accion}><Icono de="cerrar" /></button>
            </>
          )}
        />
      </div>

      <BarraFlotante>
        {marcadas.length > 0 && (
          <>
            <p className="flex-1 font-semibold whitespace-nowrap">{marcadas.length === 1 ? "1 seleccionada" : `${marcadas.length} seleccionadas`}</p>
            <div className="flex flex-wrap items-center gap-2">
              <Boton
                tamano="sm"
                variante="terciario"
                onClick={async () => {
                  await alCambiarEstado(marcadas.map((r) => r.id), "confirmada");
                  setSeleccion([]);
                }}
              >
                Confirmar
              </Boton>
              <Boton tamano="sm" variante="peligro-suave" onClick={() => abrir("cancelar", ...marcadas)}>Cancelar reservas</Boton>
              <button type="button" aria-label="Quitar selección" onClick={() => setSeleccion([])} className={accion}><Icono de="cerrar" /></button>
            </div>
          </>
        )}
      </BarraFlotante>

      <Dialogo open={ventana.tipo === "editar"} onClose={cerrar} titulo={enEdicion ? "Editar reserva" : "Nueva reserva"}>
        <FormularioReserva
          key={ventana.vez}
          inicial={enEdicion}
          nombres={nombres}
          servicios={servicios}
          alCancelar={cerrar}
          alGuardar={async (datos) => {
            await alGuardar(datos, enEdicion?.id);
            cerrar();
          }}
        />
      </Dialogo>
      <Dialogo
        alerta
        tamano="sm"
        open={ventana.tipo === "cancelar"}
        onClose={cerrar}
        titulo={ventana.reservas.length > 1 ? `¿Cancelar ${ventana.reservas.length} reservas?` : "¿Cancelar la reserva?"}
        descripcion={
          ventana.reservas.length > 1
            ? `${new Intl.ListFormat("es").format(ventana.reservas.map((r) => r.cliente))}.`
            : enEdicion && `${enEdicion.cliente}, ${textoFecha(enEdicion.fecha, { weekday: "long", day: "numeric", month: "long" })} a las ${enEdicion.hora}.`
        }
        acciones={
          <>
            <Boton variante="terciario" onClick={cerrar}>No, volver</Boton>
            <Boton
              variante="peligro"
              onClick={async () => {
                await alCambiarEstado(ventana.reservas.map((r) => r.id), "cancelada");
                setSeleccion([]);
                cerrar();
              }}
            >
              Sí, cancelar
            </Boton>
          </>
        }
      />
    </div>
  );
}
