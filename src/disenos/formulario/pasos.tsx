"use client";
import { type FormEvent, useRef, useState } from "react";
import { flushSync } from "react-dom";
import { Boton } from "@/components/ui/boton";
import { Icono } from "@/components/ui/iconos";
import { claseCampos, clasePie, ErrorGeneral } from "@/components/ui/partes-formulario";
import type { FormularioProps } from "@/components/ui/tipos";
import { cx } from "@/lib/cx";
import { useFormulario } from "@/lib/use-formulario";

/* Pasos: una sección a la vez. No deja avanzar si falta algo. */
export function Formulario({ etiqueta, secciones, onSubmit, enviar, onCancel, error }: FormularioProps) {
  const f = useFormulario({ secciones, onSubmit });
  const [paso, setPaso] = useState(0);
  const titulo = useRef<HTMLParagraphElement>(null);
  const ultimo = paso === secciones.length - 1;

  function irA(destino: number) {
    flushSync(() => setPaso(destino));
    titulo.current?.focus(); // para que se lea el paso nuevo y se siga desde ahí
  }

  function continuar(e: FormEvent) {
    if (ultimo) return f.enviar(e, setPaso);
    e.preventDefault();
    e.stopPropagation();
    if (f.revisar([secciones[paso]]) >= 0) f.enfocarError();
    else irA(paso + 1);
  }

  return (
    <form ref={f.formulario} noValidate aria-label={etiqueta} onSubmit={continuar} className="@container font-texto text-texto">
      <div className="flex flex-col gap-7">
        <ol className="flex gap-2">
          {secciones.map((s, i) => (
            <li key={s.id} aria-current={i === paso ? "step" : undefined} className="flex min-w-0 flex-1 flex-col gap-2">
              <span aria-hidden="true" className={cx("h-1.5 rounded-pastilla transition-colors", i <= paso ? "bg-primario" : "bg-[color-mix(in_oklab,var(--texto)_16%,transparent)]")} />
              <span className={cx("flex items-center gap-1.5 text-sm @max-md:sr-only", i === paso ? "font-bold" : "text-texto-suave")}>
                {i < paso && <Icono de="check" className="size-4 text-primario-texto" />}
                <span className="truncate">{s.titulo}</span>
                <span className="sr-only">{i < paso ? "(listo)" : ""}</span>
              </span>
            </li>
          ))}
        </ol>

        {secciones.map((s, i) => (
          // Los otros pasos siguen en la página, ocultos: así no se pierde lo escrito.
          <fieldset key={s.id} hidden={i !== paso} aria-labelledby={`${s.id}-paso`} className="min-w-0">
            <p id={`${s.id}-paso`} ref={i === paso ? titulo : undefined} tabIndex={-1} className="outline-none">
              <span className="block text-sm text-texto-suave">Paso {i + 1} de {secciones.length}</span>
              <span className="titulo mt-1 block text-2xl">{s.titulo}</span>
            </p>
            {s.descripcion && <p className="mt-2 text-sm text-texto-suave">{s.descripcion}</p>}
            <div className={cx(claseCampos, "mt-5")}>{s.campos}</div>
          </fieldset>
        ))}

        <ErrorGeneral>{error}</ErrorGeneral>
        <div className={cx(clasePie, "flex justify-between gap-2.5")}>
          {paso > 0 ? <Boton variante="terciario" onClick={() => irA(paso - 1)}>Anterior</Boton> : onCancel ? <Boton variante="fantasma" onClick={onCancel}>Cancelar</Boton> : <span />}
          <Boton type="submit" cargando={f.enviando}>{ultimo ? enviar : "Siguiente"}</Boton>
        </div>
      </div>
    </form>
  );
}
