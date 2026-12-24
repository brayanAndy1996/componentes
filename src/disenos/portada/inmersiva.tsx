import { BotonAccion } from "@/components/ui/partes-publicas";
import type { PortadaProps } from "@/components/ui/tipos";

/* Inmersiva: la imagen llena la pantalla y el texto va en un panel, así se lee
   con cualquier foto. */
export function Portada({ id, titulo, texto, imagen, principal, secundaria, aviso }: PortadaProps) {
  return (
    <section id={id} aria-label={titulo} className="@container bg-fondo font-texto text-texto">
      <div className="relative flex min-h-[min(46rem,calc(100dvh-4rem))] flex-col justify-end">
        <div className="relative min-h-72 flex-1 overflow-hidden bg-primario *:absolute *:inset-0 *:size-full *:object-cover @3xl:absolute @3xl:inset-0">{imagen}</div>
        <div className="relative flex flex-col gap-6 bg-fondo px-4 py-10 @lg:px-6 @3xl:w-[min(46rem,62cqi)] @3xl:rounded-tr-[calc(var(--radio-tarjeta)*2)] @3xl:py-12 @3xl:pr-14 @3xl:pl-[calc(max(0px,(100cqi-72rem)/2)+1.5rem)]">
          {aviso}
          <h1 className="titulo text-[calc(clamp(2.5rem,1.4rem+3.8cqi,4.25rem)*var(--escala-titulo))]">{titulo}</h1>
          <p className="max-w-[42ch] text-lg text-pretty text-texto-suave">{texto}</p>
          <div className="flex flex-wrap gap-3">
            <BotonAccion tamano="lg" accion={principal} />
            {secundaria && <BotonAccion tamano="lg" variante="contorno" accion={secundaria} />}
          </div>
        </div>
      </div>
    </section>
  );
}
