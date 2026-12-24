"use client";
import { useState } from "react";
import { CampoFecha } from "@/components/ui/campo-fecha";
import { CampoTexto } from "@/components/ui/campo-texto";
import { Formulario } from "@/components/ui/formulario";
import { Seleccion } from "@/components/ui/seleccion";
import type { TurnoDeGrupo } from "@/pantallas/horario";

export type DatosTurno = Omit<TurnoDeGrupo, "id" | "color">;
type Campos = "titulo" | "grupo" | "fecha" | "inicio" | "fin" | "cupos";

type Props = {
  inicial?: TurnoDeGrupo;
  /** Día propuesto al crear uno nuevo. */
  fecha: string;
  grupos: string[];
  enviar: string;
  alGuardar: (datos: DatosTurno) => void | Promise<void>;
  alCancelar?: () => void;
};

export function FormularioTurno({ inicial, fecha, grupos, enviar, alGuardar, alCancelar }: Props) {
  const [d, setD] = useState({
    titulo: inicial?.titulo ?? "",
    grupo: inicial?.grupo ?? "",
    detalle: inicial?.detalle ?? "",
    fecha: inicial?.fecha ?? fecha,
    inicio: inicial?.inicio ?? "",
    fin: inicial?.fin ?? "",
    cupos: String(inicial?.cupos?.total ?? ""),
  });
  const [errores, setErrores] = useState<Partial<Record<Campos, string>>>({});
  const poner = (parte: Partial<typeof d>) => {
    setD((x) => ({ ...x, ...parte }));
    setErrores((x) => ({ ...x, ...Object.fromEntries(Object.keys(parte).map((k) => [k, undefined])) }));
  };
  const revisar = (nuevos: typeof errores) => {
    setErrores((x) => ({ ...x, ...nuevos }));
    return !Object.values(nuevos).some(Boolean);
  };
  const usados = inicial?.cupos?.usados ?? 0;

  return (
    <Formulario
      etiqueta={enviar}
      enviar={enviar}
      onCancel={alCancelar}
      onSubmit={() => alGuardar({ titulo: d.titulo.trim(), grupo: d.grupo, detalle: d.detalle.trim() || undefined, fecha: d.fecha, inicio: d.inicio, fin: d.fin, cupos: d.cupos ? { usados, total: Number(d.cupos) } : undefined })}
      secciones={[
        {
          id: "que",
          titulo: "Qué es",
          validar: () => revisar({ titulo: d.titulo.trim() ? undefined : "Escribe un nombre.", grupo: d.grupo ? undefined : "Elige un grupo." }),
          campos: (
            <>
              <CampoTexto className="col-span-full" etiqueta="Nombre" autoComplete="off" value={d.titulo} onChange={(e) => poner({ titulo: e.target.value })} error={errores.titulo} />
              <Seleccion etiqueta="Grupo" opciones={grupos.map((g) => ({ valor: g, texto: g }))} value={d.grupo} onChange={(grupo) => poner({ grupo })} error={errores.grupo} />
              <CampoTexto etiqueta="Encargado (opcional)" autoComplete="off" value={d.detalle} onChange={(e) => poner({ detalle: e.target.value })} />
            </>
          ),
        },
        {
          id: "cuando",
          titulo: "Cuándo",
          validar: () =>
            revisar({
              fecha: d.fecha ? undefined : "Elige un día.",
              inicio: d.inicio ? undefined : "Escribe a qué hora empieza.",
              fin: !d.fin ? "Escribe a qué hora termina." : d.inicio && d.fin <= d.inicio ? "Debe terminar después de empezar." : undefined,
              cupos: d.cupos && Number(d.cupos) < Math.max(1, usados) ? (usados ? `Ya hay ${usados} inscritos.` : "Debe ser 1 o más.") : undefined,
            }),
          campos: (
            <>
              <CampoFecha className="col-span-full" etiqueta="Día" value={d.fecha || null} onChange={(f) => poner({ fecha: f ?? "" })} error={errores.fecha} />
              <CampoTexto etiqueta="Empieza" type="time" value={d.inicio} onChange={(e) => poner({ inicio: e.target.value })} error={errores.inicio} />
              <CampoTexto etiqueta="Termina" type="time" value={d.fin} onChange={(e) => poner({ fin: e.target.value })} error={errores.fin} />
              <CampoTexto etiqueta="Cupos (opcional)" type="number" min={1} inputMode="numeric" value={d.cupos} onChange={(e) => poner({ cupos: e.target.value })} error={errores.cupos} />
            </>
          ),
        },
      ]}
    />
  );
}
