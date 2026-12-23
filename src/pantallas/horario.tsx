"use client";
import { useState } from "react";
import { Boton } from "@/components/ui/boton";
import { Dialogo } from "@/components/ui/dialogo";
import { Horario } from "@/components/ui/horario";
import { Icono } from "@/components/ui/iconos";
import { COLORES_TURNO, Cupos, horas } from "@/components/ui/partes-horario";
import type { Turno } from "@/components/ui/tipos";
import { cx } from "@/lib/cx";
import { textoFecha, useHoy } from "@/lib/fechas";
import { type DatosTurno, FormularioTurno } from "@/pantallas/formulario-turno";

/** Un turno que además pertenece a un grupo (un nivel, un área, un profesor). */
export type TurnoDeGrupo = Turno & { grupo: string };

type Props = {
  titulo?: string;
  /** Los textos para crear y editar: "Nueva clase", "Editar clase"... */
  textos: { crear: string; editar: string };
  turnos: TurnoDeGrupo[];
  /** Guarda un turno: nuevo si no hay id, o los cambios de uno existente. */
  alGuardar: (datos: DatosTurno, id?: string) => void | Promise<void>;
};

export function PantallaHorario({ titulo = "Horario", textos, turnos, alGuardar }: Props) {
  const hoy = useHoy()?.toString();
  const [vista, setVista] = useState<string | null>(null);
  const [grupo, setGrupo] = useState<string | null>(null);
  const [idElegido, setIdElegido] = useState<string | null>(null);
  const [ventana, setVentana] = useState<{ abierta: boolean; turno?: TurnoDeGrupo; vez: number }>({ abierta: false, vez: 0 });
  const abrir = (turno?: TurnoDeGrupo) => setVentana((v) => ({ abierta: true, turno, vez: v.vez + 1 }));
  const cerrar = () => setVentana((v) => ({ ...v, abierta: false }));
  const fecha = vista ?? hoy;
  const grupos = [...new Map(turnos.map((t) => [t.grupo, t.color ?? "primario"]))];
  const visibles = grupo ? turnos.filter((t) => t.grupo === grupo) : turnos;
  const elegido = visibles.find((t) => t.id === idElegido);

  return (
    <div className="mx-auto flex max-w-6xl flex-col gap-6 px-4 py-8 sm:px-6">
      <div className="flex flex-wrap items-end justify-between gap-4">
        <h1 className="titulo text-[calc(2.25rem*var(--escala-titulo))]">{titulo}</h1>
        <Boton icono={<Icono de="mas" />} onClick={() => abrir()}>{textos.crear}</Boton>
      </div>

      <div role="group" aria-label="Mostrar" className="-mx-4 flex gap-2 overflow-x-auto px-4 py-1 sm:mx-0 sm:flex-wrap sm:px-0">
        {[["Todos", null] as const, ...grupos].map(([nombre, color]) => (
          <button
            key={nombre}
            type="button"
            aria-pressed={grupo === (color ? nombre : null)}
            onClick={() => setGrupo(color ? nombre : null)}
            className="borde foco inline-flex h-10 shrink-0 cursor-pointer items-center gap-2 rounded-pastilla bg-superficie px-4 text-sm font-semibold text-texto hover:border-primario-texto aria-pressed:border-texto aria-pressed:bg-texto aria-pressed:text-fondo"
          >
            {color && <span aria-hidden="true" className={cx("size-2.5 rounded-full border border-current", COLORES_TURNO[color])} style={{ background: "currentColor" }} />}
            {nombre}
          </button>
        ))}
      </div>

      {fecha ? (
        <Horario etiqueta={titulo} fecha={fecha} onFecha={(f) => { setVista(f); setIdElegido(null); }} turnos={visibles} elegido={idElegido} alElegir={(t) => setIdElegido(t.id === idElegido ? null : t.id)} />
      ) : (
        <div className="min-h-dvh" />
      )}

      <div aria-live="polite" className="pointer-events-none sticky bottom-[calc(var(--menu-inferior,0px)+1rem)] z-5 flex justify-center">
        {elegido && (
          <div className="borde pointer-events-auto flex w-full max-w-2xl flex-wrap items-center gap-x-6 gap-y-3 rounded-[min(var(--radio-tarjeta),20px)] bg-superficie p-4 shadow-flotante">
            <div className="min-w-0 flex-[1_1_14rem]">
              <p className="text-lg leading-tight font-bold">{elegido.titulo}</p>
              <p className="mt-1 text-sm text-texto-suave">
                <span className="inline-block first-letter:uppercase">{textoFecha(elegido.fecha, { weekday: "long", day: "numeric", month: "long" })}</span>, {horas(elegido)}
                {elegido.detalle && <><br />{elegido.detalle}</>}
              </p>
            </div>
            {elegido.cupos && <Cupos cupos={elegido.cupos} className="w-32" />}
            <div className="flex items-center gap-1">
              <Boton tamano="sm" variante="terciario" icono={<Icono de="editar" className="size-4" />} onClick={() => abrir(elegido)}>Editar</Boton>
              <button type="button" aria-label="Cerrar detalle" onClick={() => setIdElegido(null)} className="foco grid size-10 cursor-pointer place-items-center rounded-control text-texto-suave hover:bg-superficie-2 hover:text-texto"><Icono de="cerrar" /></button>
            </div>
          </div>
        )}
      </div>

      <Dialogo open={ventana.abierta} onClose={cerrar} titulo={ventana.turno ? textos.editar : textos.crear}>
        <FormularioTurno
          key={ventana.vez}
          inicial={ventana.turno}
          fecha={fecha ?? ""}
          grupos={grupos.map(([nombre]) => nombre)}
          enviar={ventana.turno ? "Guardar cambios" : "Agregar"}
          alCancelar={cerrar}
          alGuardar={async (datos) => {
            await alGuardar(datos, ventana.turno?.id);
            setVista(datos.fecha); // muestra la semana donde quedó
            setGrupo(null);
            cerrar();
          }}
        />
      </Dialogo>
    </div>
  );
}
