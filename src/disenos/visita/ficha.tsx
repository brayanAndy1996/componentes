"use client";
import { Boton } from "@/components/ui/boton";
import { Enlace } from "@/components/ui/base-boton";
import { Icono } from "@/components/ui/iconos";
import { AbiertoAhora, Seccion } from "@/components/ui/partes-publicas";
import type { VisitaProps } from "@/components/ui/tipos";
import { agruparAtencion, useMinutoDeLaSemana } from "@/lib/atencion";
import { enlaceTelefono, enlaceWhatsapp } from "@/lib/contacto";
import { cx } from "@/lib/cx";

/* Ficha: cómo llegar y cómo escribir a un lado, y los horarios al otro. */
export function Visita({ direccion, referencia, mapa, telefono, whatsapp, correo, atencion, ...seccion }: VisitaProps) {
  const ahora = useMinutoDeLaSemana();
  const hoy = ahora === null ? null : Math.floor(ahora / (24 * 60));
  const enlace = "foco rounded-sm font-semibold underline-offset-4 hover:underline";
  return (
    <Seccion {...seccion}>
      <div className="grid grid-cols-[minmax(0,1fr)] gap-4 @3xl:grid-cols-2">
        <div className="borde flex flex-col gap-7 rounded-tarjeta bg-superficie p-7 shadow-tarjeta">
          <div className="flex gap-4">
            <Icono de="ubicacion" className="mt-0.5 size-6 text-primario-texto" />
            <div>
              <p className="text-xl leading-snug font-semibold">{direccion}</p>
              {referencia && <p className="mt-1 text-texto-suave">{referencia}</p>}
            </div>
          </div>
          <ul className="flex flex-col gap-3 text-lg">
            <li className="flex gap-4"><Icono de="telefono" className="mt-1 size-6 text-primario-texto" /><Enlace href={enlaceTelefono(telefono)} className={enlace}>{telefono}</Enlace></li>
            {correo && <li className="flex min-w-0 gap-4"><Icono de="correo" className="mt-1 size-6 text-primario-texto" /><Enlace href={`mailto:${correo}`} className={cx(enlace, "min-w-0 break-words")}>{correo}</Enlace></li>}
          </ul>
          <div className="mt-auto flex flex-wrap gap-3">
            {whatsapp && <Boton icono={<Icono de="whatsapp" />} href={enlaceWhatsapp(whatsapp)}>Escribir por WhatsApp</Boton>}
            {mapa && <Boton variante="terciario" icono={<Icono de="mapa" />} href={mapa}>Cómo llegar</Boton>}
          </div>
        </div>
        <div className="borde rounded-tarjeta bg-superficie p-7 shadow-tarjeta">
          <AbiertoAhora atencion={atencion} className="mb-4 text-primario-texto" />
          <dl>
            {agruparAtencion(atencion).map((g) => {
              const esHoy = hoy !== null && hoy >= g.desde && hoy <= g.hasta;
              return (
                <div key={g.dias} className={cx("flex flex-wrap items-baseline justify-between gap-x-6 border-b border-[color-mix(in_oklab,var(--borde)_40%,var(--superficie))] py-3.5 text-lg last:border-0", esHoy && "font-bold")}>
                  <dt>{g.dias}</dt>
                  <dd className="tabular-nums">{g.horas}</dd>
                </div>
              );
            })}
          </dl>
        </div>
      </div>
    </Seccion>
  );
}
