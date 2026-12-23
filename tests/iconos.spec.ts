import { execFileSync } from "node:child_process";
import path from "node:path";
import AxeBuilder from "@axe-core/playwright";
import { expect, test } from "@playwright/test";
import { buscarIconos } from "../src/iconos/buscar.ts";
import { ICONOS } from "../src/iconos/lista.ts";
import { conBorrador, desborde, estilo } from "./util.ts";

const ANTERIORES = "calendario izquierda derecha abajo arriba ordenar buscar mas check cerrar correo candado ver ocultar editar borrar inicio personas salir menu puntos reloj lista tarjeta copiar sol luna".split(" ");

test("los archivos generados están al día con la lista", () => {
  execFileSync(process.execPath, ["--disable-warning=ExperimentalWarning", "scripts/iconos.mjs", "--revisar"], { cwd: path.resolve(import.meta.dirname, ".."), stdio: "pipe" });
});

test("siguen estando los nombres que ya se usaban", () => {
  const nombres = ICONOS.map((i) => i.nombre);
  expect(ANTERIORES.filter((n) => !nombres.includes(n))).toEqual([]);
});

test("el buscador ignora tildes y mayúsculas, y entiende sinónimos y plurales", () => {
  expect(buscarIconos("")).toHaveProperty("size", ICONOS.length);
  expect(buscarIconos("CÁPSULA")).toContain("pastilla");
  expect(buscarIconos("capsula")).toContain("pastilla");
  expect(buscarIconos("pastillas")).toContain("pastilla");
  expect(buscarIconos("delivery")).toContain("moto");
  expect(buscarIconos("alberca")).toContain("piscina");
  expect([...buscarIconos("reserva cancelada")]).toEqual(["calendario-cancelar"]);
  expect(buscarIconos("zzz").size).toBe(0);
});

for (const juego of ["Línea", "Sharp"]) {
  test(`${juego}: cada nombre dibuja algo, sin salirse y con el color del texto`, async ({ page }) => {
    await page.goto("/iconos");
    const boton = page.getByRole("button", { name: juego, exact: true });
    await expect(async () => {
      await boton.click();
      await expect(boton).toHaveAttribute("aria-pressed", "true", { timeout: 500 });
    }).toPass();
    const medidas = await page.locator("main li button").evaluateAll((botones) =>
      botones.map((b) => {
        const svg = b.querySelector("svg")!;
        const caja = svg.viewBox.baseVal;
        const linea = svg.getAttribute("fill") === "none";
        const d = svg.querySelector("path")!.getBBox();
        const borde = linea ? 0.75 : 0;
        const u = 24 / caja.width;
        return {
          nombre: b.getAttribute("aria-label")!.replace("Copiar ", ""),
          mayor: (Math.max(d.width, d.height) + borde * 2) * u,
          sale: Math.max(caja.x - d.x + borde, caja.y - d.y + borde, d.x + d.width + borde - caja.x - caja.width, d.y + d.height + borde - caja.y - caja.height) * u,
          color: linea ? svg.getAttribute("stroke") : svg.getAttribute("fill"),
        };
      }),
    );
    expect(medidas.map((m) => m.nombre)).toEqual(ICONOS.map((i) => i.nombre));
    expect(medidas.filter((m) => m.mayor < 8 || m.sale > 0.05 || m.color !== "currentColor")).toEqual([]);
  });
}

test("se busca, se copia y avisa", async ({ page, context }) => {
  await context.grantPermissions(["clipboard-read", "clipboard-write"]);
  await page.goto("/iconos");
  const campo = page.getByLabel("Buscar ícono");
  await expect(async () => {
    await campo.fill("cápsula");
    await expect(page.getByText("1 ícono", { exact: true })).toBeVisible({ timeout: 500 });
  }).toPass();
  await page.getByRole("button", { name: "Copiar pastilla" }).click();
  await expect(page.getByText('Copiado: <Icono de="pastilla" />')).toBeVisible();
  expect(await page.evaluate(() => navigator.clipboard.readText())).toBe('<Icono de="pastilla" />');
  await expect(page.getByRole("group", { name: "pastilla en varios tamaños" })).toBeVisible();
  await campo.fill("zzz");
  await expect(page.getByText("Ningún ícono coincide")).toBeVisible();
});

test("el tamaño elegido se aplica a la grilla", async ({ page }) => {
  await page.goto("/iconos");
  const icono = page.getByRole("button", { name: "Copiar piscina" }).locator("svg");
  for (const px of ["16", "20", "32"]) {
    await expect(async () => {
      await page.getByRole("button", { name: px, exact: true }).click();
      await expect(icono).toHaveCSS("width", `${px}px`, { timeout: 500 });
    }).toPass();
  }
});

for (const [id, modo] of [["base", "claro"], ["mercado", "oscuro"]] as const) {
  test(`página de íconos con ${id} ${modo}: accesible y sin desbordes`, async ({ page }) => {
    const errores: string[] = [];
    page.on("pageerror", (e) => errores.push(e.message));
    page.on("console", (m) => m.type() === "error" && errores.push(m.text()));
    await conBorrador(page, estilo(id), modo);
    await page.goto("/iconos");
    await expect(page.locator("html")).toHaveAttribute("data-modo", modo);
    for (const width of [360, 1024, 1440]) {
      await page.setViewportSize({ width, height: 900 });
      expect(await desborde(page), `a ${width}px`).toBeLessThanOrEqual(0);
    }
    const { violations } = await new AxeBuilder({ page }).analyze();
    expect(violations.map((v) => `${v.id}: ${v.nodes[0].html}`)).toEqual([]);
    expect(errores).toEqual([]);
  });
}
