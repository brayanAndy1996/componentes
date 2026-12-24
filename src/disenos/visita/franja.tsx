import { Boton } from "@/components/ui/boton";
import { Enlace } from "@/components/ui/base-boton";
import { Icono } from "@/components/ui/iconos";
import { AbiertoAhora, INVERTIDO, SOBRE_PRIMARIO } from "@/components/ui/partes-publicas";
import type { VisitaProps } from "@/components/ui/tipos";
import { agruparAtencion } from "@/lib/atencion";
import { enlaceTelefono, enlaceWhatsapp } from "@/lib/contacto";
import { cx } from "@/lib/cx";

/* Franja: todo en una banda del color de la marca, de lado a lado. */
export function Visita({ id, titulo, texto, direccion, referencia, mapa, telefono, whatsapp, correo, atencion }: VisitaProps) {
  const enlace = "foco rounded-sm underline decoration-1 underline-offset-4 hover:decoration-2";
  return (
    <section id={id} aria-label={titulo} className={cx("@container scroll-mt-16 font-texto", SOBRE_PRIMARIO)}>
      <div className={cx("mx-auto grid max-w-6xl px-4 py-16 @lg:px-6 @4xl:py-20 grid-cols-[minmax(0,1fr)] gap-x-12 gap-y-12 @3xl:grid-cols-[minmax(0,1.3fr)_minmax(0,1fr)]", INVERTIDO)}>
        <div className="flex flex-col items-start gap-6">
          <h2 className="titulo text-[calc(clamp(2.25rem,1.2rem+4.6cqi,4.5rem)*var(--escala-titulo))]">{titulo}</h2>
          {texto && <p className="max-w-[40ch] text-lg text-pretty">{texto}</p>}
          <div>
            <p className="text-2xl leading-snug font-semibold">{direccion}</p>
            {referencia && <p className="mt-1">{referencia}</p>}
          </div>
          <div className="flex flex-wrap gap-3">
            {whatsapp && <Boton tamano="lg" icono={<Icono de="whatsapp" />} href={enlaceWhatsapp(whatsapp)}>Escribir por WhatsApp</Boton>}
            {mapa && <Boton tamano="lg" variante="contorno" icono={<Icono de="mapa" />} href={mapa}>Cómo llegar</Boton>}
          </div>
          <p className="flex flex-wrap gap-x-6 gap-y-2 text-lg">
            <Enlace href={enlaceTelefono(telefono)} className={enlace}>{telefono}</Enlace>
            {correo && <Enlace href={`mailto:${correo}`} className={enlace}>{correo}</Enlace>}
          </p>
        </div>
        <div>
          <AbiertoAhora atencion={atencion} className="mb-3 text-lg" />
          <dl className="border-t-2 border-current">
            {agruparAtencion(atencion).map((g) => (
              <div key={g.dias} className="flex flex-wrap items-baseline justify-between gap-x-6 border-b border-current/35 py-4 text-lg">
                <dt className="font-semibold">{g.dias}</dt>
                <dd className="tabular-nums">{g.horas}</dd>
              </div>
            ))}
          </dl>
        </div>
      </div>
    </section>
  );
}
