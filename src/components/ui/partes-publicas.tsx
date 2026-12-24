"use client";
import type { ReactNode } from "react";
import { Boton } from "@/components/ui/boton";
import type { Accion, Atencion, BotonProps } from "@/components/ui/tipos";
import { cx } from "@/lib/cx";
import { estadoAtencion, useMinutoDeLaSemana } from "@/lib/atencion";

export function BotonAccion({ accion: { texto, ...accion }, ...boton }: { accion: Accion } & Pick<BotonProps, "variante" | "tamano" | "completo">) {
  return <Boton {...boton} {...accion}>{texto}</Boton>;
}

/* Una franja de la página, con su título. Es el contenedor de medidas de lo que lleva dentro. */
export function Seccion({ id, titulo, texto, accion, centrada, className, children }: { id?: string; titulo: string; texto?: string; accion?: Accion; centrada?: boolean; className?: string; children: ReactNode }) {
  return (
    <section id={id} aria-label={titulo} className={cx("@container scroll-mt-16 font-texto text-texto", className)}>
      <div className="mx-auto flex max-w-6xl flex-col gap-10 px-4 py-16 @lg:px-6 @4xl:gap-12 @4xl:py-20">
        <div className={cx("flex gap-x-10 gap-y-5", centrada ? "flex-col items-center text-center" : "flex-wrap items-end justify-between")}>
          <div className="max-w-2xl">
            <h2 className="titulo text-[calc(clamp(2rem,1.3rem+3cqi,3.25rem)*var(--escala-titulo))]">{titulo}</h2>
            {texto && <p className="mt-4 text-lg text-pretty text-texto-suave">{texto}</p>}
          </div>
          {accion && <BotonAccion accion={accion} variante="secundario" />}
        </div>
        {children}
      </div>
    </section>
  );
}

/* Para poner botones sobre el color primario: intercambia los dos colores solo
   ahí dentro. SOBRE_PRIMARIO va en el fondo e INVERTIDO en lo que lleva los botones. */
export const SOBRE_PRIMARIO = "bg-primario text-sobre-primario [--p:var(--primario)] [--sp:var(--sobre-primario)]";
export const INVERTIDO = "[--primario-fuerte:color-mix(in_oklab,var(--sp)_88%,var(--p))] [--primario-texto:var(--sp)] [--primario:var(--sp)] [--sobre-primario:var(--p)] [--superficie-2:color-mix(in_oklab,var(--p)_86%,var(--sp))] [--borde:var(--sp)] [--texto:var(--sp)]";

/** "Abierto hasta las 23:00", al minuto. No ocupa lugar hasta saber la hora. */
export function AbiertoAhora({ atencion, className }: { atencion: Atencion[]; className?: string }) {
  const ahora = useMinutoDeLaSemana();
  const estado = ahora === null ? null : estadoAtencion(atencion, ahora);
  return (
    <span className={cx("inline-flex min-h-6 items-center gap-2 font-texto text-[0.9375rem] font-semibold", className)}>
      {estado && <><span aria-hidden="true" className={cx("size-2.5 rounded-full border-2 border-current", estado.abierto && "bg-current")} />{estado.texto}</>}
    </span>
  );
}
