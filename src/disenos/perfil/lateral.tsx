import { Avatar } from "@/components/ui/avatar";
import { CifrasPerfil, DatosPerfil } from "@/components/ui/partes-perfil";
import type { PerfilProps } from "@/components/ui/tipos";

/* Lateral: los datos quedan fijos a un lado mientras se revisa lo demás. */
export function Perfil({ nombre, detalle, foto, estado, cifras, datos, acciones, children }: PerfilProps) {
  return (
    <div className="@container font-texto text-texto">
      <div className="grid grid-cols-[minmax(0,1fr)] items-start gap-6 @4xl:grid-cols-[20rem_minmax(0,1fr)] @4xl:gap-8">
        <section aria-label={`Datos de ${nombre}`} className="borde flex flex-col gap-6 rounded-tarjeta bg-superficie p-6 shadow-tarjeta @4xl:sticky @4xl:top-[calc(var(--menu-superior,0px)+1.5rem)]">
          <div className="flex items-center gap-4 @4xl:flex-col @4xl:items-start">
            <Avatar nombre={nombre} foto={foto} className="size-16 bg-primario text-xl text-sobre-primario @4xl:size-20 @4xl:text-2xl" />
            <div className="min-w-0">
              <h1 className="titulo text-[calc(1.75rem*var(--escala-titulo))] break-words">{nombre}</h1>
              {detalle && <p className="mt-1 text-texto-suave">{detalle}</p>}
            </div>
          </div>
          {estado && <div className="-mt-2 flex flex-wrap gap-2">{estado}</div>}
          {acciones && <div className="flex flex-wrap gap-2">{acciones}</div>}
          <CifrasPerfil cifras={cifras} className="borde-t pt-5" />
          <DatosPerfil datos={datos} className="borde-t flex flex-col gap-4 pt-5" />
        </section>
        <div className="min-w-0">{children}</div>
      </div>
    </div>
  );
}
