"use client";
import { useState } from "react";
import { AreaTexto } from "@/components/ui/area-texto";
import { Enlace } from "@/components/ui/base-boton";
import { Boton } from "@/components/ui/boton";
import { Dialogo } from "@/components/ui/dialogo";
import { Estado } from "@/components/ui/estado";
import { type Evento, Historial } from "@/components/ui/historial";
import { Icono } from "@/components/ui/iconos";
import { Perfil } from "@/components/ui/perfil";
import { Pestanas } from "@/components/ui/pestanas";
import { Tabla } from "@/components/ui/tabla";
import type { MedioPago } from "@/components/ui/tipos";
import { enlaceTelefono, enlaceWhatsapp } from "@/lib/contacto";
import { dinero, redondear } from "@/lib/dinero";
import { textoFecha, useHoy } from "@/lib/fechas";
import { type Cliente, recordatorio } from "@/pantallas/clientes";
import { type DatosCliente, FormularioCliente } from "@/pantallas/formulario-cliente";
import { type DatosReserva, FormularioReserva } from "@/pantallas/formulario-reserva";
import { ESTADOS, type Reserva } from "@/pantallas/lista";
import { type Pago, RegistrarPago } from "@/pantallas/registrar-pago";

/** Algo que se cobró o se pagó. `monto` es positivo si suma a la deuda y negativo si la baja. */
export type Movimiento = { id: string; fecha: string; concepto: string; monto: number };

type Props = {
  marca: string;
  cliente: Cliente;
  /** Las de este cliente, pasadas y por venir. */
  reservas: Reserva[];
  /** En el orden en que pasaron: así el saldo sale bien si hay varios el mismo día. */
  movimientos: Movimiento[];
  grupo: { nombre: string; opciones: string[] };
  existentes: Pick<Cliente, "id" | "nombre" | "telefono">[];
  medios: MedioPago[];
  /** Para el formulario de reserva. */
  nombres: { cliente: string; detalle: string };
  servicios: string[];
  volver?: string;
  alGuardar: (datos: Partial<DatosCliente>) => void | Promise<void>;
  alReservar: (datos: DatosReserva) => void | Promise<void>;
  alPagar: (clienteId: string, pago: Pago) => void | Promise<void>;
};

