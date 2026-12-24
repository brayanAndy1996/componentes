import { BotonAccion, INVERTIDO, SOBRE_PRIMARIO } from "@/components/ui/partes-publicas";
import type { PortadaProps } from "@/components/ui/tipos";
import { cx } from "@/lib/cx";

/* Cartel: letras enormes sobre el color de la marca, como un afiche. */
export function Portada({ id, titulo, texto, imagen, principal, secundaria, aviso }: PortadaProps) {
  return (
    <section id={id} aria-label={titulo} className={cx("@container overflow-hidden font-texto", SOBRE_PRIMARIO)}>
      <div className="mx-auto max-w-6xl px-4 pt-14 @lg:px-6 @3xl:pt-20">
        <div className={cx("flex flex-col items-center text-center", INVERTIDO)}>
          {aviso}
          <h1 className="titulo mt-6 text-[calc(clamp(3rem,0.6rem+10.5cqi,9rem)*var(--escala-titulo))] leading-[0.95]!">{titulo}</h1>
          <p className="mt-7 max-w-[46ch] text-xl leading-snug text-pretty">{texto}</p>
          <div className="mt-8 flex flex-wrap items-center justify-center gap-3">
            <BotonAccion tamano="lg" accion={principal} />
            {secundaria && <BotonAccion tamano="lg" variante="contorno" accion={secundaria} />}
          </div>
        </div>
        <div className="relative mt-14 h-72 overflow-hidden rounded-t-[calc(var(--radio-tarjeta)*1.5)] border-4 border-b-0 border-current bg-superficie *:absolute *:inset-0 *:size-full *:object-cover @3xl:h-104">{imagen}</div>
      </div>
    </section>
  );
}
