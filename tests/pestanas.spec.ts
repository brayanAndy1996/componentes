import AxeBuilder from "@axe-core/playwright";
import { expect, test, type Locator, type Page } from "@playwright/test";
import { DISENOS } from "../src/temas/estilo.ts";
import { conBorrador, desborde, estilo } from "./util.ts";

async function abrir(page: Page, diseno: string, id = "base", modo: "claro" | "oscuro" = "claro") {
  await conBorrador(page, estilo(id), modo);
  await page.goto("/componentes/pestanas");
  await expect(page.locator("html")).toHaveAttribute("data-modo", modo);
  return {
    lista: (nombre: string) => page.getByRole("tablist", { name: `${nombre}, diseño ${diseno}` }),
    panel: (nombre: string) => page.getByRole("tabpanel", { name: nombre }),
  };
}

/** La marca que se desliza coincide con la pestaña elegida. */
const marcaEnSuSitio = (lista: Locator) =>
  expect
    .poll(() =>
      lista.evaluate((l) => {
        const marca = l.parentElement!.querySelector(":scope > [aria-hidden]")!.getBoundingClientRect();
        const tab = l.querySelector('[aria-selected="true"]')!.getBoundingClientRect();
        return Math.max(Math.abs(marca.x - tab.x), Math.abs(marca.y - tab.y), Math.abs(marca.width - tab.width), Math.abs(marca.height - tab.height));
      }),
    )
    .toBeLessThan(1);

for (const [id, modo] of [["base", "claro"], ["base", "oscuro"], ["mercado", "claro"], ["mercado", "oscuro"]] as const) {
  test(`pestañas con ${id} ${modo}: accesibles y sin desbordes`, async ({ page }) => {
    const errores: string[] = [];
    page.on("pageerror", (e) => errores.push(e.message));
    page.on("console", (m) => m.type() === "error" && errores.push(m.text()));
    await abrir(page, "linea", id, modo);
    for (const width of [360, 1024, 1440]) {
      await page.setViewportSize({ width, height: 900 });
      await page.waitForTimeout(350); // la lista vertical se acomoda al ancho
      expect(await desborde(page), `a ${width}px`).toBeLessThanOrEqual(0);
      const { violations } = await new AxeBuilder({ page }).analyze();
      expect(violations.map((v) => `${v.id}: ${v.nodes[0].html}`), `a ${width}px`).toEqual([]);
    }
    expect(errores).toEqual([]);
  });
}

for (const diseno of DISENOS.pestanas) {
  test(`${diseno}: al elegir, cambia el contenido y se mueve la marca`, async ({ page }) => {
    const { lista } = await abrir(page, diseno);
    const cobro = lista("Cobro");
    const raiz = cobro.locator("xpath=ancestor::*[@data-orientation][last()]");
    if (diseno !== "carpeta") await marcaEnSuSitio(cobro);
    await expect(raiz.getByRole("tabpanel")).toContainText("S/ 120 al mes");
    await cobro.getByRole("tab", { name: "Anual" }).click();
    await expect(raiz.getByRole("tabpanel")).toContainText("S/ 1,200 al año");
    await expect(raiz.getByText("S/ 120 al mes")).toHaveCount(0);
    if (diseno !== "carpeta") await marcaEnSuSitio(cobro);
    const anchos = await cobro.getByRole("tab").evaluateAll((ts) => ts.map((t) => Math.round(t.getBoundingClientRect().width)));
    expect(Math.abs(anchos[0] - anchos[1])).toBeLessThanOrEqual(1);
  });

  test(`${diseno}: en columna se mueve con flechas, salta la desactivada y en celular va arriba`, async ({ page }) => {
    await page.setViewportSize({ width: 1440, height: 900 });
    const { lista } = await abrir(page, diseno);
    const ajustes = lista("Ajustes");
    await expect(ajustes).toHaveAttribute("aria-orientation", "vertical");
    await expect(ajustes.getByRole("tab", { name: "Seguridad" })).toHaveAttribute("aria-disabled", "true");
    await ajustes.getByRole("tab", { name: "Cuenta" }).focus();
    await page.keyboard.press("ArrowDown");
    await expect(ajustes.getByRole("tab", { name: "Avisos" })).toHaveAttribute("aria-selected", "true");
    if (diseno !== "carpeta") await marcaEnSuSitio(ajustes);
    await page.setViewportSize({ width: 360, height: 800 });
    await expect(ajustes).toHaveAttribute("aria-orientation", "horizontal");
    await expect(ajustes.getByRole("tab", { name: "Avisos" })).toHaveAttribute("aria-selected", "true");
    if (diseno !== "carpeta") await marcaEnSuSitio(ajustes);
  });

  test(`${diseno}: si no entran, las flechas avanzan y la elegida queda a la vista`, async ({ page }) => {
    const { lista } = await abrir(page, diseno);
    const reportes = lista("Reportes");
    const caja = reportes.locator("xpath=../..");
    const flechas = caja.locator("xpath=../button");
    await expect(flechas).toHaveCount(1);
    await flechas.last().click();
    await expect(flechas).toHaveCount(2);
    await reportes.getByRole("tab", { name: "Resumen" }).focus();
    await page.keyboard.press("End");
    const ultima = reportes.getByRole("tab", { name: "Personal" });
    await expect(ultima).toHaveAttribute("aria-selected", "true");
    await expect(flechas).toHaveCount(1);
    await expect(ultima).toBeInViewport({ ratio: 1 });
  });
}
