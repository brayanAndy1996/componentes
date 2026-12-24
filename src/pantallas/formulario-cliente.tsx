"use client";
import { useState } from "react";
import { AreaTexto } from "@/components/ui/area-texto";
import { CampoTexto } from "@/components/ui/campo-texto";
import { Formulario } from "@/components/ui/formulario";
import { Seleccion } from "@/components/ui/seleccion";
import { mismoTelefono } from "@/lib/contacto";
import type { Cliente } from "@/pantallas/clientes";

export type DatosCliente = Pick<Cliente, "nombre" | "telefono" | "correo" | "grupo" | "notas">;

type Props = {
  /** Para editar. Sin este valor, el formulario empieza vacío. */
  inicial?: Cliente;
  /** Cómo se clasifican: { nombre: "Plan", opciones: ["Mensualidad", "Clase suelta"] } */
  grupo: { nombre: string; opciones: string[] };
  /** Los que ya existen, para no registrar dos veces a la misma persona. */
  existentes: Pick<Cliente, "id" | "nombre" | "telefono">[];
  alGuardar: (datos: DatosCliente) => void | Promise<void>;
  alCancelar?: () => void;
};

export function FormularioCliente({ inicial, grupo, existentes, alGuardar, alCancelar }: Props) {
  const [d, setD] = useState<DatosCliente>({ nombre: inicial?.nombre ?? "", telefono: inicial?.telefono ?? "", correo: inicial?.correo ?? "", grupo: inicial?.grupo ?? "", notas: inicial?.notas ?? "" });
  const [errores, setErrores] = useState<Partial<Record<keyof DatosCliente, string>>>({});
  const [error, setError] = useState<string>();
  const poner = (campo: keyof DatosCliente) => (valor: string) => {
    setD((x) => ({ ...x, [campo]: valor }));
    setErrores((x) => ({ ...x, [campo]: undefined }));
  };

  return (
    <Formulario
      etiqueta={inicial ? "Editar cliente" : "Nuevo cliente"}
      enviar={inicial ? "Guardar cambios" : "Guardar cliente"}
      onCancel={alCancelar}
      error={error}
      onSubmit={async () => {
        setError(undefined);
        try {
          await alGuardar({ ...d, nombre: d.nombre.trim() });
        } catch {
          setError("No se pudo guardar. Tus datos siguen aquí: intenta de nuevo.");
        }
      }}
      secciones={[
        {
          id: "datos",
          titulo: "Datos",
          validar: () => {
            const repetido = existentes.find((c) => c.id !== inicial?.id && mismoTelefono(c.telefono, d.telefono));
            const nuevos = {
              nombre: d.nombre.trim() ? undefined : "Escribe el nombre.",
              telefono: d.telefono.replace(/\D/g, "").length < 6 ? "Escribe un teléfono de 6 cifras o más." : repetido && `Ese teléfono ya es de ${repetido.nombre}.`,
              correo: !d.correo || /^\S+@\S+\.\S+$/.test(d.correo) ? undefined : "Escribe un correo válido, como ana@correo.com.",
            };
            setErrores(nuevos);
            return !Object.values(nuevos).some(Boolean);
          },
          campos: (
            <>
              <CampoTexto className="col-span-full" etiqueta="Nombre completo" autoComplete="off" value={d.nombre} onChange={(e) => poner("nombre")(e.target.value)} error={errores.nombre} />
              <CampoTexto etiqueta="Teléfono" type="tel" autoComplete="off" value={d.telefono} onChange={(e) => poner("telefono")(e.target.value)} error={errores.telefono} />
              <CampoTexto etiqueta="Correo (opcional)" type="email" autoComplete="off" value={d.correo} onChange={(e) => poner("correo")(e.target.value)} error={errores.correo} />
              <Seleccion className="col-span-full" etiqueta={`${grupo.nombre} (opcional)`} opciones={grupo.opciones.map((o) => ({ valor: o, texto: o }))} value={d.grupo ?? ""} onChange={poner("grupo")} />
              <AreaTexto className="col-span-full" etiqueta="Notas (opcional)" placeholder="Alergias, lesiones, preferencias..." value={d.notas} onChange={(e) => poner("notas")(e.target.value)} />
            </>
          ),
        },
      ]}
    />
  );
}
