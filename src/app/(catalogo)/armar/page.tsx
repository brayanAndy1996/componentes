import type { Metadata } from "next";
import { Armador } from "@/catalogo/armador";

export const metadata: Metadata = { title: "Armar estilo de página" };

export default function Pagina() {
  return <Armador />;
}
