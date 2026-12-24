import AxeBuilder from "@axe-core/playwright";
import { expect, test, type Page } from "@playwright/test";
import { aMonto, dinero, montosRapidos, redondear } from "../src/lib/dinero.ts";
import { escala } from "../src/lib/use-grafico.ts";
import { DISENOS, type Elecciones } from "../src/temas/estilo.ts";
import { abrirVista, desborde, estilo } from "./util.ts";

test("las cuentas de dinero salen exactas", () => {
  expect(redondear(0.1 + 0.2)).toBe(0.3);
  // Cualquier precio por cualquier cantidad da lo mismo que contando en céntimos.
  for (let centimos = 1; centimos < 20_000; centimos += 37) for (let n = 1; n <= 40; n++) expect(redondear((centimos / 100) * n)).toBe((centimos * n) / 100);
  expect([aMonto("12,50"), aMonto(" 12.5 "), aMonto("12"), aMonto("doce"), aMonto("-3"), aMonto("1.234")]).toEqual([12.5, 12.5, 12, null, null, null]);
  expect(montosRapidos(71)).toEqual([71, 80, 100, 200]);
  expect(montosRapidos(50)).toEqual([50, 60, 100, 200]);
});

test("el eje del gráfico usa números redondos y nunca se queda corto", () => {
  const puntos = (...v: number[]) => v.map((valor, i) => ({ id: String(i), texto: "", valor }));
  expect(escala(puntos(2278, 900))).toEqual({ tope: 3000, marcas: [0, 1000, 2000, 3000] });
  expect(escala(puntos(7))).toEqual({ tope: 8, marcas: [0, 2, 4, 6, 8] });
  expect(escala(puntos(0, 0)).tope).toBeGreaterThan(0);
  expect(escala([]).marcas).toEqual([0]);
  for (const mayor of [1, 13, 99, 101, 4999, 87869]) expect(escala(puntos(mayor)).tope).toBeGreaterThanOrEqual(mayor);
});

async function abrir(page: Page, pantalla: "panel" | "caja", disenos: Partial<Elecciones>, width = 1280, id = "mercado") {
  const e = estilo(id);
  await page.setViewportSize({ width, height: 900 });
  await abrirVista(page, pantalla, { ...e, disenos: { ...e.disenos, ...disenos } });
}
const precio = (n: number) => dinero(n).replace(/\s/g, "\\s").replace(".", "\\.").replace("/", "\\/");

/** Agrega un producto como lo haría una persona en cada diseño. */
async function agregar(page: Page, caja: Elecciones["caja"], nombre: string) {
  if (caja === "mosaico") return page.getByRole("button", { name: nombre }).first().click();
  if (caja === "bolsillo") return page.getByRole("button", { name: new RegExp(`(Agregar|Uno más de) ${nombre}`) }).click();
  await page.getByRole("main").getByRole("searchbox").fill(nombre);
  await page.getByRole("main").getByRole("searchbox").press("Enter");
}

for (const caja of DISENOS.caja) {
  for (const width of [1280, 390]) {
    test(`caja ${caja} a ${width}px: arma la cuenta, cobra y da el vuelto`, async ({ page }) => {
      await abrir(page, "caja", { caja }, width);
      await agregar(page, caja, "Pizza margarita");
      await agregar(page, caja, "Pizza margarita");
      await agregar(page, caja, "Café");
      if (await page.getByRole("button", { name: "Ver cuenta" }).isVisible()) {
        await page.getByRole("button", { name: "Ver cuenta" }).click();
        await page.getByRole("dialog", { name: "Cuenta" }).getByRole("button", { name: /^Cobrar/ }).click();
      } else await page.getByRole("button", { name: "Cobrar", exact: true }).click();

      const ventana = page.getByRole("dialog");
      await expect(ventana.getByRole("heading", { name: new RegExp(`Cobrar ${precio(71)}`) })).toBeVisible();
      const recibido = ventana.getByLabel("Recibido");
      await recibido.fill("50");
      await ventana.getByRole("button", { name: "Registrar venta" }).click();
      await expect(ventana.getByText(new RegExp(`Faltan ${precio(21)}`))).toBeVisible();
      await expect(recibido).toBeFocused();
      await ventana.getByRole("button", { name: new RegExp(precio(100)) }).click();
      await expect(ventana.getByText(new RegExp(precio(29)))).toBeVisible();
      await ventana.getByRole("button", { name: "Registrar venta" }).click();
      await expect(ventana.getByRole("heading", { name: "Venta registrada" })).toBeVisible();
      await expect(ventana.getByRole("status")).toContainText(new RegExp(precio(29)));
      await ventana.getByRole("button", { name: "Nueva venta" }).click();
      await expect(page.getByText(/1 venta en este turno/)).toContainText(new RegExp(precio(71)));
      await expect(page.getByRole("button", { name: "Ver cuenta" })).toBeHidden();
    });
  }

  test(`caja ${caja}: no vende más de lo que hay`, async ({ page }) => {
    await abrir(page, "caja", { caja });
    await agregar(page, caja, "Torta de chocolate"); // quedan 2
    const mas = page.getByRole("button", { name: "Uno más de Torta de chocolate" }).first();
    await mas.click();
    await expect(mas).toBeDisabled();
    await expect(page.getByLabel("Cantidad de Torta de chocolate").first()).toHaveText("2");
  });
}

