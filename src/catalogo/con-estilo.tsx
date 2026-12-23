"use client";
import { type CSSProperties, type ReactNode, useRef } from "react";
import { UNSAFE_PortalProvider as PortalProvider } from "react-aria";
import { useBorrador } from "@/catalogo/borrador";
import { ConElecciones } from "@/catalogo/elecciones";
import { cx } from "@/lib/cx";
import { variablesDe } from "@/temas/estilo";

/* Muestra lo que hay dentro con el estilo del borrador, sin afectar al resto
   del catálogo. Los calendarios y listas se abren dentro para heredar colores. */
export function ConEstilo({ children, className }: { children: ReactNode; className?: string }) {
  const { estilo } = useBorrador();
  const caja = useRef<HTMLDivElement>(null);
  return (
    <div ref={caja} style={variablesDe(estilo) as CSSProperties} className={cx("bg-fondo font-texto text-texto", className)}>
      <ConElecciones valor={estilo.disenos}>
        <PortalProvider getContainer={() => caja.current}>{children}</PortalProvider>
      </ConElecciones>
    </div>
  );
}
