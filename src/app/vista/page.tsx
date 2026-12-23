import type { Metadata } from "next";
import { Vista } from "@/catalogo/vista";

export const metadata: Metadata = { title: "Vista de un estilo", robots: { index: false } };

export default function Pagina() {
  return <Vista />;
}
