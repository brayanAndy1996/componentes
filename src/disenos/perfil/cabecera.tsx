import { Avatar } from "@/components/ui/avatar";
import { CifrasPerfil, DatosPerfil } from "@/components/ui/partes-perfil";
import type { PerfilProps } from "@/components/ui/tipos";

/* Cabecera: todos los datos arriba, y el ancho completo para el contenido. */
export function Perfil({ nombre, detalle, foto, estado, cifras, datos, acciones, children }: PerfilProps) {
  return (
    <div className="@container flex flex-col gap-8 font-texto text-texto">
      <section aria-label={`Datos de ${nombre}`} className="borde overflow-hidden rounded-tarjeta bg-superficie shadow-tarjeta">
        <div className="flex flex-wrap items-center gap-x-8 gap-y-5 p-6 @3xl:p-8">
          <div className="flex min-w-0 flex-[1_1_20rem] items-center gap-5">
            <Avatar nombre={nombre} foto={foto} className="size-16 bg-primario text-xl text-sobre-primario @3xl:size-24 @3xl:text-3xl" />
            <div className="min-w-0">
              <h1 className="titulo text-[calc(clamp(1.75rem,1.2rem+2.4cqi,3rem)*var(--escala-titulo))] break-words">{nombre}</h1>
              <div className="mt-2 flex flex-wrap items-center gap-x-3 gap-y-2">{detalle && <p className="text-texto-suave">{detalle}</p>}{estado}</div>
            </div>
          </div>
          {acciones && <div className="flex flex-wrap gap-2">{acciones}</div>}
        </div>
        <div className="flex flex-wrap items-start gap-x-12 gap-y-6 bg-superficie-2 px-6 py-5 [--texto-suave:var(--texto)] @3xl:px-8">
          <CifrasPerfil cifras={cifras} />
          <DatosPerfil datos={datos} className="grid min-w-0 flex-[1_1_24rem] grid-cols-[repeat(auto-fit,minmax(min(100%,11rem),1fr))] gap-x-6 gap-y-4" />
        </div>
      </section>
      <div className="min-w-0">{children}</div>
    </div>
  );
}
