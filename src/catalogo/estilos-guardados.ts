import "server-only";
import { readdir, readFile, writeFile } from "node:fs/promises";
import path from "node:path";
import { aId, type Estilo, validarEstilo } from "@/temas/estilo";

/* Los estilos se guardan como archivos en la carpeta estilos/ del repositorio. */
const CARPETA = path.join(process.cwd(), "estilos");

export type Guardado = { id: string; estilo: Estilo };

export async function leerEstilos(): Promise<Guardado[]> {
  const archivos = (await readdir(CARPETA)).filter((a) => a.endsWith(".json")).sort();
  const leidos = await Promise.all(
    archivos.map(async (a) => {
      try {
        const estilo = validarEstilo(JSON.parse(await readFile(path.join(CARPETA, a), "utf8")));
        return estilo && { id: a.slice(0, -5), estilo };
      } catch {
        return null; // un archivo dañado no debe tumbar el catálogo
      }
    }),
  );
  const validos = leidos.filter((e): e is Guardado => !!e);
  return validos.sort((a, b) => Number(b.id === "base") - Number(a.id === "base"));
}

export async function guardarEstilo(estilo: Estilo, reemplazar: boolean): Promise<{ id: string; existia: boolean }> {
  const id = aId(estilo.nombre);
  try {
    await writeFile(path.join(CARPETA, `${id}.json`), `${JSON.stringify(estilo, null, 2)}\n`, { flag: reemplazar ? "w" : "wx" });
    return { id, existia: false };
  } catch (e) {
    if ((e as NodeJS.ErrnoException).code === "EEXIST") return { id, existia: true };
    throw e;
  }
}
