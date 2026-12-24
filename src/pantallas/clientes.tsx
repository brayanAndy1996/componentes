"use client";
import { useMemo, useState } from "react";
import { Avatar } from "@/components/ui/avatar";
import { Enlace } from "@/components/ui/base-boton";
import { Boton } from "@/components/ui/boton";
import { CampoBusqueda } from "@/components/ui/campo-busqueda";
import { Dialogo } from "@/components/ui/dialogo";
import { Filtros } from "@/components/ui/filtros";
import { Icono } from "@/components/ui/iconos";
import { Seleccion } from "@/components/ui/seleccion";
import { Tabla } from "@/components/ui/tabla";
import type { Columna, MedioPago } from "@/components/ui/tipos";
import { enlaceWhatsapp } from "@/lib/contacto";
import { dinero, redondear } from "@/lib/dinero";
import { textoFecha } from "@/lib/fechas";
import { type DatosCliente, FormularioCliente } from "@/pantallas/formulario-cliente";
import { type Pago, RegistrarPago } from "@/pantallas/registrar-pago";

export type Cliente = {
  id: string;
  nombre: string;
  telefono: string;
  correo?: string;
  /** Su plan o tipo: "Mensualidad niños", "Empresa"... */
  grupo?: string;
  notas?: string;
  /** Desde cuándo es cliente: "aaaa-mm-dd" */
  desde: string;
  /** Su última visita. */
  ultima?: string;
  /** Lo que tiene por pagar. 0 si está al día. */
  debe: number;
};

/** El mensaje para recordar una deuda por WhatsApp. */
export const recordatorio = (c: Cliente, marca: string) => `Hola, ${c.nombre}. Te recordamos que tienes un saldo pendiente de ${dinero(c.debe)} en ${marca}. Si ya pagaste, avísanos por aquí. ¡Gracias!`;

type Props = {
  titulo?: string;
  marca: string;
  clientes: Cliente[];
  grupo: { nombre: string; opciones: string[] };
  medios: MedioPago[];
  /** Para llegar con una búsqueda ya hecha, desde el buscador del menú. */
  busqueda?: string;
  /** La dirección de la ficha de cada cliente. */
  fichaDe?: (id: string) => string;
  alGuardar: (datos: DatosCliente) => void | Promise<void>;
  alPagar: (clienteId: string, pago: Pago) => void | Promise<void>;
};

const simple = (t: string) => t.normalize("NFD").replace(/[\u0300-\u036f]/g, "").toLowerCase();
const cifras = (t: string) => t.replace(/\D/g, "");

