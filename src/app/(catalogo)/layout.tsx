import type { ReactNode } from "react";
import { ProveedorBorrador } from "@/catalogo/borrador";
import { leerEstilos } from "@/catalogo/estilos-guardados";

export const dynamic = "force-dynamic"; // lee la carpeta estilos/ en cada visita

export default async function Catalogo({ children }: { children: ReactNode }) {
  return <ProveedorBorrador guardados={await leerEstilos()}>{children}</ProveedorBorrador>;
}
