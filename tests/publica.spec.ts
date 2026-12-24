import AxeBuilder from "@axe-core/playwright";
import { expect, test, type Page } from "@playwright/test";
import { agruparAtencion, estadoAtencion, revisarAtencion } from "../src/lib/atencion.ts";
import { enlaceTelefono, enlaceWhatsapp, mismoTelefono } from "../src/lib/contacto.ts";
import { DISENOS, type Elecciones } from "../src/temas/estilo.ts";
import { abrirVista, desborde, estilo } from "./util.ts";

const base = estilo("base");
const minuto = (dia: number, hora: string) => dia * 1440 + Number(hora.slice(0, 2)) * 60 + Number(hora.slice(3));
// Sábado de 12:00 a 16:00 y de 19:00 a 01:00 del domingo; lunes de 09:00 a 18:00.
const HORARIO = [{ dia: 5, abre: "19:00", cierra: "01:00" }, { dia: 5, abre: "12:00", cierra: "16:00" }, { dia: 0, abre: "09:00", cierra: "18:00" }];

test("sabe si está abierto y cuándo abre, también después de medianoche", () => {
  const texto = (dia: number, hora: string) => estadoAtencion(HORARIO, minuto(dia, hora)).texto;
  expect(texto(0, "09:00")).toBe("Abierto hasta las 18:00");
  expect(texto(0, "18:00")).toBe("Cerrado. Abre el sábado a las 12:00");
  expect(texto(4, "23:59")).toBe("Cerrado. Abre mañana a las 12:00");
  expect(texto(5, "17:30")).toBe("Cerrado. Abre hoy a las 19:00");
  expect(texto(5, "23:30")).toBe("Abierto hasta las 01:00");
  expect(texto(6, "00:59")).toBe("Abierto hasta las 01:00");
  expect(texto(6, "01:00")).toBe("Cerrado. Abre mañana a las 09:00");
  expect(estadoAtencion([{ dia: 6, abre: "20:00", cierra: "02:00" }], minuto(0, "01:00")).abierto).toBe(true); // de domingo a lunes
  expect(estadoAtencion([{ dia: 2, abre: "00:00", cierra: "00:00" }], minuto(2, "13:00")).texto).toBe("Abierto las 24 horas");
  expect(estadoAtencion([], 0).texto).toBe("Cerrado");
});

test("junta los días con el mismo horario y revisa si se puede reservar", () => {
  expect(agruparAtencion(HORARIO).map((g) => `${g.dias}: ${g.horas}`)).toEqual(["Lunes: 09:00 – 18:00", "Martes a viernes: Cerrado", "Sábado: 12:00 – 16:00 y 19:00 – 01:00", "Domingo: Cerrado"]);
  expect(revisarAtencion(HORARIO, "2040-01-07", "20:00")).toEqual({}); // sábado
  expect(revisarAtencion(HORARIO, "2040-01-07", "17:00")).toEqual({ hora: "Ese día atendemos de 12:00 a 16:00 y de 19:00 a 01:00." });
  expect(revisarAtencion(HORARIO, "2040-01-08", "12:00")).toEqual({ fecha: "Los domingos no atendemos. Elige otro día." });
  expect(revisarAtencion(HORARIO, "2020-01-06", "10:00")).toEqual({ hora: "Esa hora ya pasó. Elige otra." });
  expect(enlaceTelefono("(01) 555 0140")).toBe("tel:015550140");
  expect(enlaceWhatsapp("+51 900 000 000", "¡Hola!")).toBe("https://wa.me/51900000000?text=%C2%A1Hola!");
  expect(enlaceWhatsapp("900 000 000", "Hola")).toBe("https://wa.me/51900000000?text=Hola"); // sin código, usa el del país
  expect(enlaceWhatsapp("+34 600 000 000", "Hola")).toBe("https://wa.me/34600000000?text=Hola");
  expect(mismoTelefono("+51 900-000-000", "900 000 000")).toBe(true);
  expect(mismoTelefono("900 000 000", "900 000 001")).toBe(false);
  expect(mismoTelefono("", "")).toBe(false);
});

test.describe("desde otro país", () => {
  test.use({ timezoneId: "Asia/Tokyo" });
  test("'abierto ahora' usa la hora del negocio, no la de quien mira", async ({ page }) => {
    await page.clock.setFixedTime(new Date("2027-03-10T15:00:00-05:00")); // miércoles, 15:00 en Lima
    await abrirVista(page, "publica", base);
    await expect(page.getByText("Abierto hasta las 20:00").first()).toBeVisible();
  });
});

async function llenar(page: Page, dia: string) {
  const ventana = page.getByRole("dialog");
  await ventana.getByLabel("Nombre completo").fill("Ana Torres");
  await ventana.getByLabel("Teléfono").fill("555 0199");
  const [d, m, a] = dia.split("/");
  const fecha = ventana.getByRole("group", { name: "Día" });
  await fecha.getByRole("spinbutton").nth(0).click();
  await page.keyboard.type(d + m + a);
  return ventana;
}

