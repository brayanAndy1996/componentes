/*
 * Lleva un estilo guardado a un proyecto de Next.js:
 *
 *   npm run llevar -- <estilo> <carpeta-del-proyecto> [--con-pantallas] [--reemplazar]
 *
 * Copia el tema, las fuentes que usa y los componentes con el diseño elegido.
 * No pisa archivos que ya existen y son distintos, salvo con --reemplazar.
 */
import { existsSync } from "node:fs";
import { copyFile, mkdir, readdir, readFile, writeFile } from "node:fs/promises";
import path from "node:path";
import { fileURLToPath } from "node:url";
import { DISENOS, validarEstilo, variablesDe } from "../src/temas/estilo.ts";
import { TIPOGRAFIAS } from "../src/temas/tipografias.ts";

const RAIZ = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const opciones = new Set(process.argv.slice(2).filter((a) => a.startsWith("--")));
const [nombre, destino] = process.argv.slice(2).filter((a) => !a.startsWith("--"));

const salir = (mensaje) => {
  console.error(`\n${mensaje}\n`);
  process.exit(1);
};
const lista = (await readdir(path.join(RAIZ, "estilos"))).filter((a) => a.endsWith(".json")).map((a) => a.slice(0, -5));

if (!nombre || !destino) salir(`Uso: npm run llevar -- <estilo> <carpeta-del-proyecto> [--con-pantallas] [--reemplazar]\nEstilos guardados: ${lista.join(", ")}`);
for (const o of opciones) if (!["--con-pantallas", "--reemplazar"].includes(o)) salir(`No conozco la opción ${o}.`);
if (!lista.includes(nombre)) salir(`No existe el estilo "${nombre}". Estilos guardados: ${lista.join(", ")}`);
const estilo = validarEstilo(JSON.parse(await readFile(path.join(RAIZ, "estilos", `${nombre}.json`), "utf8")));
if (!estilo) salir(`El archivo estilos/${nombre}.json tiene un valor que no existe. Vuelve a guardarlo desde el armador.`);

const proyecto = path.resolve(process.cwd(), destino);
if (proyecto === RAIZ) salir("Esa carpeta es la del catálogo. Indica la de tu proyecto.");
const paquete = await readFile(path.join(proyecto, "package.json"), "utf8").then(JSON.parse, () => null);
if (!paquete) salir(`No encuentro un proyecto en ${proyecto} (falta package.json).`);
const instaladas = { ...paquete.dependencies, ...paquete.devDependencies };
if (!instaladas.next) salir("Ese proyecto no usa Next.js.");
if (!instaladas.tailwindcss) salir("Ese proyecto no tiene Tailwind CSS 4, y los componentes lo necesitan.");
const base = path.join(proyecto, existsSync(path.join(proyecto, "src")) ? "src" : ".");

const nuevos = [];
const iguales = [];
const distintos = [];
async function escribir(ruta, contenido) {
  const archivo = path.join(base, ruta);
  const visible = path.relative(proyecto, archivo);
  if (existsSync(archivo)) {
    if ((await readFile(archivo)).equals(Buffer.from(contenido))) return iguales.push(visible);
    if (!opciones.has("--reemplazar")) return distintos.push(visible);
  }
  await mkdir(path.dirname(archivo), { recursive: true });
  await writeFile(archivo, contenido);
  nuevos.push(visible);
}
const fuente = (ruta) => readFile(path.join(RAIZ, "src", ruta), "utf8");