export function PantallaClientes({ titulo = "Clientes", marca, clientes, grupo, medios, busqueda = "", fichaDe = (id) => `/clientes/${id}`, alGuardar, alPagar }: Props) {
  const [texto, setTexto] = useState(busqueda);
  const [cuenta, setCuenta] = useState<"todos" | "deben" | "al-dia">("todos");
  const [delGrupo, setDelGrupo] = useState("todos");
  const [nuevo, setNuevo] = useState({ abierto: false, vez: 0 });
  const [paga, setPaga] = useState<Cliente | null>(null);

  // Primero la búsqueda y el grupo; así los filtros rápidos cuentan lo que de verdad hay.
  const encontrados = useMemo(() => {
    const [buscado, numero] = [simple(texto.trim()), /^[\d\s+()-]+$/.test(texto.trim()) ? cifras(texto) : ""];
    return clientes.filter((c) => (delGrupo === "todos" || c.grupo === delGrupo) && (!buscado || simple(c.nombre).includes(buscado) || (!!numero && cifras(c.telefono).includes(numero))));
  }, [clientes, texto, delGrupo]);
  const deben = encontrados.filter((c) => c.debe > 0);
  const filas = cuenta === "todos" ? encontrados : cuenta === "deben" ? deben : encontrados.filter((c) => !c.debe);
  const hayFiltros = !!texto || cuenta !== "todos" || delGrupo !== "todos";
  const porCobrar = redondear(filas.reduce((s, c) => s + c.debe, 0));

  const columnas: Columna<Cliente>[] = [
    {
      id: "nombre",
      titulo: "Cliente",
      valor: (c) => c.nombre,
      celda: (c) => (
        <span className="flex items-center gap-3">
          <Avatar nombre={c.nombre} />
          <Enlace href={fichaDe(c.id)} className="foco min-w-0 rounded-sm py-1 text-texto underline-offset-4 hover:underline">{c.nombre}</Enlace>
        </span>
      ),
      ordenable: true,
      principal: true,
    },
    { id: "grupo", titulo: grupo.nombre, valor: (c) => c.grupo || "Sin definir", ordenable: true },
    { id: "telefono", titulo: "Teléfono", valor: (c) => c.telefono },
    { id: "ultima", titulo: "Última visita", valor: (c) => c.ultima ?? "", celda: (c) => (c.ultima ? textoFecha(c.ultima, { day: "numeric", month: "short" }) : "Nuevo"), ordenable: true },
    { id: "cuenta", titulo: "Cuenta", valor: (c) => c.debe, celda: (c) => (c.debe ? <strong className="whitespace-nowrap text-peligro tabular-nums">Debe {dinero(c.debe)}</strong> : "Al día"), ordenable: true },
  ];
  const accion = "foco grid size-9 cursor-pointer place-items-center rounded-control text-texto-suave hover:bg-superficie-2 hover:text-texto disabled:pointer-events-none disabled:opacity-30";

  return (
    <div className="mx-auto flex max-w-6xl flex-col gap-6 px-4 py-8 sm:px-6">
      <div className="flex flex-wrap items-end justify-between gap-4">
        <h1 className="titulo text-[calc(2.25rem*var(--escala-titulo))]">{titulo}</h1>
        <Boton icono={<Icono de="persona-mas" />} onClick={() => setNuevo((n) => ({ abierto: true, vez: n.vez + 1 }))}>Nuevo cliente</Boton>
      </div>

      <section aria-label="Filtros" className="flex flex-wrap items-end gap-4">
        <CampoBusqueda etiqueta="Buscar" placeholder="Nombre o teléfono" value={texto} onChange={setTexto} className="flex-[2_1_16rem]" />
        <Seleccion etiqueta={grupo.nombre} value={delGrupo} onChange={setDelGrupo} opciones={[{ valor: "todos", texto: "Todos" }, ...grupo.opciones.map((o) => ({ valor: o, texto: o }))]} className="flex-[1_1_12rem]" />
        <Filtros
          etiqueta="Cuenta"
          className="min-w-0 basis-full"
          valor={cuenta}
          onChange={setCuenta}
          opciones={[
            { id: "todos", texto: "Todos", cuantos: encontrados.length },
            { id: "deben", texto: "Deben", cuantos: deben.length },
            { id: "al-dia", texto: "Al día", cuantos: encontrados.length - deben.length },
          ]}
        />
      </section>

      <div className="flex flex-col gap-3">
        <div className="flex min-h-9 items-center justify-between gap-4 text-sm text-texto-suave">
          <p aria-live="polite">{filas.length === 1 ? "1 cliente" : `${filas.length} clientes`}{porCobrar > 0 && <>. Por cobrar: <strong className="text-texto tabular-nums">{dinero(porCobrar)}</strong></>}</p>
          {hayFiltros && (
            <button type="button" onClick={() => { setTexto(""); setCuenta("todos"); setDelGrupo("todos"); }} className="foco inline-flex min-h-9 cursor-pointer items-center gap-1.5 rounded-control px-2 font-semibold text-primario-texto hover:underline">
              <Icono de="cerrar" className="size-4" /> Quitar filtros
            </button>
          )}
        </div>
        <Tabla
          etiqueta={titulo}
          columnas={columnas}
          filas={filas}
          idDe={(c) => c.id}
          porPagina={8}
          vacio={clientes.length ? "Ningún cliente coincide con los filtros." : "Todavía no hay clientes. Agrega el primero."}
          acciones={(c) => (
            <>
              <button type="button" aria-label={`Registrar pago de ${c.nombre}`} disabled={!c.debe} onClick={() => setPaga(c)} className={accion}><Icono de="efectivo" /></button>
              <Enlace href={enlaceWhatsapp(c.telefono, c.debe ? recordatorio(c, marca) : `Hola, ${c.nombre}.`)} aria-label={c.debe ? `Recordar el pago a ${c.nombre} por WhatsApp` : `Escribir a ${c.nombre} por WhatsApp`} className={accion}><Icono de="whatsapp" /></Enlace>
            </>
          )}
        />
      </div>

      <Dialogo open={nuevo.abierto} onClose={() => setNuevo((n) => ({ ...n, abierto: false }))} titulo="Nuevo cliente">
        <FormularioCliente
          key={nuevo.vez}
          grupo={grupo}
          existentes={clientes}
          alCancelar={() => setNuevo((n) => ({ ...n, abierto: false }))}
          alGuardar={async (datos) => {
            await alGuardar(datos);
            setNuevo((n) => ({ ...n, abierto: false }));
          }}
        />
      </Dialogo>
      <RegistrarPago cliente={paga} medios={medios} onClose={() => setPaga(null)} alPagar={alPagar} />
    </div>
  );
}
