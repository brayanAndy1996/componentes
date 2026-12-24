import { expect, test, type Page } from "@playwright/test";
import { DISENOS, type Elecciones } from "../src/temas/estilo.ts";
import { abrirVista, estilo } from "./util.ts";

const base = estilo("base");
async function abrir(page: Page, pantalla: "lista" | "horario" | "formulario", disenos: Partial<Elecciones>) {
  await page.clock.setFixedTime(new Date("2027-03-10T12:00:00"));
  await page.setViewportSize({ width: 1280, height: 900 });
  await abrirVista(page, pantalla, { ...base, disenos: { ...base.disenos, ...disenos } });
}
const siguiente = (page: Page) => page.getByRole("button", { name: "Siguiente", exact: true }).click();

for (const formulario of DISENOS.formulario) {
  const pasos = formulario === "pasos";

  test(`${formulario}: avisa lo que falta, lleva el foco y guarda`, async ({ page }) => {
    await abrir(page, "formulario", { formulario });
    await page.getByRole("button", { name: pasos ? "Siguiente" : "Reservar", exact: true }).click();
    await expect(page.getByText("Escribe el nombre del alumno.")).toBeVisible();
    const nombre = page.getByLabel("Nombre completo");
    await expect(nombre).toBeFocused();
    await nombre.fill("Ana Pérez");
    await expect(page.getByText("Escribe el nombre del alumno.")).toBeHidden();
    await page.getByLabel("Teléfono").fill("555 0199");
    if (pasos) {
      await siguiente(page);
      await expect(page.getByText("Paso 2 de 3")).toBeVisible();
      await siguiente(page);
      await expect(page.getByText("Elige una opción.")).toBeVisible();
    }
    await page.getByRole("button", { name: /Clase/ }).click();
    await page.getByRole("option", { name: "Adultos, inicial" }).click();
    await page.getByRole("spinbutton").first().click();
    await page.keyboard.type("12032027");
    await page.getByLabel("Hora", { exact: true }).fill("18:30");
    if (pasos) await siguiente(page);
    await page.getByLabel(/Algo que debamos saber/).fill("Primera vez");
    await page.getByRole("button", { name: "Reservar" }).click();

    await expect(page.getByRole("heading", { name: "Reservas", level: 1 })).toBeVisible();
    const fila = page.getByRole("row", { name: /Ana Pérez/ });
    await expect(fila).toContainText("Adultos, inicial");
    await expect(fila).toContainText("vie, 12 mar");
    await expect(fila).toContainText("18:30");
  });
}

test("por pasos: volver atrás no pierde lo escrito", async ({ page }) => {
  await abrir(page, "formulario", { formulario: "pasos" });
  await page.getByLabel("Nombre completo").fill("Ana Pérez");
  await page.getByLabel("Teléfono").fill("555 0199");
  await siguiente(page);
  await page.getByRole("button", { name: "Anterior" }).click();
  await expect(page.getByLabel("Nombre completo")).toHaveValue("Ana Pérez");
});

for (const formulario of DISENOS.formulario) {
  test(`editar una reserva desde la lista, con el formulario ${formulario}`, async ({ page }) => {
    await abrir(page, "lista", { formulario, dialogo: "lateral" });
    await page.getByRole("button", { name: "Editar la reserva de Mateo Quispe" }).click();
    const ventana = page.getByRole("dialog", { name: "Editar reserva" });
    await expect(ventana.getByLabel("Nombre completo")).toHaveValue("Mateo Quispe");
    await ventana.getByLabel("Nombre completo").fill("Mateo Quispe Ríos");
    if (formulario === "pasos") {
      await siguiente(page);
      await siguiente(page);
    }
    await ventana.getByRole("button", { name: "Guardar cambios" }).click();
    await expect(ventana).toBeHidden();
    await expect(page.getByRole("row", { name: /Mateo Quispe Ríos/ })).toBeVisible();
    await expect(page.getByText("11 reservas")).toBeVisible();
  });
}

test("una clase nueva aparece en el horario, y no puede terminar antes de empezar", async ({ page }) => {
  await abrir(page, "horario", {});
  await page.getByRole("button", { name: "Nueva clase" }).click();
  const ventana = page.getByRole("dialog", { name: "Nueva clase" });
  await ventana.getByLabel("Nombre").fill("Rescate acuático");
  await ventana.getByRole("button", { name: /Grupo/ }).click();
  await page.getByRole("option", { name: "Adultos" }).click();
  await ventana.getByLabel("Empieza").fill("12:00");
  await ventana.getByLabel("Termina").fill("11:00");
  await ventana.getByRole("button", { name: "Agregar" }).click();
  await expect(ventana.getByText("Debe terminar después de empezar.")).toBeVisible();
  await ventana.getByLabel("Termina").fill("13:00");
  await ventana.getByRole("button", { name: "Agregar" }).click();
  await expect(ventana).toBeHidden();
  await expect(page.getByRole("button", { name: ", miércoles, 10 de marzo" }).filter({ hasText: "Rescate acuático" })).toBeVisible();
});