/* 1. Tema: fuentes usadas + variables del estilo + clases de Tailwind */
const { titulo, texto } = TIPOGRAFIAS[estilo.tipografia];
const bloques = ((await fuente("temas/fuentes.css")).match(/@font-face \{[^}]+\}/g) ?? []).filter((b) => {
  const familia = b.match(/font-family: ("[^"]+")/)[1];
  return titulo.includes(familia) || texto.includes(familia);
});
const origenes = bloques.map((b) => b.match(/url\("([^"]+)"\)/)[1]);
const caras = bloques.map((b, i) => b.replace(origenes[i], `./fuentes/${path.basename(origenes[i])}`));
const variables = Object.entries(variablesDe(estilo)).map(([k, v]) => `  ${k}: ${v};`).join("\n");
await escribir(
  "estilo/tema.css",
  `/* Estilo "${estilo.nombre}", creado con el catálogo de componentes.\n   Cambia aquí los colores, bordes y sombras de todo el proyecto. */\n\n${caras.join("\n\n")}\n\n:root {\n${variables}\n}\n\n${await fuente("temas/puente.css")}\nbody { font-family: var(--fuente-texto); background: var(--fondo); color: var(--texto); }\n`,
);

if (!distintos.length) {
  await mkdir(path.join(base, "estilo/fuentes"), { recursive: true });
  for (const o of origenes) await copyFile(path.join(RAIZ, "node_modules", o), path.join(base, "estilo/fuentes", path.basename(o)));
}

/* 2. Componentes: los de apoyo tal cual, y el diseño y los íconos elegidos */
for (const archivo of await readdir(path.join(RAIZ, "src/components/ui"))) {
  const tipo = archivo.replace(/\.tsx?$/, "");
  const origen = tipo === "iconos" ? `iconos/${estilo.iconos}.tsx` : Object.hasOwn(DISENOS, tipo) ? `disenos/${tipo}/${estilo.disenos[tipo]}.tsx` : `components/ui/${archivo}`;
  await escribir(`components/ui/${archivo}`, await fuente(origen));
}
for (const archivo of await readdir(path.join(RAIZ, "src/lib"))) await escribir(`lib/${archivo}`, await fuente(`lib/${archivo}`));

/* 3. Pantallas, si se piden */
if (opciones.has("--con-pantallas")) {
  for (const archivo of await readdir(path.join(RAIZ, "src/pantallas"))) await escribir(`pantallas/${archivo}`, await fuente(`pantallas/${archivo}`));
}

/* 4. Conecta el tema con la hoja de estilos del proyecto */
const hoja = ["app/globals.css", "styles/globals.css", "app/global.css"].map((r) => path.join(base, r)).find(existsSync);
let conectado = false;
let cuerpoPropio = false;
if (hoja) {
  const css = await readFile(hoja, "utf8");
  cuerpoPropio = /(^|\})\s*body\s*\{/.test(css);
  const importar = `@import "${path.relative(path.dirname(hoja), path.join(base, "estilo/tema.css")).split(path.sep).join("/")}";`;
  if (css.includes(importar)) conectado = true;
  else if (/@import\s+["']tailwindcss["'][^;]*;/.test(css)) {
    await writeFile(hoja, css.replace(/@import\s+["']tailwindcss["'][^;]*;/, (m) => `${m}\n${importar}`));
    conectado = true;
    nuevos.push(`${path.relative(proyecto, hoja)} (agregué la línea del tema)`);
  }
}

const faltan = ["react-aria-components", "@internationalized/date"].filter((d) => !instaladas[d]);
console.log(`\nEstilo "${estilo.nombre}" → ${proyecto}\n`);
if (nuevos.length) console.log(`Escritos (${nuevos.length}):\n  ${nuevos.join("\n  ")}\n`);
if (iguales.length) console.log(`Sin cambios: ${iguales.length}\n`);
if (distintos.length) console.log(`No los toqué porque ya existen y son distintos:\n  ${distintos.join("\n  ")}\nPara reemplazarlos, repite el comando con --reemplazar.\n`);
const pasos = [
  faltan.length && `Instala lo que falta:  npm install ${faltan.join(" ")}`,
  !conectado && 'Agrega en tu hoja de estilos, después de @import "tailwindcss":  @import "../estilo/tema.css";',
  cuerpoPropio && `Borra la regla body { ... } de ${path.relative(proyecto, hoja)}: tapa el fondo y la letra del estilo.`,
].filter(Boolean);
if (pasos.length) console.log(`Falta:\n  ${pasos.join("\n  ")}\n`);
