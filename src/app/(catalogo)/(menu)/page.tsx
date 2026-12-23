import { Indice } from "@/catalogo/indice";

export default function Portada() {
  return (
    <>
      <h1 className="titulo mb-2 text-4xl">Tu catálogo</h1>
      <p className="mb-10 max-w-prose text-texto-suave">Entra a un componente para comparar sus diseños y elegir uno. Lo que elijas se guarda en el estilo que estás armando.</p>
      <Indice />
    </>
  );
}
