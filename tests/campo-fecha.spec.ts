import AxeBuilder from "@axe-core/playwright";
import { expect, test, type Page } from "@playwright/test";
import type { Elecciones } from "../src/temas/estilo.ts";
import { abrirVista, conBorrador, estilo } from "./util.ts";

/* Miércoles 10 de marzo de 2027: las reservas de ejemplo salen de ese día. */
const HOY = new Date("2027-03-10T12:00:00");

async function abrir(page: Page, diseno: Elecciones["campo-fecha"]) {
  const base = estilo("base");
  await page.clock.setFixedTime(HOY);
  await page.setViewportSize({ width: 1280, height: 900 });
  await abrirVista(page, "lista", { ...base, disenos: { ...base.disenos, "campo-fecha": diseno } });
  await expect(page.getByText("11 reservas")).toBeVisible();
}

test("clásico: se escribe con el teclado", async ({ page }) => {
  await abrir(page, "clasico");
  await page.getByRole("spinbutton").first().click();
  await page.keyboard.type("11032027");
  await expect(page.getByText("3 reservas")).toBeVisible();
});

test("clásico: se elige en el calendario", async ({ page }) => {
  await abrir(page, "clasico");
  await page.getByRole("button", { name: "Abrir calendario" }).click();
  await expect(page.getByRole("dialog")).toBeVisible();
  await expect(page.getByRole("dialog").getByText("marzo de 2027").first()).toBeVisible();
  await page.getByRole("gridcell").getByText("12", { exact: true }).click();
  await expect(page.getByRole("dialog")).toBeHidden();
  await expect(page.getByText("2 reservas")).toBeVisible();
});

test("atajos: hoy, mañana y otra fecha", async ({ page }) => {
  await abrir(page, "atajos");
  await page.getByRole("button", { name: "Hoy" }).click();
  await expect(page.getByText("4 reservas")).toBeVisible();
  await page.getByRole("button", { name: "Mañana" }).click();
  await expect(page.getByText("3 reservas")).toBeVisible();
  await page.getByRole("button", { name: "Otra fecha" }).click();
  await page.getByRole("gridcell").getByText("13", { exact: true }).click();
  await expect(page.getByText("1 reserva", { exact: true })).toBeVisible();
  await expect(page.getByRole("button", { name: "Otra fecha: 13 de marzo de 2027" })).toHaveText("13 mar");
});

test("tira: clic, flechas del teclado y cambio de semana", async ({ page }) => {
  await abrir(page, "tira");
  await expect(page.getByRole("radio")).toHaveCount(7);
  await page.getByText("10", { exact: true }).click();
  await expect(page.getByText("4 reservas")).toBeVisible();
  await page.keyboard.press("ArrowRight");
  await expect(page.getByRole("radio", { name: "jueves, 11 de marzo" })).toBeChecked();
  await expect(page.getByText("3 reservas")).toBeVisible();
  await page.getByRole("button", { name: "Semana siguiente" }).click();
  await expect(page.getByRole("radio", { name: "lunes, 15 de marzo" })).toBeVisible();
  await page.getByText("15", { exact: true }).click();
  await expect(page.getByText("Ninguna reserva coincide")).toBeVisible();
});

for (const id of ["base", "mercado"]) {
  test(`el calendario abierto se lee completo en la grilla: ${id}`, async ({ page }) => {
    await conBorrador(page, estilo(id));
    await page.setViewportSize({ width: 1440, height: 1000 });
    await page.goto("/componentes/campo-fecha");
    await page.getByRole("button", { name: "Abrir calendario" }).click(); // hoy viene elegido
    const calendario = page.getByRole("dialog");
    await expect(calendario.locator("[data-selected][data-today]")).toBeVisible();

    // Nada lo recorta: en el centro del último día se ve ese día, y no otra cosa.
    const visible = await calendario.locator("td > [role=button]:not([data-outside-month])").last().evaluate((dia) => {
      const { x, y, width, height } = dia.getBoundingClientRect();
      return dia.contains(document.elementFromPoint(x + width / 2, y + height / 2));
    });
    expect(visible, "el último día del mes se ve").toBe(true);

    await page.mouse.move(0, 0);
    await expect(async () => {
      const { violations } = await new AxeBuilder({ page }).include("[role=dialog]").withRules(["color-contrast"]).analyze();
      expect(violations.flatMap((v) => v.nodes.map((n) => n.html))).toEqual([]);
    }).toPass({ timeout: 5000 });
  });
}
