import { expect, test, type Page } from "@playwright/test";
import type { Elecciones } from "../src/temas/estilo.ts";
import { abrirVista, estilo } from "./util.ts";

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
