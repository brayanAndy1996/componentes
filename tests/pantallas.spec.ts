import AxeBuilder from "@axe-core/playwright";
import { expect, test } from "@playwright/test";
import { DISENOS, type Elecciones } from "../src/temas/estilo.ts";
import { abrirVista, desborde, estilo } from "./util.ts";

const base = estilo("base");

for (const id of ["base", "mercado", "botica"]) {
  for (const modo of ["claro", "oscuro"] as const) {
    test(`accesibilidad y ancho de las pantallas: ${id}, ${modo}`, async ({ page }) => {
      test.slow(); // son 9 pantallas en 3 anchos
      for (const pantalla of ["publica", "acceso", "panel", "caja", "lista", "clientes", "cliente", "horario", "formulario"] as const) {
        for (const width of [360, 768, 1280]) {
          await page.setViewportSize({ width, height: 800 });
          await abrirVista(page, pantalla, estilo(id), modo);
          expect(await desborde(page), `${pantalla} a ${width}px`).toBeLessThanOrEqual(0);
          if (width === 768) continue;
          const { violations } = await new AxeBuilder({ page }).analyze();
          expect(violations.map((v) => `${v.id}: ${v.nodes[0].html}`), `${pantalla} a ${width}px`).toEqual([]);
        }
      }
    });
  }
}

const MAS_DISENOS = Math.max(...Object.values(DISENOS).map((d) => d.length));
for (let i = 0; i < MAS_DISENOS; i++) {
  const disenos = Object.fromEntries(Object.entries(DISENOS).map(([t, d]) => [t, d[i % d.length]])) as Elecciones;
  test(`la lista filtra, ordena y pagina con: ${Object.values(disenos).join(", ")}`, async ({ page }) => {
    await page.setViewportSize({ width: 1280, height: 900 });
    await abrirVista(page, "lista", { ...base, disenos });
    const nombres = page.locator("tbody tr td:nth-child(2)"); // la primera es la casilla
    await expect(page.getByText("11 reservas")).toBeVisible();
    await expect(nombres).toHaveCount(7);

    await page.getByRole("button", { name: "Página siguiente" }).click();
    await expect(nombres).toHaveCount(4);

    await page.getByRole("button", { name: "Alumno" }).click();
    await expect(nombres.first()).toHaveText("Abril Castillo");
    await expect(page.getByRole("columnheader", { name: "Alumno" })).toHaveAttribute("aria-sort", "ascending");

    await page.getByRole("main").getByRole("searchbox").fill("lucia");
    await expect(page.getByText("1 reserva", { exact: true })).toBeVisible();
    await page.getByRole("button", { name: "Quitar filtros" }).click();

    await page.getByRole("button", { name: /Estado/ }).click();
    await page.getByRole("option", { name: "Pendiente" }).click();
    await expect(page.getByText("3 reservas")).toBeVisible();

    await page.getByRole("button", { name: /Cancelar la reserva de Lucía/ }).click();
    await page.getByRole("alertdialog", { name: "¿Cancelar la reserva?" }).getByRole("button", { name: "Sí, cancelar" }).click();
    await expect(page.getByText("2 reservas")).toBeVisible();
  });
}

test("el acceso avisa qué falta y muestra la respuesta", async ({ page }) => {
  await abrirVista(page, "acceso", base);
  await page.getByRole("button", { name: "Entrar" }).click();
  await expect(page.getByText("Escribe un correo válido")).toBeVisible();
  await expect(page.getByLabel("Correo")).toHaveAttribute("aria-invalid", "true");
  await page.getByLabel("Correo").fill("ana@correo.com");
  await page.getByLabel("Contraseña", { exact: true }).fill("secreta");
  await page.getByRole("button", { name: "Mostrar contraseña" }).click();
  await expect(page.getByLabel("Contraseña", { exact: true })).toHaveAttribute("type", "text");
  await page.getByRole("button", { name: "Entrar" }).click();
  await expect(page.getByRole("button", { name: "Entrando" })).toBeDisabled();
  await expect(page.getByRole("alert").filter({ hasText: "pantalla de muestra" })).toBeVisible();
});
