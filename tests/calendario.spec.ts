import { readFileSync } from "node:fs";
import AxeBuilder from "@axe-core/playwright";
import { expect, test, type Page } from "@playwright/test";
import { DISENOS } from "../src/temas/estilo.ts";
import { abrirVista, conBorrador, desborde, estilo } from "./util.ts";

/* Miércoles 10 de marzo de 2027. */
const HOY = new Date("2027-03-10T12:00:00");
const NOMBRES = { sencillo: "Sencillo", completo: "Completo" } as const;

async function abrir(page: Page, diseno: keyof typeof NOMBRES) {
  await page.clock.setFixedTime(HOY);
  await conBorrador(page, estilo("base"));
  await page.goto("/componentes/calendario");
  await expect(page.locator("html")).toHaveAttribute("data-modo", "claro");
  const muestra = page.getByRole("listitem").filter({ has: page.getByRole("heading", { name: NOMBRES[diseno], exact: true }) });
  return {
    muestra,
    titulo: muestra.getByRole("button", { name: /elegir año/ }),
    dia: (n: number) => muestra.locator("td > [role=button]:not([data-outside-month])").getByText(String(n), { exact: true }),
    elegido: muestra.locator("td > [data-selected]"),
  };
}

for (const [id, modo] of [["base", "claro"], ["base", "oscuro"], ["mercado", "claro"], ["mercado", "oscuro"]] as const) {
  test(`calendario con ${id} ${modo}: accesible y sin desbordes, también en los años`, async ({ page }) => {
    const errores: string[] = [];
    page.on("pageerror", (e) => errores.push(e.message));
    page.on("console", (m) => m.type() === "error" && errores.push(m.text()));
    await conBorrador(page, estilo(id), modo);
    await page.goto("/componentes/calendario");
    await expect(page.locator("html")).toHaveAttribute("data-modo", modo);
    await expect(page.getByRole("grid")).toHaveCount(2);
    const revisar = async (que: string) => {
      const { violations } = await new AxeBuilder({ page }).exclude("[inert]").analyze();
      expect(violations.map((v) => `${v.id}: ${v.nodes[0].html}`), que).toEqual([]);
    };
    for (const width of [360, 1440]) {
      await page.setViewportSize({ width, height: 900 });
      expect(await desborde(page), `a ${width}px`).toBeLessThanOrEqual(0);
    }
    await revisar("los días");
    await page.getByRole("button", { name: /elegir año/ }).first().click();
    await expect(page.getByRole("group", { name: "Años" })).toBeVisible();
    await revisar("los años");
    expect(errores).toEqual([]);
  });
}

for (const diseno of DISENOS.calendario) {
  test(`${diseno}: cambia de mes y elige un día, con ratón y teclado`, async ({ page }) => {
    const { muestra, titulo, dia, elegido } = await abrir(page, diseno);
    await expect(titulo).toContainText("marzo de 2027");
    await dia(15).click();
    await expect(elegido).toHaveText("15");
    await page.keyboard.press("ArrowRight");
    await page.keyboard.press("ArrowDown");
    await page.keyboard.press("Enter");
    await expect(elegido).toHaveText("23");
    await muestra.getByRole("button", { name: "Siguiente" }).first().click();
    await expect(titulo).toContainText("abril de 2027");
    await muestra.getByRole("button", { name: "Anterior" }).first().click();
    await expect(titulo).toContainText("marzo de 2027");
  });

  test(`${diseno}: elige el año, con ratón y teclado`, async ({ page }) => {
    const { muestra, titulo } = await abrir(page, diseno);
    const anios = muestra.getByRole("group", { name: "Años" });
    await titulo.click();
    await expect(titulo).toHaveAttribute("aria-expanded", "true");
    const actual = anios.getByRole("button", { name: "2027" });
    await expect(actual).toHaveAttribute("aria-pressed", "true");
    await expect(actual).toBeFocused();
    await expect(actual).toBeInViewport();
    await anios.getByRole("button", { name: "2029" }).click();
    await expect(anios).toBeHidden();
    await expect(titulo).toContainText("marzo de 2029");
    await expect(muestra.locator("td > [role=button]:focus")).toHaveCount(1); // el foco vuelve a los días

    await titulo.click();
    await page.keyboard.press("ArrowUp");
    await page.keyboard.press("ArrowLeft");
    await expect(anios.getByRole("button", { name: "2025" })).toBeFocused();
    await page.keyboard.press("Enter");
    await expect(titulo).toContainText("marzo de 2025");

    await titulo.click();
    await page.keyboard.press("Home");
    await expect(anios.getByRole("button", { name: "1925" })).toBeInViewport();
    await page.keyboard.press("Escape");
    await expect(anios).toBeHidden();
    await expect(titulo).toContainText("marzo de 2025");
  });

  test(`${diseno}: se abre en el campo de fecha y filtra la lista`, async ({ page }) => {
    const base = estilo("base");
    await page.clock.setFixedTime(HOY);
    await page.setViewportSize({ width: 360, height: 800 });
    await abrirVista(page, "lista", { ...base, disenos: { ...base.disenos, "campo-fecha": "clasico", calendario: diseno } });
    await page.getByRole("button", { name: "Abrir calendario" }).click();
    const ventana = page.getByRole("dialog");
    await expect(ventana).toBeVisible();
    expect(await desborde(page)).toBeLessThanOrEqual(0);
    const caja = (await ventana.boundingBox())!;
    expect(caja.x).toBeGreaterThanOrEqual(0);
    expect(caja.x + caja.width).toBeLessThanOrEqual(360);

    // Escape en los años vuelve a los días, sin cerrar la ventana.
    await ventana.getByRole("button", { name: /elegir año/ }).click();
    await page.keyboard.press("Escape");
    await expect(ventana.getByRole("grid")).toBeVisible();
    await ventana.getByRole("gridcell").getByText("12", { exact: true }).click();
    await expect(ventana).toBeHidden();
    await expect(page.getByText("2 reservas")).toBeVisible();
  });

  test(`${diseno}: no depende del catálogo`, () => {
    for (const r of [`disenos/calendario/${diseno}.tsx`, "components/ui/partes-calendario.tsx"])
      expect(readFileSync(new URL(`../src/${r}`, import.meta.url), "utf8"), r).not.toMatch(/@\/(catalogo|disenos|temas)\//);
  });
}

test("completo: los saltos mueven sin elegir, y los atajos eligen y borran", async ({ page }) => {
  const { muestra, titulo, elegido } = await abrir(page, "completo");
  const boton = (name: string) => muestra.getByRole("button", { name, exact: true });
  await expect(boton("Borrar")).toBeDisabled();
  await boton("Próx. semana").click();
  await expect(muestra.locator("td > [data-focused]")).toHaveText("15");
  await boton("Próx. mes").click();
  await expect(titulo).toContainText("abril de 2027");
  await expect(elegido).toHaveCount(0);
  await expect(muestra.getByText("Ninguna fecha elegida")).toBeVisible();

  await boton("Navidad").click();
  await expect(titulo).toContainText("diciembre de 2027");
  await expect(elegido).toHaveText("25");
  await expect(muestra.getByText("Fecha elegida: 25 de diciembre de 2027")).toBeVisible();
  await boton("Hoy").click();
  await expect(titulo).toContainText("marzo de 2027");
  await expect(elegido).toHaveCount(0); // sigue elegida Navidad, en otro mes
  await boton("Elegir hoy").click();
  await expect(elegido).toHaveText("10");
  await boton("Borrar").click();
  await expect(elegido).toHaveCount(0);
  await expect(muestra.getByText("Ninguna fecha elegida")).toBeVisible();
});
