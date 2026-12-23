import type { Metadata } from "next";
import { PaginaIconos } from "@/catalogo/iconos";

export const metadata: Metadata = { title: "Íconos" };

export default function Pagina() {
  return (
    <>
      <h1 className="titulo mb-2 text-4xl">Íconos</h1>
      <p className="mb-8 max-w-prose text-texto-suave">Toca un ícono para copiarlo. Toma el color y el tamaño del lugar donde lo pongas.</p>
      <PaginaIconos />
    </>
  );
}
