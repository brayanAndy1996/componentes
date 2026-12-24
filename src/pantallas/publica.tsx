"use client";
import { type ReactNode, useState } from "react";
import { Boton } from "@/components/ui/boton";
import { Dialogo } from "@/components/ui/dialogo";
import { AbiertoAhora } from "@/components/ui/partes-publicas";
import { Portada } from "@/components/ui/portada";
import { Precios } from "@/components/ui/precios";
import { Servicios } from "@/components/ui/servicios";
import type { Plan, PreciosProps, ServiciosProps, VisitaProps } from "@/components/ui/tipos";
import { Visita } from "@/components/ui/visita";
import { textoFecha } from "@/lib/fechas";
import { type DatosReserva, FormularioReserva } from "@/pantallas/formulario-reserva";
import { MarcoPublico } from "@/pantallas/marco-publico";

/** `enlace` es el nombre corto de la sección en el menú. */
type EnMenu = { enlace: string };
export type NegocioPublico = {
  /** Lo que dice el botón: "Reservar mesa" */
  reservar: string;
  portada: { titulo: string; texto: string };
  servicios: Omit<ServiciosProps, "id"> & EnMenu;
  /** `reserva` es la opción que queda elegida en el formulario. */
  precios?: Omit<PreciosProps, "id" | "planes"> & EnMenu & { planes: (Omit<Plan, "accion"> & { reserva?: string })[] };
  visita: Omit<VisitaProps, "id"> & EnMenu;
};

type Props = {
  marca: string;
  imagen: ReactNode;
  negocio: NegocioPublico;
  /** Para el formulario de reserva. */
  nombres: { cliente: string; detalle: string };
  opciones: string[];
  alReservar: (datos: DatosReserva) => void | Promise<void>;
  /** Dirección del acceso para el equipo. */
  ingreso?: string;
};

export function PantallaPublica({ marca, imagen, negocio, nombres, opciones, alReservar, ingreso }: Props) {
  const { portada, servicios, precios, visita } = negocio;
  const [ventana, setVentana] = useState<{ abierta: boolean; detalle?: string; vez: number; hecha?: DatosReserva }>({ abierta: false, vez: 0 });
  const reservar = (detalle?: string) => setVentana((v) => ({ abierta: true, detalle, vez: v.vez + 1 }));
  const cerrar = () => setVentana((v) => ({ ...v, abierta: false }));
  const principal = { texto: negocio.reservar, onClick: () => reservar() };
  const { hecha } = ventana;

  return (
    <MarcoPublico
      marca={marca}
      enlaces={[{ texto: servicios.enlace, href: "#servicios" }, ...(precios ? [{ texto: precios.enlace, href: "#precios" }] : []), { texto: visita.enlace, href: "#visita" }]}
      principal={{ ...principal, texto: "Reservar" }}
      ingreso={ingreso}
      pie={<p>{visita.direccion}. Teléfono {visita.telefono}.</p>}
    >
      <Portada
        id="inicio"
        {...portada}
        imagen={imagen}
        aviso={<AbiertoAhora atencion={visita.atencion} className="text-primario-texto" />}
        principal={principal}
        secundaria={{ texto: `Ver ${servicios.enlace.toLowerCase()}`, href: "#servicios" }}
      />
      <Servicios id="servicios" {...sinEnlace(servicios)} />
      {precios && <Precios id="precios" {...sinEnlace(precios)} planes={precios.planes.map(({ reserva, ...p }) => ({ ...p, accion: { texto: "Reservar", onClick: () => reservar(reserva) } }))} />}
      <Visita id="visita" {...sinEnlace(visita)} />

      <Dialogo
        open={ventana.abierta}
        onClose={cerrar}
        titulo={hecha ? "Recibimos tu reserva" : negocio.reservar}
        acciones={hecha && <Boton onClick={cerrar}>Entendido</Boton>}
      >
        {hecha ? (
          <div role="status" className="flex flex-col gap-3 pb-2">
            <p className="text-2xl leading-snug font-semibold">{textoFecha(hecha.fecha, { weekday: "long", day: "numeric", month: "long" })}, {hecha.hora}</p>
            <p>{hecha.detalle}, a nombre de {hecha.cliente}.</p>
            <p className="text-texto-suave">Te llamaremos al {hecha.telefono} para confirmarla.</p>
          </div>
        ) : (
          <FormularioReserva
            key={ventana.vez}
            nombres={nombres}
            servicios={opciones}
            publico={{ atencion: visita.atencion, detalle: ventana.detalle }}
            alCancelar={cerrar}
            alGuardar={async (datos) => {
              await alReservar(datos);
              setVentana((v) => ({ ...v, hecha: datos }));
            }}
          />
        )}
      </Dialogo>
    </MarcoPublico>
  );
}

const sinEnlace = <T extends EnMenu>({ enlace: _, ...resto }: T) => resto;
