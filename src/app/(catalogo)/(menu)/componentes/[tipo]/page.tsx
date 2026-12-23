import { readFile } from "node:fs/promises";
import path from "node:path";
import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { Codigo } from "@/catalogo/copiar";
import { Grilla, MuestraApoyo } from "@/catalogo/grilla";
import { APOYO, TIPOS } from "@/catalogo/registro";
import { USOS } from "@/catalogo/usos";
import type { TipoId } from "@/temas/estilo";

type Props = { params: Promise<{ tipo: string }> };

const buscar = (id: string) => {
  if (Object.hasOwn(TIPOS, id)) return { tipo: id as TipoId, nombre: TIPOS[id as TipoId].nombre, resumen: TIPOS[id as TipoId].resumen };
  const apoyo = APOYO.find((a) => a.id === id);
  return apoyo && { apoyo: apoyo.id, nombre: apoyo.nombre, resumen: "Por ahora tiene un solo diseño." };
};

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  return { title: buscar((await params).tipo)?.nombre };
}

export default async function Pagina({ params }: Props) {
  const { tipo: id } = await params;
  const c = buscar(id);
  if (!c) notFound();

  const leer = (ruta: string) => readFile(path.join(process.cwd(), "src", ruta), "utf8");
  const codigos = c.tipo
    ? Object.fromEntries(await Promise.all(Object.keys(TIPOS[c.tipo].disenos).map(async (d) => [d, await leer(`disenos/${c.tipo}/${d}.tsx`)])))
    : {};

  return (
    <>
      <h1 className="titulo mb-2 text-4xl">{c.nombre}</h1>
      <p className="mb-8 max-w-prose text-texto-suave">{c.resumen}</p>
      {c.tipo ? <Grilla tipo={c.tipo} codigos={codigos} /> : <MuestraApoyo id={c.apoyo!} />}
      <section className="mt-12 max-w-3xl">
        <h2 className="titulo mb-4 text-2xl">{c.tipo ? "Se usa igual con cualquier diseño" : "Cómo se usa"}</h2>
        <Codigo titulo="Ejemplo" texto={USOS[id as keyof typeof USOS]} />
      </section>
    </>
  );
}
