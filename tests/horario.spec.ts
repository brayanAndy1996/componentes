import { expect, test, type Page } from "@playwright/test";
import type { Turno } from "../src/components/ui/tipos.ts";
import { enCarriles, rangoDeHoras, semanaDe } from "../src/lib/horario.ts";
import { DISENOS, type Elecciones } from "../src/temas/estilo.ts";
import { abrirVista, desborde, estilo } from "./util.ts";

const turno = (id: string, inicio: string, fin: string): Turno => ({ id, titulo: id, fecha: "2027-03-10", inicio, fin });

test("la semana empieza en lunes, también si la fecha es domingo", () => {
  expect(semanaDe("2027-03-14")).toEqual(semanaDe("2027-03-08"));
  expect(semanaDe("2027-03-14")[0]).toBe("2027-03-08");
});

test("los turnos que coinciden se reparten en carriles y los demás usan todo el ancho", () => {
  const r = enCarriles([turno("a", "09:00", "11:00"), turno("b", "09:30", "10:00"), turno("c", "10:00", "10:30"), turno("d", "11:00", "12:00")]);
  expect(r.map((x) => [x.turno.id, x.carril, x.carriles])).toEqual([["a", 0, 2], ["b", 1, 2], ["c", 1, 2], ["d", 0, 1]]);
  expect(enCarriles([])).toEqual([]);
  expect(rangoDeHoras([turno("a", "09:30", "11:15")])).toEqual([9, 12]);
});

/* Miércoles 10 de marzo de 2027. */
async function abrir(page: Page, diseno: Elecciones["horario"], width = 1280) {
  const base = estilo("base");
  await page.clock.setFixedTime(new Date("2027-03-10T15:20:00"));
  await page.setViewportSize({ width, height: 900 });
  await abrirVista(page, "horario", { ...base, disenos: { ...base.disenos, horario: diseno } });
}

/** El botón de una clase en un día ("miércoles, 10 de marzo"). */
const clase = (page: Page, titulo: string, dia: string) => page.getByRole("button", { name: `, ${dia}` }).filter({ hasText: titulo });

for (const diseno of DISENOS.horario) {
  test(`${diseno}: elegir, filtrar y cambiar de semana`, async ({ page }) => {
    await abrir(page, diseno);
    await expect(page.getByText("8–14 de marzo de 2027")).toBeVisible();

    const bebes = clase(page, "Bebés, nivel 1", "miércoles, 10 de marzo");
    await expect(bebes).toContainText("09:00");
    await bebes.click();
    await expect(bebes).toHaveAttribute("aria-pressed", "true");
    await expect(page.getByRole("button", { name: "Editar" })).toBeVisible();
    await page.getByRole("button", { name: "Cerrar detalle" }).click();
    await expect(page.getByRole("button", { name: "Editar" })).toBeHidden();

    await page.getByRole("button", { name: "Aquagym", exact: true }).click();
    await expect(bebes).toBeHidden();
    await expect(clase(page, "Aquagym", "martes, 9 de marzo")).toBeVisible();

    await page.getByRole("button", { name: "Semana siguiente" }).click();
    await expect(page.getByText("15–21 de marzo de 2027")).toBeVisible();
    await expect(clase(page, "Aquagym", "martes, 16 de marzo")).toBeVisible();
    await page.getByRole("button", { name: "Hoy", exact: true }).click();
    await expect(page.getByText("8–14 de marzo de 2027")).toBeVisible();
  });
}

test("calendario: los turnos a la misma hora no se tapan", async ({ page }) => {
  await abrir(page, "calendario");
  const [a, b] = await Promise.all(["Niños, nivel 1", "Niños, nivel 2"].map((t) => clase(page, t, "miércoles, 10 de marzo").boundingBox()));
  expect(a!.x + a!.width).toBeLessThanOrEqual(b!.x + 1);
  expect(b!.y).toBeGreaterThan(a!.y);
});

test("calendario en celular: un día a la vez", async ({ page }) => {
  await abrir(page, "calendario", 390);
  await expect(clase(page, "", "miércoles, 10 de marzo")).toHaveCount(3);
  await expect(clase(page, "", "jueves, 11 de marzo")).toHaveCount(0);
  await page.getByRole("button", { name: "jueves, 11 de marzo", exact: true }).click();
  await expect(clase(page, "", "jueves, 11 de marzo")).toHaveCount(4);
});

test("tablero en celular: abre en el día de hoy", async ({ page }) => {
  await abrir(page, "tablero", 390);
  await expect(page.getByRole("heading", { name: "miércoles 10" })).toBeInViewport({ ratio: 0.9 });
  expect(await desborde(page)).toBeLessThanOrEqual(0);
});
