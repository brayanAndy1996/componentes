import { readFileSync } from "node:fs";
import AxeBuilder from "@axe-core/playwright";
import { expect, test, type Page } from "@playwright/test";
import { DISENOS } from "../src/temas/estilo.ts";
import { conBorrador, desborde, estilo } from "./util.ts";

const NOMBRES = { lista: "Lista", tarjetas: "Tarjetas" } as const;

async function abrir(page: Page, diseno: keyof typeof NOMBRES) {
  await conBorrador(page, estilo("base"));
  await page.goto("/componentes/grupo-casillas");
  await expect(page.locator("html")).toHaveAttribute("data-modo", "claro");
  const muestra = page.getByRole("listitem").filter({ has: page.getByRole("heading", { name: NOMBRES[diseno], exact: true }) });
  return { muestra, grupo: (name: string) => muestra.getByRole("group", { name }) };
}

for (const [id, modo] of [["base", "claro"], ["base", "oscuro"], ["mercado", "claro"], ["mercado", "oscuro"]] as const) {
  test(`grupo de casillas con ${id} ${modo}: accesible y sin desbordes`, async ({ page }) => {
    const errores: string[] = [];
    page.on("pageerror", (e) => errores.push(e.message));
    page.on("console", (m) => m.type() === "error" && errores.push(m.text()));
    await conBorrador(page, estilo(id), modo);
    await page.goto("/componentes/grupo-casillas");
    await expect(page.locator("html")).toHaveAttribute("data-modo", modo);
    for (const b of await page.getByRole("button", { name: "Guardar" }).all()) await b.click(); // muestra los errores
    await expect(page.getByText("Elige al menos un servicio.")).toHaveCount(2);
    for (const width of [360, 1024, 1440]) {
      await page.setViewportSize({ width, height: 900 });
      expect(await desborde(page), `a ${width}px`).toBeLessThanOrEqual(0);
      const cortados = await page.getByRole("group").evaluateAll((gs) => gs.filter((g) => g.scrollWidth > g.clientWidth).length);
      expect(cortados, `grupos cortados a ${width}px`).toBe(0);
    }
    await page.mouse.move(0, 0);
    await page.waitForTimeout(300); // que terminen las transiciones de color
    const { violations } = await new AxeBuilder({ page }).exclude("[inert]").analyze();
    expect(violations.map((v) => `${v.id}: ${v.nodes[0].html}`)).toEqual([]);
    expect(errores).toEqual([]);
  });
}

for (const diseno of DISENOS["grupo-casillas"]) {
  test(`${diseno}: seleccionar todas, parcial y lista de elegidos`, async ({ page }) => {
    const { muestra, grupo } = await abrir(page, diseno);
    const dias = grupo("Días de clase");
    const todos = dias.getByRole("checkbox", { name: "Todos los días" });
    await expect(todos).toBeChecked({ indeterminate: true });
    await todos.click();
    await expect(muestra.getByText("Elegidos: lunes, miércoles, viernes")).toBeVisible();
    await expect(todos).toBeChecked();
    await dias.getByText("Miércoles").click();
    await expect(muestra.getByText("Elegidos: lunes, viernes")).toBeVisible();
    await expect(todos).toBeChecked({ indeterminate: true });
    await todos.click();
    await todos.click();
    await expect(muestra.getByText("Elegidos: ninguno")).toBeVisible();
    await expect(todos).toBeChecked({ indeterminate: false, checked: false });
  });

  test(`${diseno}: obligatorio dentro de un formulario, con teclado`, async ({ page }) => {
    const { muestra, grupo } = await abrir(page, diseno);
    const servicios = grupo("Servicios (obligatorio)");
    const form = muestra.locator("form").filter({ hasText: "Servicios" });
    const valido = () => form.evaluate((f: HTMLFormElement) => f.checkValidity());
    const datos = () => form.evaluate((f: HTMLFormElement) => new FormData(f).getAll("servicios"));
    expect(await valido()).toBe(false);
    await muestra.getByRole("button", { name: "Guardar" }).click();
    await expect(servicios).toHaveAccessibleDescription("Elige al menos un servicio.");
    await expect(servicios.getByRole("checkbox", { name: "Clases" })).toHaveAttribute("aria-invalid", "true");

    await servicios.getByRole("checkbox", { name: "Clases" }).focus();
    await page.keyboard.press("Tab");
    await page.keyboard.press("Space");
    await expect(servicios.getByRole("checkbox", { name: "Nado libre" })).toBeChecked();
    await expect(muestra.getByText("Elige al menos un servicio.")).toBeHidden();
    expect(await valido()).toBe(true);
    expect(await datos()).toEqual(["libre"]);
    await expect(servicios.getByRole("checkbox", { name: "Casillero" })).toBeDisabled();
    await expect(servicios.getByRole("checkbox", { name: "Casillero" })).toHaveAccessibleDescription("No quedan libres este mes.");
  });

  test(`${diseno}: sin value lleva la cuenta solo, y vuelve al inicio con reset`, async ({ page }) => {
    const { grupo } = await abrir(page, diseno);
    const canales = grupo("Canales activos");
    const correo = canales.getByRole("checkbox", { name: "Correo" });
    const sms = canales.getByRole("checkbox", { name: "Mensaje de texto" });
    await expect(correo).toBeChecked();
    await correo.click();
    await sms.click();
    await expect(correo).not.toBeChecked();
    await expect(sms).toBeChecked();
    await canales.evaluate((g) => g.closest("form")!.reset());
    await expect(correo).toBeChecked();
    await expect(sms).not.toBeChecked();
    await sms.click(); // sigue funcionando después
    await expect(sms).toBeChecked();
    await expect(correo).toBeChecked();
  });

  test(`${diseno}: no depende del catálogo`, () => {
    for (const r of [`disenos/grupo-casillas/${diseno}.tsx`, "components/ui/partes-grupo-casillas.tsx"])
      expect(readFileSync(new URL(`../src/${r}`, import.meta.url), "utf8"), r).not.toMatch(/@\/(catalogo|disenos|temas)\//);
  });
}

test("tarjetas: se toca en cualquier parte", async ({ page }) => {
  const { grupo } = await abrir(page, "tarjetas");
  const ayuda = grupo("¿Cómo te avisamos?").getByText("Recibos y cambios de horario.");
  await ayuda.scrollIntoViewIfNeeded();
  const r = (await ayuda.boundingBox())!;
  await page.mouse.click(r.x + 20, r.y + r.height + 8);
  await expect(grupo("¿Cómo te avisamos?").getByRole("checkbox", { name: "Correo" })).toBeChecked();
});
