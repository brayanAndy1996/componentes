import AxeBuilder from "@axe-core/playwright";
import { expect, test, type Page } from "@playwright/test";
import { DISENOS, type Elecciones } from "../src/temas/estilo.ts";
import { abrirVista, desborde, estilo } from "./util.ts";

const base = estilo("base");
async function abrir(page: Page, disenos: Partial<Elecciones>, width = 1280) {
  await page.setViewportSize({ width, height: 800 });
  await abrirVista(page, "lista", { ...base, disenos: { ...base.disenos, ...disenos } });
}
const sinFallas = async (page: Page) => {
  const { violations } = await new AxeBuilder({ page }).analyze();
  return violations.map((v) => `${v.id}: ${v.nodes[0].html}`);
};

for (const dialogo of DISENOS.dialogo) {
  test(`${dialogo}: se abre, atrapa el foco, se cierra y lo devuelve`, async ({ page }) => {
    await abrir(page, { dialogo });
    const boton = page.getByRole("button", { name: "Nueva reserva" });
    const ventana = page.getByRole("dialog", { name: "Nueva reserva" });
    await boton.click();
    await expect(ventana).toBeVisible();
    for (let i = 0; i < 14; i++) await page.keyboard.press("Tab");
    expect(await ventana.evaluate((v) => v.contains(document.activeElement))).toBe(true);
    await page.keyboard.press("Escape");
    await expect(ventana).toBeHidden();
    await expect(boton).toBeFocused();

    await boton.click();
    await ventana.getByRole("button", { name: "Cerrar" }).click();
    await expect(ventana).toBeHidden();
    await boton.click();
    await expect(ventana).toBeVisible();
    await page.mouse.click(5, 5);
    await expect(ventana).toBeHidden();
  });

  test(`${dialogo}: una confirmación no se cierra tocando fuera`, async ({ page }) => {
    await abrir(page, { dialogo });
    await page.getByRole("button", { name: /Cancelar la reserva de Lucía/ }).click();
    const alerta = page.getByRole("alertdialog", { name: "¿Cancelar la reserva?" });
    await expect(alerta).toContainText("Lucía Fernández");
    await page.mouse.click(5, 5);
    await expect(alerta).toBeVisible();
    await alerta.getByRole("button", { name: "No, volver" }).click();
    await expect(alerta).toBeHidden();
    await expect(page.getByRole("row", { name: /Lucía Fernández/ })).toContainText("Pendiente");
  });

  test(`${dialogo} en celular: accesible, sin desbordes y con el botón de guardar a la vista`, async ({ page }) => {
    await abrir(page, { dialogo }, 360);
    await page.getByRole("button", { name: "Nueva reserva" }).click();
    const guardar = page.getByRole("button", { name: "Reservar" });
    await expect(guardar).toBeInViewport({ ratio: 1 });
    await page.waitForTimeout(300); // termina la animación, para medir el contraste real
    // El pie llega hasta el borde: nada del formulario asoma por debajo.
    const asoma = await page.getByRole("dialog").evaluate((v) => {
      const { left, bottom } = v.getBoundingClientRect();
      return !!document.elementFromPoint(left + 60, Math.min(bottom, innerHeight) - 6)?.closest("fieldset");
    });
    expect(asoma).toBe(false);
    expect(await desborde(page)).toBeLessThanOrEqual(0);
    expect(await sinFallas(page)).toEqual([]);
  });
}
