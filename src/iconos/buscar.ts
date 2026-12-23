import { ICONOS, TEMAS } from "./lista.ts";

export const sinTildes = (t: string) => t.normalize("NFD").replace(/[\u0300-\u036f]/g, "").toLowerCase();
const palabras = (t: string) => sinTildes(t).split(/[^a-z0-9]+/).filter(Boolean);

const INDICE = ICONOS.map((i) => ({ nombre: i.nombre, palabras: palabras(`${i.nombre} ${i.buscar} ${TEMAS[i.tema].nombre}`) }));

/* "pasti" encuentra "pastilla", y "pastillas" también. */
const coincide = (escrita: string, palabra: string) =>
  palabra.startsWith(escrita) || (palabra.length > 3 && escrita.startsWith(palabra) && /^e?s$/.test(escrita.slice(palabra.length)));

/** Los nombres de los íconos que coinciden con todo lo escrito. */
export function buscarIconos(texto: string) {
  const escritas = palabras(texto);
  return new Set(INDICE.filter((i) => escritas.every((e) => i.palabras.some((p) => coincide(e, p)))).map((i) => i.nombre));
}
