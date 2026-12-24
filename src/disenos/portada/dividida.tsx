import { BotonAccion } from "@/components/ui/partes-publicas";
import type { PortadaProps } from "@/components/ui/tipos";

/* Dividida: el texto a un lado y la imagen al otro, hasta el borde de la pantalla. */
export function Portada({ id, titulo, texto, imagen, principal, secundaria, aviso }: PortadaProps) {
  return (
    <section id={id} aria-label={titulo} className="@container bg-fondo font-texto text-texto">
      <div className="grid grid-cols-[minmax(0,1fr)] @3xl:min-h-[min(44rem,calc(100dvh-4rem))] @3xl:grid-cols-[minmax(0,1.1fr)_minmax(0,1fr)]">
        <div className="flex flex-col justify-center gap-7 px-4 py-14 @lg:px-6 @3xl:py-16 @3xl:pr-12 @3xl:pl-[calc(max(0px,(100cqi-72rem)/2)+1.5rem)]">
          {aviso}
          <h1 className="titulo text-[calc(clamp(2.75rem,1.2rem+5.2cqi,5rem)*var(--escala-titulo))]">{titulo}</h1>
          <p className="max-w-[34ch] text-xl leading-snug text-pretty text-texto-suave">{texto}</p>
          <div className="flex flex-wrap gap-3">
            <BotonAccion tamano="lg" accion={principal} />
            {secundaria && <BotonAccion tamano="lg" variante="contorno" accion={secundaria} />}
          </div>
        </div>
        <div className="relative min-h-80 overflow-hidden bg-primario *:absolute *:inset-0 *:size-full *:object-cover @lg:min-h-112">{imagen}</div>
      </div>
    </section>
  );
}
