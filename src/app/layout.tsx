import type { Metadata, Viewport } from "next";
import type { CSSProperties, ReactNode } from "react";
import base from "../../estilos/base.json";
import { validarEstilo, variablesDe } from "@/temas/estilo";
import "./globals.css";

export const metadata: Metadata = { title: { default: "Componentes", template: "%s · Componentes" }, description: "Catálogo personal de componentes y estilos de página." };
export const viewport: Viewport = { width: "device-width", initialScale: 1 };

/* El propio catálogo se ve con el estilo Base. */
const VARIABLES = variablesDe(validarEstilo(base)!) as CSSProperties;

export default function Raiz({ children }: { children: ReactNode }) {
  return (
    <html lang="es" style={VARIABLES} suppressHydrationWarning>
      <body>{children}</body>
    </html>
  );
}
