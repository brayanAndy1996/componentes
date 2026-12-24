import AxeBuilder from "@axe-core/playwright";
import { expect, test, type Page } from "@playwright/test";
import { aMonto, dinero, montosRapidos, redondear } from "../src/lib/dinero.ts";
import { agruparVentas, cuantosDias, esteMes, nombrarRango, rangoAnterior, ultimosDias } from "../src/lib/periodo.ts";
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
    await expect(page.getByRole("row", { name: /, 9 de febrero/ })).toBeVisible(); // al cambiar de fechas sigue en la tabla
    await page.getByRole("button", { name: "Ver gráfico" }).click();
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

test("las cuentas con rangos: días, periodo anterior y nombres", () => {
  const rango = { desde: "2027-02-25", hasta: "2027-03-02" };
  expect(cuantosDias(rango)).toBe(6);
  expect(rangoAnterior(rango)).toEqual({ desde: "2027-02-19", hasta: "2027-02-24" });
  expect(rangoAnterior({ desde: "2027-01-01", hasta: "2027-01-01" })).toEqual({ desde: "2026-12-31", hasta: "2026-12-31" });
  expect(ultimosDias("2027-03-02", 7)).toEqual({ desde: "2027-02-24", hasta: "2027-03-02" });
  expect(esteMes("2027-03-10")).toEqual({ desde: "2027-03-01", hasta: "2027-03-10" });
  expect(nombrarRango(ultimosDias("2027-03-10", 7), "2027-03-10")).toEqual({ serie: "Últimos 7 días", serieAnterior: "7 días anteriores", contra: "los 7 días anteriores" });
  expect(nombrarRango({ desde: "2027-03-10", hasta: "2027-03-10" }, "2027-03-10")).toEqual({ serie: "Hoy", serieAnterior: "Día anterior", contra: "el día anterior" });
  expect(nombrarRango(rango, "2027-03-10").serie).toMatch(/25 feb.*2 mar 2027/);
});

test("el gráfico agrupa por día, semana o mes sin perder ninguna venta", () => {
  const dias = (desde: string, n: number, total: number) =>
    Array.from({ length: n }, (_, i) => ({ fecha: new Date(Date.parse(`${desde}T00:00:00Z`) + i * 86_400_000).toISOString().slice(0, 10), total: total + i, ventas: 1 }));
  for (const [n, unidad, puntos] of [[1, "día", 1], [31, "día", 31], [32, "semana", 5], [124, "semana", 18], [125, "mes", 5], [366, "mes", 13]] as const) {
    const [ahora, antes] = [dias("2027-01-05", n, 10), dias("2025-06-01", n, 3)];
    const g = agruparVentas(ahora, antes);
    expect([g.unidad, g.puntos.length], `${n} días`).toEqual([unidad, puntos]);
    const suma = (l: { total: number }[]) => l.reduce((s, d) => s + d.total, 0);
    expect(g.puntos.reduce((s, p) => s + p.valor, 0)).toBe(suma(ahora));
    expect(g.puntos.reduce((s, p) => s + p.anterior!, 0)).toBe(suma(antes));
    expect(new Set(g.puntos.map((p) => p.id)).size).toBe(puntos);
  }
  // La semana más reciente está completa; la primera lleva los días que sobran.
  expect(agruparVentas(dias("2027-01-05", 32, 0), dias("2026-01-05", 32, 0)).grupos.map((g) => g.ventas)).toEqual([4, 7, 7, 7, 7]);
  // Los meses a medias dicen qué días cubren.
  const meses = agruparVentas(dias("2027-01-05", 125, 0), dias("2026-01-05", 125, 0)).puntos.map((p) => p.nombre);
  expect(meses[0]).toMatch(/^5.31 ene 2027$/);
  expect(meses[1]).toBe("febrero de 2027");
});

test("el panel muestra las ventas de las fechas que se elijan", async ({ page }) => {
  await page.clock.setFixedTime(new Date("2027-03-10T12:00:00"));
  await abrir(page, "panel", { "campo-rango": "clasico", resumen: "tarjetas" }, 1280, "base");
  const main = page.getByRole("main");
  const escribir = async (fechas: string) => {
    await main.getByRole("spinbutton").first().click();
    await page.keyboard.type(fechas);
  };
  const resumen = (nombre: string | RegExp) => main.getByRole("region", { name: nombre });
  const total = async () => main.getByRole("region", { name: /^Resumen/ }).getByRole("listitem").first().innerText();
  await expect(resumen("Resumen: últimos 7 días")).toBeVisible();
  await expect(main.getByRole("button", { name: "7 días", exact: true })).toHaveAttribute("aria-pressed", "true");

  await main.getByRole("button", { name: "Este mes" }).click();
  await expect(main.getByRole("spinbutton").first()).toHaveText("01"); // el campo sigue al atajo
  await expect(resumen(/1.10 mar 2027/)).toBeVisible();

  await escribir("1502202728022027");
  await expect(resumen(/15.28 feb 2027/)).toContainText("frente a los 14 días anteriores");
  for (const atajo of ["7 días", "30 días", "Este mes"]) await expect(main.getByRole("button", { name: atajo, exact: true })).toHaveAttribute("aria-pressed", "false");
  const antes = await total();

  await escribir("0503202701032027"); // al revés: avisa y deja lo que había
  await expect(main.getByText("La primera fecha debe ir antes que la segunda.")).toBeVisible();
  await page.waitForTimeout(700);
  expect(await total()).toBe(antes);

  await escribir("0101202710032027");
  await expect(main.getByRole("heading", { name: "Ventas por semana" })).toBeVisible();
  await main.getByRole("button", { name: "Ver tabla" }).click();
  await expect(main.getByRole("columnheader", { name: "Semana" })).toBeVisible();
  await escribir("0104202610032027");
  await expect(main.getByRole("heading", { name: "Ventas por mes" })).toBeVisible();
  await expect(main.getByRole("columnheader", { name: "Mes" })).toBeVisible();
  await escribir("1003202710032027");
  await expect(resumen("Resumen: hoy")).toContainText("frente al día anterior");
});

test("con atajos, el panel también cambia, y un rango largo no se sale en celular", async ({ page }) => {
  await page.clock.setFixedTime(new Date("2027-03-10T12:00:00"));
  for (const [resumen, grafico] of [["tarjetas", "barras"], ["destacado", "linea"], ["franja", "barras"]] as const) {
    await abrir(page, "panel", { "campo-rango": "atajos", resumen, grafico }, 360, "botica");
    const main = page.getByRole("main");
    await main.getByRole("button", { name: /mar 2027/ }).click();
    await page.getByRole("button", { name: "Mes pasado" }).click();
    await expect(main.getByRole("region", { name: /1.28 feb 2027/ })).toBeVisible();
    expect(await desborde(page), resumen).toBeLessThanOrEqual(0);
    const { violations } = await new AxeBuilder({ page }).analyze();
    expect(violations.map((v) => `${v.id}: ${v.nodes[0].html}`), resumen).toEqual([]);
  }
});
