"use client";
import { useState } from "react";
import { AreaTexto } from "@/components/ui/area-texto";
import { CampoFecha } from "@/components/ui/campo-fecha";
import { CampoTexto } from "@/components/ui/campo-texto";
import { Formulario } from "@/components/ui/formulario";
import { Seleccion } from "@/components/ui/seleccion";
import { useHoy } from "@/lib/fechas";
import type { Atencion } from "@/components/ui/tipos";
import { revisarAtencion } from "@/lib/atencion";
import type { Reserva } from "@/pantallas/lista";

export type DatosReserva = Omit<Reserva, "id">;
type Errores = Partial<Record<keyof DatosReserva, string>>;

type Props = {
  /** Para editar. Sin este valor, el formulario empieza vacío. */
  inicial?: Reserva;
  nombres: { cliente: string; detalle: string };
  /** Las clases, mesas o servicios que se pueden elegir. */
  servicios: string[];
  alGuardar: (datos: DatosReserva) => void | Promise<void>;
  alCancelar?: () => void;
  /** Para reservar a nombre de alguien ya registrado: sus datos vienen puestos. */
  cliente?: { nombre: string; telefono: string; correo?: string };
  /** Lo llena el propio cliente: le habla de "tú" y no muestra el estado. */
  publico?: { atencion: Atencion[]; detalle?: string };
};

export function FormularioReserva({ inicial, nombres, servicios, alGuardar, alCancelar, cliente: conocido, publico }: Props) {
  const hoy = useHoy()?.toString();
  const [d, setD] = useState<DatosReserva>(inicial ?? { cliente: conocido?.nombre ?? "", telefono: conocido?.telefono ?? "", correo: conocido?.correo ?? "", detalle: publico?.detalle ?? "", fecha: "", hora: "", estado: "pendiente", notas: "" });
  const [errores, setErrores] = useState<Errores>({});
  // Al corregir un campo, su error desaparece.
  const poner = (parte: Partial<DatosReserva>) => {
    setD((x) => ({ ...x, ...parte }));
    setErrores((x) => ({ ...x, ...Object.fromEntries(Object.keys(parte).map((k) => [k, undefined])) }));
  };
  const revisar = (nuevos: Errores) => {
    setErrores((x) => ({ ...x, ...nuevos }));
    return !Object.values(nuevos).some(Boolean);
  };
  const cliente = nombres.cliente.toLowerCase();

  return (
    <Formulario
      etiqueta={inicial ? "Editar reserva" : "Nueva reserva"}
      enviar={inicial ? "Guardar cambios" : "Reservar"}
      onCancel={alCancelar}
      onSubmit={() => alGuardar({ ...d, cliente: d.cliente.trim() })}
      secciones={[
        {
          id: "cliente",
          titulo: publico ? "Tus datos" : nombres.cliente,
          descripcion: publico ? "Para confirmarte o avisarte si hay un cambio." : "A quién contactar si hay un cambio.",
          validar: () =>
            revisar({
              cliente: d.cliente.trim() ? undefined : publico ? "Escribe tu nombre." : `Escribe el nombre del ${cliente}.`,
              telefono: (d.telefono ?? "").replace(/\D/g, "").length >= 6 ? undefined : "Escribe un teléfono de 6 cifras o más.",
              correo: !d.correo || /^\S+@\S+\.\S+$/.test(d.correo) ? undefined : "Escribe un correo válido, como ana@correo.com.",
            }),
          campos: (
            <>
              <CampoTexto className="col-span-full" etiqueta="Nombre completo" autoComplete={publico ? "name" : "off"} value={d.cliente} onChange={(e) => poner({ cliente: e.target.value })} error={errores.cliente} />
              <CampoTexto etiqueta="Teléfono" type="tel" autoComplete={publico ? "tel" : "off"} value={d.telefono ?? ""} onChange={(e) => poner({ telefono: e.target.value })} error={errores.telefono} />
              <CampoTexto etiqueta="Correo (opcional)" type="email" autoComplete={publico ? "email" : "off"} value={d.correo ?? ""} onChange={(e) => poner({ correo: e.target.value })} error={errores.correo} />
            </>
          ),
        },
        {
          id: "cuando",
          titulo: `${nombres.detalle} y horario`,
          validar: () =>
            revisar({
              detalle: d.detalle ? undefined : "Elige una opción.",
              fecha: d.fecha ? undefined : "Elige un día.",
              hora: d.hora ? undefined : "Escribe la hora.",
              ...(publico && d.fecha && d.hora ? revisarAtencion(publico.atencion, d.fecha, d.hora) : {}),
            }),
          campos: (
            <>
              <Seleccion className="col-span-full" etiqueta={nombres.detalle} opciones={servicios.map((s) => ({ valor: s, texto: s }))} value={d.detalle} onChange={(v) => poner({ detalle: v })} error={errores.detalle} />
              <CampoFecha className="col-span-full" etiqueta="Día" min={inicial ? undefined : hoy} value={d.fecha || null} onChange={(f) => poner({ fecha: f ?? "" })} error={errores.fecha} />
              <CampoTexto etiqueta="Hora" type="time" value={d.hora} onChange={(e) => poner({ hora: e.target.value })} error={errores.hora} />
              {!publico && <Seleccion
                etiqueta="Estado"
                opciones={[{ valor: "pendiente", texto: "Pendiente" }, { valor: "confirmada", texto: "Confirmada" }, { valor: "cancelada", texto: "Cancelada" }]}
                value={d.estado}
                onChange={(v) => poner({ estado: v as Reserva["estado"] })}
              />}
            </>
          ),
        },
        {
          id: "notas",
          titulo: "Notas",
          campos: <AreaTexto className="col-span-full" etiqueta="Algo que debamos saber (opcional)" placeholder="Alergias, lesiones, celebraciones..." value={d.notas ?? ""} onChange={(e) => poner({ notas: e.target.value })} />,
        },
      ]}
    />
  );
}
