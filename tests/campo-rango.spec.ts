import { readFileSync } from "node:fs";
import AxeBuilder from "@axe-core/playwright";
import { expect, test, type Page } from "@playwright/test";
import { DISENOS } from "../src/temas/estilo.ts";
import { conBorrador, desborde, estilo } from "./util.ts";

/* Miércoles 10 de marzo de 2027: la muestra empieza con 1 al 10 de marzo. */
const HOY = new Date("2027-03-10T12:00:00");
const NOMBRES = { clasico: "Clásico", atajos: "Con atajos" } as const;

async function abrir(page: Page, diseno: keyof typeof NOMBRES) {
  await page.clock.setFixedTime(HOY);
  await conBorrador(page, estilo("base"));
  await page.goto("/componentes/campo-rango");
  await expect(page.locator("html")).toHaveAttribute("data-modo", "claro");
  const muestra = page.getByRole("listitem").filter({ has: page.getByRole("heading", { name: NOMBRES[diseno], exact: true }) });
  const ventana = page.getByRole("dialog");
  return {
    muestra,
    ventana,
    boton: diseno === "clasico" ? muestra.getByRole("button", { name: "Abrir calendario" }) : muestra.getByRole("button", { name: /2027|Elegir fechas/ }),
    dia: (n: number) => ventana.locator("td > [role=button]:not([data-outside-month])").getByText(String(n), { exact: true }),
    marcados: ventana.locator("td > [data-selected]"),
  };
}

for (const [id, modo] of [["base", "claro"], ["base", "oscuro"], ["mercado", "claro"], ["mercado", "oscuro"]] as const) {
  test(`rango con ${id} ${modo}: accesible y sin desbordes, cerrado y abierto`, async ({ page }) => {
    const errores: string[] = [];
    page.on("pageerror", (e) => errores.push(e.message));
    page.on("console", (m) => m.type() === "error" && errores.push(m.text()));
    await page.clock.setFixedTime(HOY);
    await conBorrador(page, estilo(id), modo);
    await page.goto("/componentes/campo-rango");
    await expect(page.locator("html")).toHaveAttribute("data-modo", modo);
    for (const width of [1440, 360]) {
      await page.setViewportSize({ width, height: 900 });
      expect(await desborde(page), `a ${width}px`).toBeLessThanOrEqual(0);
    }
    const { violations } = await new AxeBuilder({ page }).exclude("[inert]").analyze();
    expect(violations.map((v) => `${v.id}: ${v.nodes[0].html}`)).toEqual([]);

    for (const nombre of ["Abrir calendario", /2027/]) {
      await page.locator("main").getByRole("button", { name: nombre }).first().click();
      const ventana = page.getByRole("dialog");
      await expect(ventana).toBeVisible();
      expect(await desborde(page), "abierto a 360px").toBeLessThanOrEqual(0);
      await expect(async () => {
        const abierta = await new AxeBuilder({ page }).include("[role=dialog]").analyze();
        expect(abierta.violations.map((v) => `${v.id}: ${v.nodes[0].html}`)).toEqual([]);
      }).toPass({ timeout: 5000 });
      await page.keyboard.press("Escape");
      await expect(ventana).toBeHidden();
    }
    expect(errores).toEqual([]);
  });
}

for (const diseno of DISENOS["campo-rango"]) {
  test(`${diseno}: se eligen el primer y el último día`, async ({ page }) => {
    const { ventana, boton, dia, marcados } = await abrir(page, diseno);
    await boton.click();
    await expect(marcados).toHaveCount(10);
    await dia(15).click();
    await expect(ventana).toBeVisible(); // falta el último
    await dia(19).click();
    await expect(ventana).toBeHidden();
    await boton.click();
    await expect(marcados).toHaveText(["15", "16", "17", "18", "19"]);
    // Al revés también vale: se ordena solo.
    await dia(24).click();
    await dia(22).click();
    await boton.click();
    await expect(marcados).toHaveText(["22", "23", "24"]);
  });

  test(`${diseno}: con el teclado, y pasando de un mes a otro`, async ({ page }) => {
    const { ventana, boton, dia, marcados } = await abrir(page, diseno);
    await boton.click();
    await dia(30).click();
    for (let i = 0; i < 3; i++) await page.keyboard.press("ArrowRight");
    await expect(ventana.getByRole("button", { name: /elegir año/ })).toContainText("abril de 2027");
    await page.keyboard.press("Enter");
    await expect(ventana).toBeHidden();
    await boton.click();
    await expect(ventana.getByRole("button", { name: /elegir año/ })).toContainText("marzo de 2027");
    await expect(marcados.filter({ hasText: "30" })).toHaveCount(1);
    await ventana.getByRole("button", { name: /elegir año/ }).click();
    await ventana.getByRole("button", { name: "2028" }).click();
    await expect(ventana.getByRole("button", { name: /elegir año/ })).toContainText("marzo de 2028");
  });

  test(`${diseno}: no depende del catálogo`, () => {
    expect(readFileSync(new URL(`../src/disenos/campo-rango/${diseno}.tsx`, import.meta.url), "utf8")).not.toMatch(/@\/(catalogo|disenos|temas)\//);
  });
}

test("clásico: se escriben las fechas, y avisa si están al revés", async ({ page }) => {
  const { muestra, boton, marcados } = await abrir(page, "clasico");
  const partes = muestra.getByRole("spinbutton");
  await expect(partes).toHaveCount(6);
  await partes.first().click();
  await page.keyboard.type("0503202708032027");
  await boton.click();
  await expect(marcados).toHaveText(["5", "6", "7", "8"]);
  await page.keyboard.press("Escape");
  await partes.first().click();
  await page.keyboard.type("20");
  await expect(muestra.getByText("La primera fecha debe ir antes que la segunda.")).toBeVisible();
  await partes.first().click();
  await page.keyboard.type("06");
  await expect(muestra.getByText("La primera fecha debe ir antes que la segunda.")).toBeHidden();
});

test("con atajos: los periodos de siempre a un toque", async ({ page }) => {
  const { ventana, boton } = await abrir(page, "atajos");
  for (const [atajo, texto] of [["Hoy", /^10 mar 2027$/], ["Últimos 7 días", /^4.10 mar 2027$/], ["Este mes", /^1.31 mar 2027$/], ["Mes pasado", /^1.28 feb 2027$/]] as const) {
    await boton.click();
    await ventana.getByRole("button", { name: atajo, exact: true }).click();
    await expect(ventana).toBeHidden();
    await expect(boton).toHaveText(texto);
    await boton.click();
    await expect(ventana.getByRole("button", { name: atajo, exact: true })).toHaveAttribute("aria-pressed", "true");
    await page.keyboard.press("Escape");
  }
});
