"use client";
import { type CSSProperties, type ReactNode, useEffect, useRef, useState } from "react";
import { createPortal } from "react-dom";
import { UNSAFE_PortalProvider as PortalProvider } from "react-aria";
import { useBorrador } from "@/catalogo/borrador";
import { ConElecciones } from "@/catalogo/elecciones";
import { cx } from "@/lib/cx";
import { variablesDe } from "@/temas/estilo";

/* Muestra lo que hay dentro con el estilo del borrador, sin afectar al resto
   del catálogo. Los calendarios y listas se abren en una capa aparte con los
   mismos colores, para que la tarjeta no los recorte. */
export function ConEstilo({ children, className }: { children: ReactNode; className?: string }) {
  const { estilo } = useBorrador();
  const variables = variablesDe(estilo) as CSSProperties;
  const capa = useRef<HTMLDivElement>(null);
  const [montado, setMontado] = useState(false);
  useEffect(() => setMontado(true), []);
  return (
    <div style={variables} className={cx("bg-fondo font-texto text-texto", className)}>
      <ConElecciones valor={estilo.disenos}>
        <PortalProvider getContainer={() => capa.current}>{children}</PortalProvider>
      </ConElecciones>
      {montado && createPortal(<div ref={capa} style={variables} />, document.body)}
    </div>
  );
}