test("un lector de código de barras agrega con Enter, y no agrega lo agotado", async ({ page }) => {
  await abrir(page, "caja", {}, 1280, "botica");
  const buscador = page.getByRole("main").getByRole("searchbox");
  await buscador.fill("7750142000018");
  await buscador.press("Enter");
  await expect(buscador).toHaveValue("");
  await expect(page.getByLabel(/Cantidad de Paracetamol/)).toHaveText("1");
  await buscador.fill("7750142000049"); // suero: agotado
  await expect(page.getByText(/7750142000049, Agotado/)).toBeVisible();
  await buscador.press("Enter");
  await expect(page.getByLabel(/Cantidad de Suero/)).toHaveCount(0);
});

test("si no se puede guardar la venta, avisa y la cuenta no se pierde", async ({ page }) => {
  await abrir(page, "caja", {});
  await agregar(page, "mosaico", "Pizza margarita");
  // La caja de muestra anota la hora al guardar: si eso falla, falla el guardado.
  await page.evaluate(() => { Date.prototype.toLocaleTimeString = () => { throw new Error("sin conexión"); }; });
  await page.getByRole("button", { name: "Cobrar", exact: true }).click();
  await page.getByText("Tarjeta", { exact: true }).click();
  await page.getByRole("button", { name: "Registrar venta" }).click();
  await expect(page.getByRole("alert").filter({ hasText: "No se pudo registrar" })).toBeVisible();
  await page.getByRole("button", { name: "Cerrar", exact: true }).click();
  await expect(page.getByLabel("Cantidad de Pizza margarita")).toHaveText("1");
});

test("una venta de la caja aparece en el panel", async ({ page }) => {
  await abrir(page, "panel", {});
  await page.getByRole("button", { name: "Abrir caja" }).click();
  await agregar(page, "mosaico", "Copa de vino");
  await page.getByRole("button", { name: "Cobrar", exact: true }).click();
  await page.getByText("Tarjeta", { exact: true }).click();
  await page.getByRole("button", { name: "Registrar venta" }).click();
  await page.getByRole("button", { name: "Nueva venta" }).click();
  await page.getByRole("link", { name: "Inicio" }).click();
  const primera = page.locator("tbody tr").first();
  await expect(primera).toContainText("Copa de vino");
  await expect(primera).toContainText(new RegExp(precio(18)));
});

for (const grafico of DISENOS.grafico) {
  test(`gráfico ${grafico}: se recorre con el teclado y tiene tabla`, async ({ page }) => {
    await page.clock.setFixedTime(new Date("2027-03-10T12:00:00")); // miércoles
    await abrir(page, "panel", { grafico });
    const zona = page.getByRole("group", { name: /^Ventas por día\./ });
    await zona.focus();
    await expect(zona.locator("[aria-live]")).toContainText("miércoles, 10 de marzo");
    await page.keyboard.press("ArrowLeft");
    await expect(zona.locator("[aria-live]")).toContainText("martes, 9 de marzo");
    await page.keyboard.press("Home");
    await expect(zona.locator("[aria-live]")).toContainText("jueves, 4 de marzo");
    const dicho = await zona.locator("[aria-live]").innerText();

    await page.getByRole("button", { name: "Ver tabla" }).click();
    const fila = page.getByRole("row", { name: /jueves, 4 de marzo/ });
    await expect(fila).toBeVisible();
    // La tabla y el gráfico dicen lo mismo.
    for (const celda of (await fila.getByRole("cell").allInnerTexts()).slice(1)) expect(dicho).toContain(celda);
    await page.getByRole("button", { name: "30 días" }).click();
    await expect(page.getByRole("group", { name: /^Ventas por día\./ })).toBeVisible();
  });

  test(`gráfico ${grafico}: se ve cada dato`, async ({ page }) => {
    await abrir(page, "panel", { grafico });
    const zona = page.getByRole("group", { name: /^Ventas por día\./ });
    if (grafico === "linea") return expect(await zona.locator("polyline").count()).toBe(2);
    const barras = await zona.locator('span[style*="background"][style*="height"]').evaluateAll((bs) => bs.map((b) => b.getBoundingClientRect()).filter((r) => r.width >= 2 && r.height >= 2).length);
    expect(barras).toBe(14); // 7 días y los 7 anteriores
  });
}

for (const width of [1280, 360]) {
  for (const [i, resumen] of DISENOS.resumen.entries()) {
    test(`panel y caja a ${width}px con ${resumen} y ${DISENOS.caja[i]}: accesibles y sin desbordes`, async ({ page }) => {
      for (const pantalla of ["panel", "caja"] as const) {
        await abrir(page, pantalla, { resumen, grafico: DISENOS.grafico[i % 2], caja: DISENOS.caja[i] }, width, "base");
        if (pantalla === "caja") {
          await agregar(page, DISENOS.caja[i], "Clase suelta");
          if (width === 1280) await page.getByRole("button", { name: DISENOS.caja[i] === "bolsillo" ? "Ver cuenta" : "Cobrar", exact: true }).click();
        } else await page.getByRole("button", { name: "30 días" }).click();
        await page.waitForTimeout(300);
        expect(await desborde(page), pantalla).toBeLessThanOrEqual(0);
        const { violations } = await new AxeBuilder({ page }).analyze();
        expect(violations.map((v) => `${v.id}: ${v.nodes[0].html}`), pantalla).toEqual([]);
      }
    });
  }
}
