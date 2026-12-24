import { Enlace } from "@/components/ui/base-boton";
import type { DatoPerfil, PerfilProps } from "@/components/ui/tipos";
import { cx } from "@/lib/cx";

export function DatosPerfil({ datos, className }: { datos: DatoPerfil[]; className?: string }) {
  return (
    <dl className={className}>
      {datos.map((d) => (
        <div key={d.id} className={cx("relative min-w-0", d.icono && "pl-8")}>
          <dt className="text-sm text-texto-suave">{d.icono && <span aria-hidden="true" className="absolute top-0.5 left-0 [&_svg]:size-5">{d.icono}</span>}{d.titulo}</dt>
          <dd className="font-medium break-words">{d.href ? <Enlace href={d.href} className="foco rounded-sm text-primario-texto underline-offset-4 hover:underline">{d.valor}</Enlace> : d.valor}</dd>
        </div>
      ))}
    </dl>
  );
}

export function CifrasPerfil({ cifras, className }: { cifras: PerfilProps["cifras"]; className?: string }) {
  if (!cifras?.length) return null;
  return (
    <dl className={cx("flex flex-wrap gap-x-8 gap-y-4", className)}>
      {cifras.map((c) => (
        <div key={c.id}>
          <dt className="text-sm text-texto-suave">{c.titulo}</dt>
          <dd className={cx("text-2xl leading-tight font-bold tracking-tight tabular-nums", c.alerta && "text-peligro")}>{c.valor}</dd>
        </div>
      ))}
    </dl>
  );
}
