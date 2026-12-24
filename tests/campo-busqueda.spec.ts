import { readFileSync } from "node:fs";
import AxeBuilder from "@axe-core/playwright";
import { expect, test, type Page } from "@playwright/test";
import { DISENOS } from "../src/temas/estilo.ts";
import { abrirVista, conBorrador, desborde, estilo } from "./util.ts";

const NOMBRES = { clasica: "Clásica", pildora: "Píldora", "con-boton": "Con botón" } as const;

async function abrir(page: Page, diseno: keyof typeof NOMBRES) {
  await conBorrador(page, estilo("base"));
  await page.goto("/componentes/campo-busqueda");
  await expect(page.locator("html")).toHaveAttribute("data-modo", "claro");
  const muestra = page.getByRole("listitem").filter({ has: page.getByRole("heading", { name: NOMBRES[diseno], exact: true }) });
  return { muestra, campo: muestra.getByRole("searchbox", { name: "Buscar", exact: true }), hallados: muestra.getByRole("list", { name: "Resultados" }).getByRole("listitem") };
}

for (const [id, modo] of [["base", "claro"], ["base", "oscuro"], ["mercado", "claro"], ["mercado", "oscuro"]] as const) {
  test(`búsqueda con ${id} ${modo}: accesible y sin desbordes`, async ({ page }) => {
    const errores: string[] = [];
    page.on("pageerror", (e) => errores.push(e.message));
    page.on("console", (m) => m.type() === "error" && errores.push(m.text()));
    await conBorrador(page, estilo(id), modo);
    await page.goto("/componentes/campo-busqueda");
    await expect(page.locator("html")).toHaveAttribute("data-modo", modo);
    for (const width of [360, 1024, 1440]) {
      await page.setViewportSize({ width, height: 900 });
      expect(await desborde(page), `a ${width}px`).toBeLessThanOrEqual(0);
    }
    const { violations } = await new AxeBuilder({ page }).exclude("[inert]").analyze();
    expect(violations.map((v) => `${v.id}: ${v.nodes[0].html}`)).toEqual([]);
    expect(errores).toEqual([]);
  });
}

for (const diseno of DISENOS["campo-busqueda"]) {
  test(`${diseno}: busca, y se borra con el botón o con Escape`, async ({ page }) => {
    const { muestra, campo, hallados } = await abrir(page, diseno);
    const borrar = muestra.getByRole("button", { name: "Borrar la búsqueda" });
    const antes = await borrar.count(); // las otras muestras ya traen texto
    await expect(hallados).toHaveCount(5);
    await campo.fill("vitamina");
    await campo.press("Enter");
    await expect(hallados).toHaveCount(1);
    await expect(borrar).toHaveCount(antes + 1);

    await borrar.first().click();
    await expect(campo).toHaveValue("");
    await expect(campo).toBeFocused();
    await expect(borrar).toHaveCount(antes);

    await page.keyboard.type("venda");
    await page.keyboard.press("Escape");
    await expect(campo).toHaveValue("");
    await expect(campo).toBeFocused();
    await campo.press("Enter");
    await expect(hallados).toHaveCount(5);
  });

  test(`${diseno}: avisa que está buscando, el error y si está deshabilitada`, async ({ page }) => {
    const { muestra } = await abrir(page, diseno);
    await expect(muestra.getByRole("searchbox", { name: "Buscando" })).toHaveAttribute("aria-busy", "true");
    const conError = muestra.getByRole("searchbox", { name: "Con error" });
    await expect(conError).toHaveAttribute("aria-invalid", "true");
    await expect(conError).toHaveAccessibleDescription("Escribe al menos 3 letras.");
    await expect(muestra.getByRole("searchbox", { name: "Deshabilitada" })).toBeDisabled();
  });

  test(`${diseno}: filtra la lista de reservas`, async ({ page }) => {
    const base = estilo("base");
    await page.setViewportSize({ width: 360, height: 800 });
    await abrirVista(page, "lista", { ...base, disenos: { ...base.disenos, "campo-busqueda": diseno } });
    expect(await desborde(page)).toBeLessThanOrEqual(0);
    await expect(page.getByRole("button", { name: "Buscar", exact: true })).toHaveCount(0); // filtra sola
    await page.getByRole("main").getByRole("searchbox").fill("lucia");
    await expect(page.getByText("1 reserva", { exact: true })).toBeVisible();
    await page.getByRole("button", { name: "Borrar la búsqueda" }).click();
    await expect(page.getByText("11 reservas")).toBeVisible();
  });

  test(`${diseno}: no depende del catálogo`, () => {
    for (const r of [`disenos/campo-busqueda/${diseno}.tsx`, "components/ui/partes-busqueda.tsx"])
      expect(readFileSync(new URL(`../src/${r}`, import.meta.url), "utf8"), r).not.toMatch(/@\/(catalogo|disenos|temas)\//);
  });
}

test("con botón: busca al tocar el botón, no con cada letra", async ({ page }) => {
  const { muestra, campo, hallados } = await abrir(page, "con-boton");
  await campo.fill("vitamina");
  await expect(hallados).toHaveCount(5);
  await muestra.getByRole("button", { name: "Buscar", exact: true }).first().click();
  await expect(hallados).toHaveCount(1);
});
