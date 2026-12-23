"use client";
import { Boton } from "@/components/ui/boton";
import { claseBotones, claseCampos, ErrorGeneral } from "@/components/ui/partes-formulario";
import type { FormularioProps } from "@/components/ui/tipos";
import { useFormulario } from "@/lib/use-formulario";

/* Secciones: cada tema en su bloque, con su explicación al lado. */
export function Formulario({ etiqueta, secciones, onSubmit, enviar, onCancel, error }: FormularioProps) {
  const f = useFormulario({ secciones, onSubmit });
  return (
    <form ref={f.formulario} noValidate aria-label={etiqueta} onSubmit={f.enviar} className="@container font-texto text-texto">
      <div className="flex flex-col gap-[var(--seccion-espacio,1.25rem)]">
        {secciones.map((s) => (
          <fieldset key={s.id} aria-labelledby={`${s.id}-titulo`} className="borde min-w-0 rounded-[min(var(--radio-tarjeta),24px)] border-[length:var(--seccion-borde,var(--grosor))] bg-superficie p-[var(--seccion-relleno,1.25rem)] @3xl:p-7">
            <div className="grid grid-cols-[minmax(0,1fr)] gap-x-10 gap-y-5 @3xl:grid-cols-[15rem_minmax(0,1fr)]">
              <div>
                <p id={`${s.id}-titulo`} className="titulo text-xl">{s.titulo}</p>
                {s.descripcion && <p className="mt-2 text-sm text-texto-suave">{s.descripcion}</p>}
              </div>
              <div className={claseCampos}>{s.campos}</div>
            </div>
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