test("un cliente reserva desde un plan y el equipo la ve en su lista", async ({ page }) => {
  await page.clock.setFixedTime(new Date("2027-03-10T10:00:00-05:00"));
  await abrirVista(page, "publica", base);
  await page.getByRole("listitem").filter({ hasText: "Mensualidad niños" }).getByRole("button", { name: "Reservar" }).click();
  const ventana = await llenar(page, "14/03/2027"); // domingo
  await expect(ventana.getByRole("button", { name: /Clase/ })).toContainText("Niños, nivel 1");
  await expect(ventana.getByText("Estado")).toHaveCount(0);
  const enviar = ventana.getByRole("button", { name: "Reservar" });
  await ventana.getByLabel("Hora").fill("15:00");
  await enviar.click();
  await expect(ventana.getByText("Los domingos no atendemos.")).toBeVisible();
  await llenar(page, "13/03/2027"); // sábado, hasta las 13:00
  await enviar.click();
  await expect(ventana.getByText("Ese día atendemos de 08:00 a 13:00.")).toBeVisible();
  await ventana.getByLabel("Hora").fill("09:00");
  await enviar.click();
  await expect(page.getByRole("heading", { name: "Recibimos tu reserva" })).toBeVisible();
  await expect(ventana.getByRole("status")).toContainText(/13 de marzo, 09:00/);
  await ventana.getByRole("button", { name: "Entendido" }).click();

  // El equipo entra a su sistema: la reserva está ahí, por confirmar.
  await page.evaluate((e) => window.postMessage({ pantalla: "lista", modo: "claro", estilo: e }, "*"), base);
  const fila = page.getByRole("row", { name: /Ana Torres/ });
  await expect(fila).toContainText("Pendiente");
  await expect(fila).toContainText("Niños, nivel 1");
});

test("el menú lleva a cada sección, en PC y en celular", async ({ page }) => {
  await page.setViewportSize({ width: 1280, height: 800 });
  await abrirVista(page, "publica", base);
  await page.getByRole("navigation", { name: "Principal" }).getByRole("link", { name: "Precios" }).click();
  await expect(page.getByRole("heading", { name: "Precios de las clases" })).toBeInViewport();
  await page.getByRole("link", { name: "Acceso del equipo" }).click();
  await expect(page.getByRole("heading", { name: "Entra a tu cuenta" })).toBeVisible();

  await page.setViewportSize({ width: 360, height: 740 });
  await abrirVista(page, "publica", base);
  await page.getByRole("button", { name: "Abrir menú" }).click();
  const menu = page.getByRole("navigation", { name: "Secciones" });
  await expect(menu).toBeVisible();
  await page.keyboard.press("Escape");
  await expect(menu).toBeHidden();
  await page.getByRole("button", { name: "Abrir menú" }).click();
  await menu.getByRole("link", { name: "Visítanos" }).click();
  await expect(menu).toBeHidden();
  await expect(page.getByRole("heading", { name: "Ven a conocer la piscina" })).toBeInViewport();
});

for (const visita of DISENOS.visita) {
  test(`visita ${visita}: enlaces para llamar, escribir y llegar`, async ({ page }) => {
    await abrirVista(page, "publica", { ...base, disenos: { ...base.disenos, visita } });
    const zona = page.getByRole("region", { name: "Ven a conocer la piscina" });
    await expect(zona.getByRole("link", { name: "555 0140" })).toHaveAttribute("href", "tel:5550140");
    const whatsapp = zona.getByRole("link", { name: "Escribir por WhatsApp" });
    await expect(whatsapp).toHaveAttribute("href", /^https:\/\/wa\.me\/51900000000\?/);
    await expect(whatsapp).toHaveAttribute("target", "_blank");
    await expect(zona.getByRole("link", { name: "Cómo llegar" })).toBeVisible();
  });
}

test("la vitrina empieza alineada con el título y se desliza", async ({ page }) => {
  for (const width of [390, 1280, 1700]) {
    await page.setViewportSize({ width, height: 800 });
    await abrirVista(page, "publica", { ...base, disenos: { ...base.disenos, servicios: "vitrina" } });
    const zona = page.getByRole("region", { name: "Clases para cada edad" });
    const x = async (nombre: string) => (await zona.getByRole("heading", { name: nombre }).evaluate((h) => (h.closest("li") ?? h).getBoundingClientRect().x));
    expect(Math.abs((await x("Clases para cada edad")) - (await x("Bebés"))), `${width}px`).toBeLessThanOrEqual(1);
    if (width === 1700) continue;
    const antes = await x("Bebés");
    await zona.getByRole("button", { name: "Siguientes" }).click();
    await expect.poll(() => x("Bebés")).toBeLessThan(antes - 50);
  }
});

for (const width of [360, 820, 1440]) {
  for (const [i, portada] of DISENOS.portada.entries()) {
    const disenos: Partial<Elecciones> = { portada, servicios: DISENOS.servicios[(i + 1) % 3], precios: DISENOS.precios[(i + 1) % 2], visita: DISENOS.visita[(i + 1) % 2], boton: DISENOS.boton[i + 1] };
    test(`página pública a ${width}px con ${Object.values(disenos).join(", ")}: accesible y sin desbordes`, async ({ page }) => {
      await page.setViewportSize({ width, height: 900 });
      for (const [id, modo] of [["mercado", "claro"], ["botica", "oscuro"]] as const) {
        const e = estilo(id);
        await abrirVista(page, "publica", { ...e, disenos: { ...e.disenos, ...disenos } }, modo);
        expect(await desborde(page)).toBeLessThanOrEqual(0);
        const { violations } = await new AxeBuilder({ page }).analyze();
        expect(violations.map((v) => `${v.id}: ${v.nodes[0].html}`), id).toEqual([]);
      }
    });
  }
}
