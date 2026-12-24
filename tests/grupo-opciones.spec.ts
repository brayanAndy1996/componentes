import { readFileSync } from "node:fs";
import AxeBuilder from "@axe-core/playwright";
import { expect, test, type Page } from "@playwright/test";
import { DISENOS } from "../src/temas/estilo.ts";
import { conBorrador, desborde, estilo } from "./util.ts";

const NOMBRES = { lista: "Lista", panel: "Panel", tarjetas: "Tarjetas", fichas: "Fichas" } as const;

async function abrir(page: Page, diseno: keyof typeof NOMBRES) {
  await conBorrador(page, estilo("base"));
  await page.goto("/componentes/grupo-opciones");
  await expect(page.locator("html")).toHaveAttribute("data-modo", "claro");
  const muestra = page.getByRole("listitem").filter({ has: page.getByRole("heading", { name: NOMBRES[diseno], exact: true }) });
  return { muestra, grupo: (name: string) => muestra.getByRole("radiogroup", { name }) };
}

for (const [id, modo] of [["base", "claro"], ["base", "oscuro"], ["mercado", "claro"], ["mercado", "oscuro"]] as const) {
  test(`grupo de opciones con ${id} ${modo}: accesible y sin desbordes`, async ({ page }) => {
    const errores: string[] = [];
    page.on("pageerror", (e) => errores.push(e.message));
    page.on("console", (m) => m.type() === "error" && errores.push(m.text()));
    await conBorrador(page, estilo(id), modo);
    await page.goto("/componentes/grupo-opciones");
    await expect(page.locator("html")).toHaveAttribute("data-modo", modo);
    for (const b of await page.getByRole("button", { name: "Guardar" }).all()) await b.click(); // muestra los errores
    await expect(page.getByText("Elige cómo lo entregamos.")).toHaveCount(DISENOS["grupo-opciones"].length);
    for (const width of [360, 1024, 1440]) {
      await page.setViewportSize({ width, height: 900 });
      expect(await desborde(page), `a ${width}px`).toBeLessThanOrEqual(0);
      const cortados = await page.getByRole("radiogroup").evaluateAll((gs) => gs.filter((g) => g.scrollWidth > g.clientWidth).length);
      expect(cortados, `grupos cortados a ${width}px`).toBe(0);
    }
    await page.mouse.move(0, 0);
    await page.waitForTimeout(300); // que terminen las transiciones de color
    const { violations } = await new AxeBuilder({ page }).exclude("[inert]").analyze();
    expect(violations.map((v) => `${v.id}: ${v.nodes[0].html}`)).toEqual([]);
    expect(errores).toEqual([]);
  });
}

for (const diseno of DISENOS["grupo-opciones"]) {
  test(`${diseno}: se elige una sola, tocando en cualquier parte o con las flechas`, async ({ page }) => {
    const { muestra, grupo } = await abrir(page, diseno);
    const planes = grupo("Elige tu plan");
    await expect(planes).toHaveAccessibleDescription("Puedes cambiarlo cuando quieras.");
    await expect(planes.getByRole("radio", { name: "Plan básico" })).toBeChecked();
    const ayuda = planes.getByText("8 clases al mes");
    await ayuda.scrollIntoViewIfNeeded();
    const r = (await ayuda.boundingBox())!;
    await page.mouse.click(r.x + 20, r.y + r.height / 2);
    await expect(muestra.getByText("Elegido: Plan frecuente")).toBeVisible();
    await expect(planes.getByRole("radio", { checked: true })).toHaveCount(1);
    await page.keyboard.press("ArrowDown");
    await expect(muestra.getByText("Elegido: Plan libre")).toBeVisible();
    await expect(planes.getByRole("radio", { name: "Plan libre" })).toBeFocused();
    await expect(planes.getByRole("radio", { name: "Plan libre" })).toHaveAccessibleDescription("Clases sin límite");
  });

  test(`${diseno}: obligatorio dentro de un formulario`, async ({ page }) => {
    const { muestra, grupo } = await abrir(page, diseno);
    const entrega = grupo("Entrega (obligatorio)");
    const form = muestra.locator("form").filter({ hasText: "Entrega" });
    const valido = () => form.evaluate((f: HTMLFormElement) => f.checkValidity());
    expect(await valido()).toBe(false);
    await muestra.getByRole("button", { name: "Guardar" }).click();
    await expect(entrega).toHaveAccessibleDescription("Elige cómo lo entregamos.");
    await expect(entrega).toHaveAttribute("aria-invalid", "true");
    await expect(entrega.getByRole("radio", { name: "Por agencia" })).toBeDisabled();
    await entrega.getByText("A domicilio").click();
    await expect(muestra.getByText("Elige cómo lo entregamos.")).toBeHidden();
    expect(await valido()).toBe(true);
    expect(await form.evaluate((f: HTMLFormElement) => [...new FormData(f)])).toEqual([["entrega", "domicilio"]]);
  });

  test(`${diseno}: en horizontal van en un renglón, y con reset vuelve al inicio`, async ({ page }) => {
    const { grupo } = await abrir(page, diseno);
    const turno = grupo("Turno");
    const alturas = await turno.getByRole("radio").evaluateAll((rs) => rs.map((r) => Math.round(r.getBoundingClientRect().top)));
    expect(new Set(alturas).size).toBe(1);
    const noche = turno.getByRole("radio", { name: "Noche" });
    const tarde = turno.getByRole("radio", { name: "Tarde" });
    await noche.click();
    await expect(noche).toBeChecked();
    await turno.evaluate((g) => g.closest("form")!.reset());
    await expect(tarde).toBeChecked();
    await expect(noche).not.toBeChecked();
    await noche.click(); // sigue funcionando después
    await expect(noche).toBeChecked();
    await expect(tarde).not.toBeChecked();
  });

  test(`${diseno}: muestra el precio y lo lee junto con la ayuda`, async ({ page }) => {
    const { grupo } = await abrir(page, diseno);
    const envio = grupo("Envío");
    await expect(envio.getByText("S/ 25")).toBeVisible();
    await expect(envio.getByRole("radio", { name: "Hoy" })).toHaveAccessibleDescription("En 2 horas S/ 25");
  });

  test(`${diseno}: no depende del catálogo`, () => {
    for (const r of [`disenos/grupo-opciones/${diseno}.tsx`, "components/ui/partes-grupo-opciones.tsx"])
      expect(readFileSync(new URL(`../src/${r}`, import.meta.url), "utf8"), r).not.toMatch(/@\/(catalogo|disenos|temas)\//);
  });
}

for (const diseno of ["tarjetas", "fichas"] as const) test(`${diseno}: muestra los íconos y se toca en cualquier parte`, async ({ page }) => {
  const { grupo } = await abrir(page, diseno);
  const planes = grupo("Elige tu plan");
  await expect(planes.locator("svg")).toHaveCount(3);
  const icono = planes.locator("svg").nth(2);
  await icono.scrollIntoViewIfNeeded();
  const r = (await icono.boundingBox())!;
  await page.mouse.click(r.x + r.width / 2, r.y + r.height / 2);
  await expect(planes.getByRole("radio", { name: "Plan libre" })).toBeChecked();
});
