import AxeBuilder from "@axe-core/playwright";
import { expect, test, type Page } from "@playwright/test";
import { DISENOS } from "../src/temas/estilo.ts";
import { conBorrador, desborde, estilo } from "./util.ts";

const NOMBRES = { pildora: "Píldora", barra: "Barra" } as const;

async function abrir(page: Page, diseno: keyof typeof NOMBRES) {
  await conBorrador(page, estilo("base"));
  await page.goto("/componentes/disclosure");
  await expect(page.locator("html")).toHaveAttribute("data-modo", "claro");
  return page.getByRole("listitem").filter({ has: page.getByRole("heading", { name: NOMBRES[diseno], exact: true }) });
}

for (const [id, modo] of [["base", "claro"], ["base", "oscuro"], ["mercado", "claro"], ["mercado", "oscuro"]] as const) {
  test(`disclosure con ${id} ${modo}: accesible y sin desbordes, cerrado y abierto`, async ({ page }) => {
    const errores: string[] = [];
    page.on("pageerror", (e) => errores.push(e.message));
    page.on("console", (m) => m.type() === "error" && errores.push(m.text()));
    await conBorrador(page, estilo(id), modo);
    await page.goto("/componentes/disclosure");
    await expect(page.locator("html")).toHaveAttribute("data-modo", modo);
    const revisar = async () => {
      await page.mouse.move(0, 0);
      await page.waitForTimeout(400); // que terminen las transiciones
      for (const width of [360, 1024, 1440]) {
        await page.setViewportSize({ width, height: 900 });
        expect(await desborde(page), `a ${width}px`).toBeLessThanOrEqual(0);
      }
      const { violations } = await new AxeBuilder({ page }).analyze();
      expect(violations.map((v) => `${v.id}: ${v.nodes[0].html}`)).toEqual([]);
    };
    await revisar();
    for (const titulo of ["Ver la carta en tu celular", "Detalles del envío"])
      for (const b of await page.getByRole("button", { name: titulo }).all()) await b.click();
    await expect(page.getByRole("img", { name: "Código QR de la carta" })).toHaveCount(2);
    await revisar();
    expect(errores).toEqual([]);
  });
}

for (const diseno of DISENOS.disclosure) {
  test(`${diseno}: abre y cierra, con mouse y teclado`, async ({ page }) => {
    const muestra = await abrir(page, diseno);
    const boton = muestra.getByRole("heading", { name: "Detalles del envío" }).getByRole("button");
    const texto = muestra.getByText("Despachamos en 2 días hábiles.");
    await expect(boton).toHaveAttribute("aria-expanded", "false");
    await expect(texto).toBeHidden();
    await boton.click();
    await expect(boton).toHaveAttribute("aria-expanded", "true");
    await expect(texto).toBeVisible();
    await expect(muestra.getByRole("group", { name: "Detalles del envío" })).toContainText("Despachamos");
    await page.keyboard.press("Enter");
    await expect(texto).toBeHidden();
    await page.keyboard.press("Space");
    await expect(texto).toBeVisible();
  });

  test(`${diseno}: cerrado, su contenido no recibe el foco`, async ({ page }) => {
    const muestra = await abrir(page, diseno);
    const qr = muestra.getByRole("button", { name: "Ver la carta en tu celular" });
    const descargar = muestra.getByRole("button", { name: "Descargar la carta" });
    await qr.focus();
    await page.keyboard.press("Tab");
    await expect(muestra.getByRole("button", { name: "Detalles del envío" })).toBeFocused();
    await qr.click();
    await expect(descargar).toBeVisible();
    await page.keyboard.press("Tab");
    await expect(descargar).toBeFocused();
    await expect(muestra.getByRole("button", { name: "Cambios y devoluciones" })).toBeDisabled();
  });
}
