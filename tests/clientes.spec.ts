import AxeBuilder from "@axe-core/playwright";
import { expect, test } from "@playwright/test";
import { DISENOS } from "../src/temas/estilo.ts";
import { abrirVista, desborde, estilo } from "./util.ts";

const base = estilo("base");

test("busca por nombre o teléfono, filtra y dice cuánto hay por cobrar", async ({ page }) => {
  await abrirVista(page, "clientes", base);
  await expect(page.getByText(/11 clientes\. Por cobrar: S\/\s540\.00/)).toBeVisible();
  const buscar = page.getByRole("main").getByRole("searchbox", { name: "Buscar" });
  await buscar.fill("lucia");
  await expect(page.getByText(/^1 cliente\. Por cobrar: S\/\s180\.00/)).toBeVisible();
  await buscar.fill("0111");
  await expect(page.getByRole("link", { name: "Mateo Quispe", exact: true })).toBeVisible();
  await expect(page.getByText("1 cliente", { exact: true })).toBeVisible();
  await page.getByRole("button", { name: "Quitar filtros" }).click();

  await page.getByRole("region", { name: "Filtros" }).getByRole("button", { name: /Plan/ }).click();
  await page.getByRole("option", { name: "Mensualidad niños" }).click();
  await expect(page.getByRole("button", { name: /^Deben/ })).toHaveText("Deben2"); // cuenta solo los de ese plan
  await page.getByRole("button", { name: /^Deben/ }).click();
  await expect(page.locator("tbody tr")).toHaveCount(2);
  await expect(page.locator("tbody tr").first()).toContainText(/Debe S\/\s180\.00/);
});

test("registra un pago por partes y el cliente queda al día", async ({ page }) => {
  await abrirVista(page, "clientes", base);
  await page.getByRole("button", { name: "Registrar pago de Lucía Fernández" }).click();
  const ventana = page.getByRole("dialog", { name: "Registrar pago" });
  const monto = ventana.getByLabel("Monto");
  await expect(monto).toHaveValue("180.00");
  await monto.fill("200");
  await ventana.getByRole("button", { name: "Registrar pago" }).click();
  await expect(ventana.getByText(/No puede ser más de lo que debe/)).toBeVisible();
  await expect(monto).toBeFocused();
  await monto.fill("0");
  await ventana.getByRole("button", { name: "Registrar pago" }).click();
  await expect(ventana.getByText("Escribe un monto, como 50 o 50.50.")).toBeVisible();
  await monto.fill("100,50");
  await expect(ventana.getByText(/deberá S\/\s79\.50/)).toBeVisible();
  await ventana.getByRole("button", { name: "Registrar pago" }).click();
  await expect(ventana).toBeHidden();

  await page.getByRole("link", { name: "Lucía Fernández", exact: true }).click();
  await expect(page.getByRole("heading", { level: 1, name: "Lucía Fernández" })).toBeVisible();
  await expect(page.getByText(/^Debe S\/\s79\.50$/)).toBeVisible();
  await page.getByRole("button", { name: "Registrar pago" }).click();
  await expect(monto).toHaveValue("79.50");
  await ventana.getByRole("button", { name: "Registrar pago" }).click();
  await expect(page.getByText("Al día", { exact: true })).toBeVisible();
  await page.getByRole("tab", { name: "Cuenta" }).click();
  // Lo último va primero, cada línea con el saldo que dejó.
  await expect(page.locator("tbody tr").nth(0)).toContainText(/Pago con efectivo.*79\.50.*S\/\s0\.00/);
  await expect(page.locator("tbody tr").nth(1)).toContainText(/Pago con efectivo.*100\.50.*S\/\s79\.50/);
  await page.getByRole("link", { name: "Clientes" }).first().click();
  await expect(page.getByText(/Por cobrar: S\/\s360\.00/)).toBeVisible();
});

test("agrega un cliente nuevo, sin repetir teléfonos", async ({ page }) => {
  await abrirVista(page, "clientes", base);
  await page.getByRole("button", { name: "Nuevo cliente" }).click();
  const ventana = page.getByRole("dialog", { name: "Nuevo cliente" });
  await ventana.getByRole("button", { name: "Guardar cliente" }).click();
  await expect(ventana.getByText("Escribe el nombre.")).toBeVisible();
  await expect(ventana.getByLabel("Nombre completo")).toBeFocused();
  await ventana.getByLabel("Nombre completo").fill("Ana Torres");
  await ventana.getByLabel("Teléfono").fill("+51 555-0112");
  await ventana.getByRole("button", { name: "Guardar cliente" }).click();
  await expect(ventana.getByText("Ese teléfono ya es de Lucía Fernández.")).toBeVisible();
  await ventana.getByLabel("Teléfono").fill("555 0199");
  await ventana.getByRole("button", { name: "Guardar cliente" }).click();
  await expect(page.getByText(/^12 clientes/)).toBeVisible();
  await page.getByRole("link", { name: "Ana Torres", exact: true }).click();
  await expect(page.getByText("Todavía no tiene reservas.")).toBeVisible();
  await page.getByRole("tab", { name: "Cuenta" }).click();
  await expect(page.getByText("Todavía no hay cobros ni pagos.")).toBeVisible();
});