export function PantallaCliente({ marca, cliente: c, reservas, movimientos, grupo, existentes, medios, nombres, servicios, volver = "/clientes", alGuardar, alReservar, alPagar }: Props) {
  const hoy = useHoy()?.toString();
  const [ventana, setVentana] = useState<{ tipo: "editar" | "reservar" | "pagar" | null; vez: number }>({ tipo: null, vez: 0 });
  const abrir = (tipo: "editar" | "reservar" | "pagar") => setVentana((v) => ({ tipo, vez: v.vez + 1 }));
  const cerrar = () => setVentana((v) => ({ ...v, tipo: null }));

  const orden = (a: Reserva, b: Reserva) => `${a.fecha}${a.hora}`.localeCompare(`${b.fecha}${b.hora}`);
  const evento = (r: Reserva): Evento => ({ id: r.id, fecha: r.fecha, hora: r.hora, titulo: r.detalle, detalle: r.notas, icono: <Icono de={r.estado === "cancelada" ? "calendario-cancelar" : "calendario"} />, extra: (r.estado !== "confirmada" || (hoy && r.fecha >= hoy)) && <Estado tono={ESTADOS[r.estado].tono}>{ESTADOS[r.estado].texto}</Estado> });
  const proximas = hoy ? reservas.filter((r) => r.fecha >= hoy).sort(orden) : [];
  const pasadas = hoy ? reservas.filter((r) => r.fecha < hoy).sort(orden).reverse() : [];

  // Cuánto debía después de cada movimiento. Se suma del más viejo al más nuevo y se muestra al revés.
  let saldo = 0;
  const cuenta = [...movimientos].sort((a, b) => a.fecha.localeCompare(b.fecha)).map((m) => ({ ...m, saldo: (saldo = redondear(saldo + m.monto)) })).reverse();

  return (
    <div className="mx-auto flex max-w-6xl flex-col gap-5 px-4 py-6 sm:px-6">
      <Enlace href={volver} className="foco -ml-1 inline-flex min-h-10 items-center gap-1 self-start rounded-control pr-3 text-[0.9375rem] font-semibold text-primario-texto hover:underline"><Icono de="izquierda" /> Clientes</Enlace>
      <Perfil
        nombre={c.nombre}
        detalle={c.grupo}
        estado={c.debe ? <Estado tono="peligro">Debe {dinero(c.debe)}</Estado> : <Estado tono="exito">Al día</Estado>}
        cifras={[
          { id: "proximas", titulo: "Reservas próximas", valor: String(proximas.filter((r) => r.estado !== "cancelada").length) },
          { id: "visitas", titulo: "Visitas", valor: String(pasadas.filter((r) => r.estado !== "cancelada").length) },
        ]}
        datos={[
          { id: "telefono", titulo: "Teléfono", valor: c.telefono, href: enlaceTelefono(c.telefono), icono: <Icono de="telefono" /> },
          ...(c.correo ? [{ id: "correo", titulo: "Correo", valor: c.correo, href: `mailto:${c.correo}`, icono: <Icono de="correo" /> }] : []),
          { id: "desde", titulo: "Cliente desde", valor: textoFecha(c.desde, { month: "long", year: "numeric" }), icono: <Icono de="calendario" /> },
        ]}
        acciones={
          <>
            {c.debe > 0 ? <Boton icono={<Icono de="efectivo" />} onClick={() => abrir("pagar")}>Registrar pago</Boton> : <Boton icono={<Icono de="calendario-mas" />} onClick={() => abrir("reservar")}>Nueva reserva</Boton>}
            <Boton variante="terciario" icono={<Icono de="whatsapp" />} href={enlaceWhatsapp(c.telefono, c.debe ? recordatorio(c, marca) : `Hola, ${c.nombre}.`)}>WhatsApp</Boton>
            <Boton variante="terciario" icono={<Icono de="editar" />} onClick={() => abrir("editar")}>Editar</Boton>
          </>
        }
      >
        <Pestanas
          etiqueta={`Información de ${c.nombre}`}
          pestanas={[
            {
              id: "reservas",
              texto: "Reservas",
              cuantos: proximas.length,
              contenido: (
                <div className="flex flex-col items-start gap-6 *:w-full">
                  <Historial vacio="Todavía no tiene reservas." grupos={[{ id: "proximas", titulo: "Próximas", eventos: proximas.map(evento) }, { id: "pasadas", titulo: "Anteriores", eventos: pasadas.map(evento) }]} />
                  {c.debe > 0 && <Boton variante="terciario" icono={<Icono de="calendario-mas" />} className="w-auto! self-start" onClick={() => abrir("reservar")}>Nueva reserva</Boton>}
                </div>
              ),
            },
            {
              id: "cuenta",
              texto: "Cuenta",
              contenido: (
                <Tabla
                  etiqueta={`Cuenta de ${c.nombre}`}
                  filas={cuenta}
                  idDe={(m) => m.id}
                  porPagina={8}
                  vacio="Todavía no hay cobros ni pagos."
                  columnas={[
                    { id: "concepto", titulo: "Concepto", valor: (m) => m.concepto, principal: true },
                    { id: "monto", titulo: "Monto", valor: (m) => m.monto, celda: (m) => (m.monto < 0 ? <span className="font-semibold text-exito">− {dinero(-m.monto)}</span> : dinero(m.monto)), numerica: true },
                    { id: "fecha", titulo: "Fecha", valor: (m) => m.fecha, celda: (m) => textoFecha(m.fecha, { day: "numeric", month: "short", year: "numeric" }) },
                    { id: "saldo", titulo: "Saldo", valor: (m) => m.saldo, celda: (m) => dinero(m.saldo), numerica: true },
                  ]}
                />
              ),
            },
            { id: "notas", texto: "Notas", contenido: <Notas key={c.id} notas={c.notas ?? ""} alGuardar={(notas) => alGuardar({ notas })} /> },
          ]}
        />
      </Perfil>

      <Dialogo open={ventana.tipo === "editar"} onClose={cerrar} titulo="Editar cliente">
        <FormularioCliente key={ventana.vez} inicial={c} grupo={grupo} existentes={existentes} alCancelar={cerrar} alGuardar={async (datos) => { await alGuardar(datos); cerrar(); }} />
      </Dialogo>
      <Dialogo open={ventana.tipo === "reservar"} onClose={cerrar} titulo="Nueva reserva">
        <FormularioReserva key={ventana.vez} cliente={c} nombres={nombres} servicios={servicios} alCancelar={cerrar} alGuardar={async (datos) => { await alReservar(datos); cerrar(); }} />
      </Dialogo>
      <RegistrarPago cliente={ventana.tipo === "pagar" ? c : null} medios={medios} onClose={cerrar} alPagar={alPagar} />
    </div>
  );
}

function Notas({ notas, alGuardar }: { notas: string; alGuardar: (notas: string) => void | Promise<void> }) {
  const [texto, setTexto] = useState(notas);
  const [estado, setEstado] = useState<"" | "guardando" | "guardadas" | "error">("");
  return (
    <form
      className="flex flex-col items-start gap-4"
      onSubmit={async (e) => {
        e.preventDefault();
        setEstado("guardando");
        try {
          await alGuardar(texto.trim());
          setEstado("guardadas");
        } catch {
          setEstado("error");
        }
      }}
    >
      <AreaTexto className="w-full" etiqueta="Lo que el equipo debe saber" rows={5} placeholder="Alergias, lesiones, preferencias..." value={texto} onChange={(e) => { setTexto(e.target.value); setEstado(""); }} error={estado === "error" ? "No se pudieron guardar. Intenta de nuevo." : undefined} />
      <div className="flex flex-wrap items-center gap-4">
        <Boton type="submit" cargando={estado === "guardando"} disabled={texto.trim() === notas}>Guardar notas</Boton>
        <p role="status" className="text-sm font-medium text-exito">{estado === "guardadas" && "Notas guardadas"}</p>
      </div>
    </form>
  );
}
