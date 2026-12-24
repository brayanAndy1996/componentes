import AxeBuilder from "@axe-core/playwright";
import { expect, test, type Page } from "@playwright/test";
import { DISENOS, type Elecciones } from "../src/temas/estilo.ts";
import { abrirVista, desborde, estilo } from "./util.ts";

async function abrir(page: Page, tabla: Elecciones["tabla"], casilla: Elecciones["casilla"], width: number) {
  const base = estilo("base");
  await page.setViewportSize({ width, height: 900 });
  await abrirVista(page, "lista", { ...base, disenos: { ...base.disenos, tabla, casilla } });
  await expect(page.getByText("11 reservas")).toBeVisible();
}
const fila = (page: Page, nombre: string) => page.getByRole("checkbox", { name: `Seleccionar ${nombre}` });
const todas = (page: Page) => page.getByRole("checkbox", { name: "Seleccionar todas" });

for (const tabla of DISENOS.tabla) {
  test(`${tabla}: marcar varias, todas y ninguna`, async ({ page }) => {
    await abrir(page, tabla, "amplia", 1280);
    await fila(page, "Valentina Rojas").check();
    await expect(page.getByText("1 seleccionada", { exact: true })).toBeVisible();
    expect(await todas(page).evaluate((c: HTMLInputElement) => c.indeterminate)).toBe(true);
    await todas(page).click();
    await expect(page.getByText("11 seleccionadas")).toBeVisible();
    await page.getByRole("button", { name: "Página siguiente" }).click();
    await expect(fila(page, "Abril Castillo")).toBeChecked();
    await todas(page).click();
    await expect(page.getByText(/seleccionadas/)).toBeHidden();
  });
}

test("confirmar y cancelar varias a la vez", async ({ page }) => {
  await abrir(page, "limpia", "compacta", 1280);
  await fila(page, "Lucía Fernández").check();
  await fila(page, "Camila Torres").check();
  await page.getByRole("button", { name: "Confirmar", exact: true }).click();
  await expect(page.getByRole("row", { name: /Lucía Fernández/ })).toContainText("Confirmada");
  await expect(page.getByRole("row", { name: /Camila Torres/ })).toContainText("Confirmada");
  await expect(fila(page, "Lucía Fernández")).not.toBeChecked();

  await fila(page, "Mateo Quispe").check();
  await fila(page, "Diego Salazar").check();
  await page.getByRole("button", { name: "Cancelar reservas" }).click();
  const alerta = page.getByRole("alertdialog", { name: "¿Cancelar 2 reservas?" });
  await expect(alerta).toContainText("Mateo Quispe y Diego Salazar");
  await alerta.getByRole("button", { name: "Sí, cancelar" }).click();
  await expect(page.getByRole("row", { name: /Mateo Quispe/ })).toContainText("Cancelada");
  await expect(page.getByRole("row", { name: /Diego Salazar/ })).toContainText("Cancelada");
});

test("lo que un filtro oculta no se cancela por error", async ({ page }) => {
  await abrir(page, "limpia", "compacta", 1280);
  await fila(page, "Mateo Quispe").check();
  await fila(page, "Diego Salazar").check();
  await page.getByRole("main").getByRole("searchbox").fill("mateo");
  await expect(page.getByText("1 seleccionada", { exact: true })).toBeVisible();
});

for (const tabla of DISENOS.tabla) {
  for (const casilla of DISENOS.casilla) {
    test(`${tabla} con casilla ${casilla}: accesible y sin desbordes, en PC y celular`, async ({ page }) => {
      for (const width of [1280, 360]) {
        await abrir(page, tabla, casilla, width);
        await todas(page).filter({ visible: true }).first().click();
        await expect(page.getByText("11 seleccionadas")).toBeVisible();
        await page.waitForTimeout(250); // termina la animación, para medir el contraste real
        expect(await desborde(page), `a ${width}px`).toBeLessThanOrEqual(0);
        const { violations } = await new AxeBuilder({ page }).analyze();
        expect(violations.map((v) => `${v.id}: ${v.nodes[0].html}`), `a ${width}px`).toEqual([]);
      }
    });
  }
}
