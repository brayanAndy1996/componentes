/*
 * Genera los íconos a partir de src/iconos/lista.ts:
 *
 *   npm run iconos
 *
 *   src/iconos/linea.tsx y sharp.tsx   los dos juegos, con los mismos nombres
 *   src/components/ui/iconos.tsx       el principal, que es el que se copia a los proyectos
 *
 * Con --revisar no escribe nada: falla si los archivos no están al día.
 */
import { existsSync } from "node:fs";
import { readFile, writeFile } from "node:fs/promises";
import path from "node:path";
import { fileURLToPath } from "node:url";
import svgpath from "svgpath";
import { DIBUJOS } from "../src/iconos/dibujos.ts";
import { DIBUJO, ICONOS, PRINCIPAL, TEMAS } from "../src/iconos/lista.ts";

const RAIZ = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const leer = (ruta) => readFile(path.join(RAIZ, ruta), "utf8");

const LICENCIAS = {
  linea: `Los íconos vienen de Iconoir (https://iconoir.com), salvo los dibujos propios.\n\n${(await leer("node_modules/iconoir/LICENSE")).trim()}`,
  sharp: `Los íconos vienen de Material Symbols, de Google (https://fonts.google.com/icons),
salvo los dibujos propios. Se cambió su formato: aquí solo están sus trazos.

Licensed under the Apache License, Version 2.0 (the "License");
you may not use this file except in compliance with the License.
You may obtain a copy of the License at

    http://www.apache.org/licenses/LICENSE-2.0

Unless required by applicable law or agreed to in writing, software
distributed under the License is distributed on an "AS IS" BASIS,
WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
See the License for the specific language governing permissions and
limitations under the License.`,
};

const JUEGOS = {
  linea: {
    carpeta: "node_modules/iconoir/icons/regular",
    caja: "0 0 24 24",
    decimales: 2,
    pintura: 'fill="none" stroke="currentColor" strokeWidth={1.5} strokeLinecap="round" strokeLinejoin="round"',
    girando: 'strokeWidth={2.5} strokeLinecap="round"',
  },
  sharp: {
    carpeta: "node_modules/@material-symbols/svg-400/sharp",
    caja: "0 -960 960 960",
    decimales: 0,
    pintura: 'fill="currentColor"',
    girando: "strokeWidth={2.5}",
  },
};

const fallas = [];

/* Un ícono de cualquiera de las dos fuentes, reducido a un solo trazo. */
async function trazo(juego, nombre, origen) {
  const { carpeta, caja, decimales } = JUEGOS[juego];
  const propio = DIBUJOS[juego][nombre];
  let trazos = [propio];
  if (origen === DIBUJO) {
    if (!propio) return fallas.push(`"${nombre}": falta su dibujo ${juego} en dibujos.ts`);
  } else {
    if (propio) return fallas.push(`"${nombre}": tiene un dibujo ${juego} que no se usa; pon DIBUJO en lista.ts o bórralo`);
    const archivo = `${carpeta}/${origen}.svg`;
    if (!existsSync(path.join(RAIZ, archivo))) return fallas.push(`"${nombre}": no existe ${archivo}`);
    const svg = await leer(archivo);
    // Solo se guarda la forma: con otras figuras o grosores saldría distinto.
    const figuras = [...svg.matchAll(/<(\w+)/g)].map((m) => m[1]);
    if (!svg.includes(`viewBox="${caja}"`) || figuras.some((f) => f !== "svg" && f !== "path") || /transform=|stroke-width="(?!1\.5")|<path[^>]* fill="currentColor"/.test(svg))
      return fallas.push(`"${nombre}": ${origen} no es un ícono de trazos simple`);
    trazos = [...svg.matchAll(/ d="([^"]+)"/g)].map((m) => m[1]);
  }
  const d = svgpath(trazos.join("")).rel().round(decimales);
  if (d.err || !d.segments.length) return fallas.push(`"${nombre}": el dibujo ${juego} no se entiende ${d.err}`);
  return d.toString();
}

async function archivo(juego) {
  const { caja, pintura, girando } = JUEGOS[juego];
  const lineas = [];
  for (const [tema, { nombre: titulo }] of Object.entries(TEMAS)) {
    lineas.push(`  // ${titulo}`);
    for (const icono of ICONOS.filter((i) => i.tema === tema)) {
      const d = await trazo(juego, icono.nombre, icono[juego]);
      lineas.push(`  ${/^\w+$/.test(icono.nombre) ? icono.nombre : `"${icono.nombre}"`}: "${d}",`);
    }
  }
  return `import type { SVGProps } from "react";

/*
 * Archivo generado por el catálogo de componentes (npm run iconos).
 *
${LICENCIAS[juego].split("\n").map((l) => ` * ${l}`.trimEnd()).join("\n")}
 */
const TRAZOS = {
${lineas.join("\n")}
} as const;

export type IconoId = keyof typeof TRAZOS;

export function Icono({ de, className = "size-5", ...resto }: { de: IconoId } & SVGProps<SVGSVGElement>) {
  return (
    <svg viewBox="${caja}" ${pintura} aria-hidden="true" className={\`shrink-0 \${className}\`} {...resto}>
      <path d={TRAZOS[de]} />
    </svg>
  );
}

export function Girando({ className = "size-5" }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" ${girando} aria-hidden="true" className={\`shrink-0 animate-spin \${className}\`}>
      <circle cx="12" cy="12" r="9" opacity=".25" />
      <path d="M21 12a9 9 0 0 0-9-9" />
    </svg>
  );
}
`;
}

const repetidos = ICONOS.map((i) => i.nombre).filter((n, i, todos) => todos.indexOf(n) !== i);
if (repetidos.length) fallas.push(`Nombres repetidos: ${repetidos.join(", ")}`);

const juegos = { linea: await archivo("linea"), sharp: await archivo("sharp") };
const salidas = { "src/iconos/linea.tsx": juegos.linea, "src/iconos/sharp.tsx": juegos.sharp, "src/components/ui/iconos.tsx": juegos[PRINCIPAL] };

if (!fallas.length && process.argv.includes("--revisar")) {
  for (const [ruta, texto] of Object.entries(salidas)) {
    if (!existsSync(path.join(RAIZ, ruta)) || (await leer(ruta)) !== texto) fallas.push(`${ruta} no está al día: ejecuta  npm run iconos`);
  }
}
if (fallas.length) {
  console.error(`\nNo se generó nada:\n  ${fallas.join("\n  ")}\n`);
  process.exit(1);
}
if (!process.argv.includes("--revisar")) {
  for (const [ruta, texto] of Object.entries(salidas)) await writeFile(path.join(RAIZ, ruta), texto);
  console.log(`\n${ICONOS.length} íconos en 2 juegos. En components/ui/iconos.tsx quedó "${PRINCIPAL}".\n`);
}
