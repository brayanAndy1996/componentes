import Link from "next/link";
import type { ComponentProps } from "react";
import { Girando } from "@/components/ui/iconos";
import type { BotonProps } from "@/components/ui/tipos";

/* Lo que hacen todos los botones, sin importar su diseño: ser botón o enlace,
   mostrar el ícono y bloquearse mientras carga. */
export function BaseBoton({ href, icono, cargando, disabled, type = "button", children, ...resto }: Omit<BotonProps, "variante" | "tamano" | "completo">) {
  const contenido = <>{cargando ? <Girando /> : icono}{children}</>;
  if (href !== undefined) return <Enlace href={href} {...(resto as Omit<ComponentProps<"a">, "href">)}>{contenido}</Enlace>;
  return <button type={type} disabled={disabled || cargando} aria-busy={cargando || undefined} {...resto}>{contenido}</button>;
}

/** Enlace que elige solo: los de tu sitio navegan rápido y los de afuera abren otra pestaña. */
export function Enlace({ href, ...resto }: Omit<ComponentProps<"a">, "href"> & { href: string }) {
  if (/^https?:/.test(href)) return <a href={href} target="_blank" rel="noopener" {...resto} />;
  if (/^[a-z]+:/.test(href)) return <a href={href} {...resto} />; // tel:, mailto:
  return <Link href={href} {...resto} />;
}
