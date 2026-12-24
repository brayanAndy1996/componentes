import { execFileSync } from "node:child_process";
import { existsSync, mkdirSync, mkdtempSync, readFileSync, rmSync, writeFileSync } from "node:fs";
import { tmpdir } from "node:os";
import path from "node:path";
import { expect, test } from "@playwright/test";

const RAIZ = path.resolve(import.meta.dirname, "..");
const llevar = (...args: string[]) => execFileSync(process.execPath, ["--disable-warning=ExperimentalWarning", "scripts/llevar.mjs", ...args], { cwd: RAIZ, encoding: "utf8" });

let proyecto: string;
const leer = (r: string) => readFileSync(path.join(proyecto, r), "utf8");

test.beforeEach(() => {
  proyecto = mkdtempSync(path.join(tmpdir(), "llevar-"));
  mkdirSync(path.join(proyecto, "src/app"), { recursive: true });
  writeFileSync(path.join(proyecto, "package.json"), JSON.stringify({ dependencies: { next: "16", tailwindcss: "4" } }));
  writeFileSync(path.join(proyecto, "src/app/globals.css"), '@import "tailwindcss";\n');
});
test.afterEach(() => rmSync(proyecto, { recursive: true, force: true }));

test("copia el tema, sus fuentes y los diseños elegidos", () => {
  const salida = llevar("mercado", proyecto);
  expect(leer("src/components/ui/boton.tsx")).toBe(readFileSync(path.join(RAIZ, "src/disenos/boton/bloque.tsx"), "utf8"));
  expect(leer("src/components/ui/campo-fecha.tsx")).toContain("Tira de días");
  expect(leer("src/app/globals.css")).toContain('@import "../estilo/tema.css";');
  const tema = leer("src/estilo/tema.css");
  for (const [, archivo] of tema.matchAll(/url\("\.\/([^"]+)"\)/g)) expect(existsSync(path.join(proyecto, "src/estilo", archivo)), archivo).toBe(true);
  expect(tema).toContain("Caprasimo");
  expect(tema).not.toContain("Archivo Variable");
  expect(salida).toContain("npm install react-aria-components @internationalized/date");
  expect(existsSync(path.join(proyecto, "src/pantallas"))).toBe(false);
});

test("nada de lo copiado depende del catálogo", () => {
  llevar("base", proyecto, "--con-pantallas");
  for (const r of ["components/ui/iconos.tsx", "components/ui/boton.tsx", "components/ui/tabla.tsx", "components/ui/campo-fecha.tsx", "components/ui/calendario.tsx", "components/ui/campo-rango.tsx", "components/ui/partes-calendario.tsx", "components/ui/grupo-opciones.tsx", "components/ui/disclosure.tsx", "components/ui/partes-disclosure.tsx", "components/ui/partes-grupo-opciones.tsx", "components/ui/horario.tsx", "components/ui/menu.tsx", "components/ui/dialogo.tsx", "components/ui/formulario.tsx", "components/ui/caja.tsx", "components/ui/portada.tsx", "components/ui/pestanas.tsx", "components/ui/perfil.tsx", "components/ui/partes-pestanas.tsx", "components/ui/partes-perfil.tsx", "components/ui/historial.tsx", "components/ui/filtros.tsx", "components/ui/avatar.tsx", "components/ui/campo-busqueda.tsx", "components/ui/partes-busqueda.tsx", "components/ui/servicios.tsx", "components/ui/precios.tsx", "components/ui/visita.tsx", "components/ui/partes-publicas.tsx", "components/ui/base-boton.tsx", "components/ui/grafico.tsx", "components/ui/resumen.tsx", "pantallas/lista.tsx", "pantallas/acceso.tsx", "pantallas/horario.tsx", "pantallas/marco.tsx", "pantallas/formulario.tsx", "pantallas/panel.tsx", "pantallas/publica.tsx", "pantallas/clientes.tsx", "pantallas/cliente.tsx", "pantallas/registrar-pago.tsx", "pantallas/formulario-cliente.tsx", "pantallas/ejemplos-clientes.ts", "pantallas/marco-publico.tsx", "pantallas/ejemplos-publicos.tsx", "pantallas/caja.tsx", "pantallas/ejemplos-ventas.tsx", "pantallas/formulario-reserva.tsx", "pantallas/formulario-turno.tsx"])
    expect(leer(`src/${r}`), r).not.toMatch(/@\/(catalogo|disenos|temas)\//);
});

test("copia el juego de íconos del estilo, con su licencia", () => {
  llevar("base", proyecto);
  const iconos = leer("src/components/ui/iconos.tsx");
  expect(iconos).toBe(readFileSync(path.join(RAIZ, "src/iconos/linea.tsx"), "utf8"));
  expect(iconos).toContain("MIT License");
});

test("el tema define todos los colores que usan los componentes", () => {
  llevar("base", proyecto, "--con-pantallas");
  const tema = leer("src/estilo/tema.css");
  const definidas = new Set([...tema.matchAll(/(--[\w-]+)\s*:/g)].map((m) => m[1]));
  const usadas = new Set([...tema.matchAll(/--(?:color|radius|shadow|font)-[\w-]+: (?:color-mix\([^;]*?)?var\((--[\w-]+)/g)].map((m) => m[1]));
  expect([...usadas].filter((v) => !definidas.has(v))).toEqual([]);
  expect(usadas.size).toBeGreaterThan(20);
});

test("respeta lo que cambiaste, salvo con --reemplazar", () => {
  llevar("base", proyecto);
  const boton = path.join(proyecto, "src/components/ui/boton.tsx");
  writeFileSync(boton, "// mío");
  expect(llevar("base", proyecto)).toContain("No los toqué");
  expect(readFileSync(boton, "utf8")).toBe("// mío");
  llevar("base", proyecto, "--reemplazar");
  expect(readFileSync(boton, "utf8")).toContain("Sólido");
});
