import { expect, test, type Page } from "@playwright/test";
import { DISENOS, type Elecciones } from "../src/temas/estilo.ts";
import { abrirVista, conBorrador, estilo } from "./util.ts";

async function abrir(page: Page, menu: Elecciones["menu"], width: number) {
  const base = estilo("base");
  await page.setViewportSize({ width, height: 800 });
  await abrirVista(page, "lista", { ...base, disenos: { ...base.disenos, menu } });
}

for (const diseno of DISENOS.menu) {
  test(`${diseno} en PC: marca la sección y lleva a otra`, async ({ page }) => {
    await abrir(page, diseno, 1280);
    const nav = page.getByRole("navigation", { name: "Principal" });
    await expect(nav).toHaveCount(1);
    await expect(nav.getByRole("link", { name: /Reservas/ })).toHaveAttribute("aria-current", "page");
    await nav.getByRole("link", { name: "Horario" }).click();
    await expect(page.getByRole("heading", { name: "Horario", level: 1 })).toBeVisible();
    await expect(nav.getByRole("link", { name: "Horario" })).toHaveAttribute("aria-current", "page");
    await page.getByRole("button", { name: "Cerrar sesión" }).click();
    await expect(page.getByRole("heading", { name: "Entra a tu cuenta" })).toBeVisible();
  });
}

for (const diseno of ["lateral", "superior"] as const) {
  test(`${diseno} en celular: el cajón se abre, se cierra con Escape y lleva a otra sección`, async ({ page }) => {
    await abrir(page, diseno, 390);
    await expect(page.getByRole("navigation", { name: "Principal" })).toHaveCount(0);
    const boton = page.getByRole("button", { name: "Abrir menú" });
    await boton.click();
    await expect(page.getByRole("dialog", { name: "Delfín Natación" })).toBeVisible();
    await page.keyboard.press("Escape");
    await expect(page.getByRole("dialog")).toBeHidden();
    await expect(boton).toBeFocused();
    await boton.click();
    await page.getByRole("dialog").getByRole("link", { name: "Horario" }).click();
    await expect(page.getByRole("dialog")).toBeHidden();
    await expect(page.getByRole("heading", { name: "Horario", level: 1 })).toBeVisible();
  });
}

test("inferior en celular: queda pegado abajo y no tapa lo que flota", async ({ page }) => {
  const base = estilo("base");
  await page.setViewportSize({ width: 390, height: 800 });
  await abrirVista(page, "horario", { ...base, disenos: { ...base.disenos, menu: "inferior", horario: "agenda" } });
  const nav = (await page.getByRole("navigation", { name: "Principal" }).boundingBox())!;
  expect(Math.round(nav.y + nav.height)).toBe(800);
  await page.getByRole("button").filter({ hasText: "Bebés, nivel 1" }).first().click();
  const detalle = (await page.getByRole("button", { name: "Cerrar detalle" }).boundingBox())!;
  expect(detalle.y + detalle.height).toBeLessThan(nav.y);
});

test("el menú de la vista previa cambia la pantalla del armador", async ({ page }) => {
  await conBorrador(page, estilo("mercado"));
  await page.goto("/armar");
  await page.getByRole("button", { name: "Lista con filtros" }).click();
  await page.frameLocator("iframe").getByRole("link", { name: "Horario" }).click();
  await expect(page.getByRole("button", { name: "Horario", exact: true })).toHaveAttribute("aria-pressed", "true");
  await expect(page.frameLocator("iframe").getByRole("heading", { name: "Horario", level: 1 })).toBeVisible();
});
