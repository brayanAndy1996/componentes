/*
 * TIPOGRAFÍAS: una familia para títulos y otra para texto.
 * Los archivos de fuente están declarados en src/temas/fuentes.css.
 */

export type Tipografia = {
  nombre: string;
  titulo: string;
  texto: string;
  peso: number; // de los títulos
  tracking: string; // espacio entre letras de los títulos
  escala: number; // corrige fuentes que se ven más grandes o chicas
};

const RESPALDO = "system-ui, sans-serif";

export const TIPOGRAFIAS = {
  hanken: { nombre: "Hanken Grotesk", titulo: `"Hanken Grotesk Variable", ${RESPALDO}`, texto: `"Hanken Grotesk Variable", ${RESPALDO}`, peso: 650, tracking: "-0.025em", escala: 1 },
  archivo: { nombre: "Archivo", titulo: `"Archivo Variable", ${RESPALDO}`, texto: `"Archivo Variable", ${RESPALDO}`, peso: 800, tracking: "-0.035em", escala: 1 },
  newsreader: { nombre: "Newsreader + Schibsted", titulo: `"Newsreader Variable", Georgia, serif`, texto: `"Schibsted Grotesk Variable", ${RESPALDO}`, peso: 500, tracking: "-0.025em", escala: 1.12 },
  familjen: { nombre: "Familjen Grotesk", titulo: `"Familjen Grotesk Variable", ${RESPALDO}`, texto: `"Familjen Grotesk Variable", ${RESPALDO}`, peso: 700, tracking: "-0.04em", escala: 1.06 },
  nunito: { nombre: "Nunito", titulo: `"Nunito Variable", ${RESPALDO}`, texto: `"Nunito Variable", ${RESPALDO}`, peso: 800, tracking: "-0.02em", escala: 1 },
  plex: { nombre: "IBM Plex Mono + Sans", titulo: `"IBM Plex Mono", ui-monospace, monospace`, texto: `"IBM Plex Sans Variable", ${RESPALDO}`, peso: 500, tracking: "-0.05em", escala: 0.92 },
  bodoni: { nombre: "Bodoni Moda + Jost", titulo: `"Bodoni Moda Variable", Didot, Georgia, serif`, texto: `"Jost Variable", Futura, ${RESPALDO}`, peso: 500, tracking: "-0.02em", escala: 1.06 },
  caprasimo: { nombre: "Caprasimo + Figtree", titulo: `"Caprasimo", "Cooper Black", Georgia, serif`, texto: `"Figtree Variable", ${RESPALDO}`, peso: 400, tracking: "-0.015em", escala: 1.02 },
} as const satisfies Record<string, Tipografia>;

export type TipografiaId = keyof typeof TIPOGRAFIAS;
