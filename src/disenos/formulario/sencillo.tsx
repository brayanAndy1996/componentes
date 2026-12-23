"use client";
import { Boton } from "@/components/ui/boton";
import { claseBotones, claseCampos, ErrorGeneral } from "@/components/ui/partes-formulario";
import type { FormularioProps } from "@/components/ui/tipos";
import { useFormulario } from "@/lib/use-formulario";

/* Sencillo: todo seguido, de arriba a abajo. */
export function Formulario({ etiqueta, secciones, onSubmit, enviar, onCancel, error }: FormularioProps) {
  const f = useFormulario({ secciones, onSubmit });
  return (
    <form ref={f.formulario} noValidate aria-label={etiqueta} onSubmit={f.enviar} className="@container font-texto text-texto">
      <div className="flex flex-col gap-8">
        {secciones.map((s) => (
          <fieldset key={s.id} className="min-w-0">
            {secciones.length > 1 && <legend className="mb-4 text-lg font-bold">{s.titulo}</legend>}
            {s.descripcion && <p className="-mt-3 mb-4 text-sm text-texto-suave">{s.descripcion}</p>}
            <div className={claseCampos}>{s.campos}</div>
          </fieldset>
        ))}
        <ErrorGeneral>{error}</ErrorGeneral>
        <div className={claseBotones}>
          {onCancel && <Boton variante="terciario" onClick={onCancel}>Cancelar</Boton>}
          <Boton type="submit" cargando={f.enviando}>{enviar}</Boton>
        </div>
      </div>
    </form>
  );
}