test("desde la ficha: reserva con sus datos, edita y guarda notas", async ({ page }) => {
  await page.clock.setFixedTime(new Date("2027-03-10T12:00:00"));
  await abrirVista(page, "clientes", base);
  await page.getByRole("link", { name: "Mateo Quispe", exact: true }).click();
  await page.getByRole("button", { name: "Nueva reserva" }).click();
  const reserva = page.getByRole("dialog", { name: "Nueva reserva" });
  await expect(reserva.getByLabel("Nombre completo")).toHaveValue("Mateo Quispe");
  await expect(reserva.getByLabel("Teléfono")).toHaveValue("555 0111");
  await reserva.getByRole("button", { name: /Clase/ }).click();
  await page.getByRole("option", { name: "Niños, nivel 3" }).click();
  await reserva.getByRole("group", { name: "Día" }).getByRole("spinbutton").first().click();
  await page.keyboard.type("15032027");
  await reserva.getByLabel("Hora").fill("17:00");
  await reserva.getByRole("button", { name: "Reservar" }).click();
  const proximas = page.getByRole("group", { name: "Próximas" });
  await expect(proximas.getByRole("listitem")).toHaveCount(2);
  await expect(proximas.getByRole("listitem").last()).toContainText(/Niños, nivel 3.*15 mar/);

  await page.getByRole("button", { name: "Editar" }).click();
  await page.getByRole("dialog").getByLabel("Teléfono").fill("555 0777");
  await page.getByRole("button", { name: "Guardar cambios" }).click();
  await expect(page.getByRole("link", { name: "555 0777" })).toHaveAttribute("href", "tel:5550777");
  await expect(page.getByRole("group", { name: "Anteriores" }).getByRole("listitem")).toHaveCount(4); // no pierde su historial

  await page.getByRole("tab", { name: "Notas" }).click();
  const guardar = page.getByRole("button", { name: "Guardar notas" });
  await expect(guardar).toBeDisabled();
  await page.getByLabel("Lo que el equipo debe saber").fill("Viene con su hermano.");
  await guardar.click();
  await expect(page.getByText("Notas guardadas")).toBeVisible();
  await page.getByRole("tab", { name: "Reservas" }).click();
  await page.getByRole("tab", { name: "Notas" }).click();
  await expect(page.getByLabel("Lo que el equipo debe saber")).toHaveValue("Viene con su hermano.");
});

test("el recordatorio de pago lleva el nombre y el monto", async ({ page }) => {
  await abrirVista(page, "clientes", base);
  const enlace = page.getByRole("link", { name: "Recordar el pago a Lucía Fernández por WhatsApp" });
  const direccion = new URL((await enlace.getAttribute("href"))!);
  expect(direccion.pathname).toBe("/515550112");
  expect(direccion.searchParams.get("text")).toMatch(/Hola, Lucía Fernández\..*S\/\s180\.00 en Delfín Natación/);
  await expect(page.getByRole("link", { name: "Escribir a Mateo Quispe por WhatsApp" })).toBeVisible();
});

test("quien reserva por la página pública queda como cliente", async ({ page }) => {
  await page.clock.setFixedTime(new Date("2027-03-10T10:00:00-05:00"));
  await abrirVista(page, "publica", base);
  for (const [nombre, telefono] of [["Ana Torres", "555 0199"], ["Lucía F.", "555 0112"]]) {
    await page.getByRole("button", { name: "Reservar una clase" }).click();
    const ventana = page.getByRole("dialog");
    await ventana.getByLabel("Nombre completo").fill(nombre);
    await ventana.getByLabel("Teléfono").fill(telefono);
    await ventana.getByRole("button", { name: /Clase/ }).click();
    await page.getByRole("option", { name: "Adultos, inicial" }).click();
    await ventana.getByRole("group", { name: "Día" }).getByRole("spinbutton").first().click();
    await page.keyboard.type("15032027");
    await ventana.getByLabel("Hora").fill("18:00");
    await ventana.getByRole("button", { name: "Reservar" }).click();
    await ventana.getByRole("button", { name: "Entendido" }).click();
    await expect(ventana).toBeHidden();
  }
  await page.evaluate((e) => window.postMessage({ pantalla: "clientes", modo: "claro", estilo: e }, "*"), base);
  await expect(page.getByText(/^12 clientes/)).toBeVisible(); // Ana es nueva; Lucía ya estaba
  await page.getByRole("link", { name: "Lucía Fernández", exact: true }).click();
  await expect(page.getByRole("group", { name: "Próximas" }).getByRole("listitem")).toHaveCount(2);
});

for (const [i, pestanas] of DISENOS.pestanas.entries()) {
  test(`pestañas ${pestanas}: teclado, accesibles y sin desbordes`, async ({ page }) => {
    for (const [width, id, modo] of [[1280, "mercado", "claro"], [360, "botica", "oscuro"], [360, "base", "claro"]] as const) {
      await page.setViewportSize({ width, height: 860 });
      const e = estilo(id);
      await abrirVista(page, "cliente", { ...e, disenos: { ...e.disenos, pestanas, perfil: DISENOS.perfil[(i + 1) % 2], tabla: DISENOS.tabla[i] } }, modo);
      await page.getByRole("tab", { name: "Reservas" }).focus();
      for (const nombre of ["Cuenta", "Notas"]) {
        await page.keyboard.press("ArrowRight");
        await expect(page.getByRole("tab", { name: nombre })).toHaveAttribute("aria-selected", "true");
        await expect(page.getByRole("tabpanel", { name: nombre })).toBeVisible();
        await page.waitForTimeout(250);
        expect(await desborde(page), `${id} ${nombre}`).toBeLessThanOrEqual(0);
        const { violations } = await new AxeBuilder({ page }).analyze();
        expect(violations.map((v) => `${v.id}: ${v.nodes[0].html}`), `${id} ${nombre}`).toEqual([]);
      }
    }
  });
}
