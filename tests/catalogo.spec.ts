import { existsSync, rmSync } from "node:fs";
import AxeBuilder from "@axe-core/playwright";
import { expect, test } from "@playwright/test";
import { conBorrador, desborde, estilo } from "./util.ts";

const RUTAS = ["/", "/componentes/boton", "/componentes/campo-fecha", "/componentes/tabla", "/componentes/horario", "/componentes/menu", "/componentes/dialogo", "/componentes/formulario", "/componentes/resumen", "/componentes/grafico", "/componentes/caja", "/componentes/ranking", "/componentes/portada", "/componentes/servicios", "/componentes/precios", "/componentes/visita", "/componentes/pestanas", "/componentes/perfil", "/componentes/filtros", "/componentes/historial", "/componentes/campo-texto", "/componentes/estado", "/armar"];

for (const [id, modo] of [["base", "claro"], ["mercado", "oscuro"]] as const) {
  for (const ruta of RUTAS) {
    test(`catálogo ${ruta} con ${id} ${modo}: accesible y sin desbordes`, async ({ page }) => {
      const errores: string[] = [];
      page.on("pageerror", (e) => errores.push(e.message));
      page.on("console", (m) => m.type() === "error" && errores.push(m.text()));
      await conBorrador(page, estilo(id), modo);
      await page.goto(ruta);
      await expect(page.locator("html")).toHaveAttribute("data-modo", modo);
      for (const width of [360, 1024, 1440]) {
        await page.setViewportSize({ width, height: 900 });
        expect(await desborde(page), `a ${width}px`).toBeLessThanOrEqual(0);
      }
      // Las miniaturas son dibujos: no se pueden usar ni las lee un lector de pantalla.
      const revisar = new AxeBuilder({ page }).exclude("[inert]");
      // Un menú de muestra trae su propio <main>, y aquí hay varios dentro de otra página.
      if (ruta.endsWith("/menu")) revisar.disableRules(["landmark-main-is-top-level", "landmark-no-duplicate-main", "landmark-unique"]);
      const { violations } = await revisar.analyze();
      expect(violations.map((v) => `${v.id}: ${v.nodes[0].html}`)).toEqual([]);
      expect(errores).toEqual([]);
    });
  }
}

test("elegir un diseño en la grilla se refleja en el armador", async ({ page }) => {
  await conBorrador(page, estilo("base"));
  await page.goto("/componentes/tabla");
  await page.getByRole("listitem").filter({ hasText: "Libreta" }).getByRole("button", { name: "Elegir" }).click();
  await page.getByRole("link", { name: "Armar estilo de página" }).click();
  await expect(page.getByRole("radio", { name: "Libreta" })).toBeChecked();
});

test("la vista previa sigue cada cambio", async ({ page }) => {
  await conBorrador(page, estilo("mercado"), "oscuro");
  await page.goto("/armar");
  const vista = page.frameLocator("iframe");
  const raiz = vista.locator("html");
  await expect(vista.getByText("La Mesa Larga")).toBeVisible();
  await expect(raiz).toHaveAttribute("data-modo", "oscuro");
  await page.getByRole("radio", { name: "Rectos" }).check();
  await expect(raiz).toHaveCSS("--radio", "0px");
  await page.getByLabel("Color de tu marca").fill("#7b2ff7");
  await expect(raiz).toHaveCSS("--primario", "#7b2ff7");
  await page.getByRole("button", { name: "Lista con filtros" }).click();
  await expect(vista.getByRole("heading", { name: "Reservas" })).toBeVisible();
  const lapiz = vista.getByRole("button", { name: /^Editar la reserva/ }).first().locator("svg");
  await expect(lapiz).toHaveAttribute("fill", "none"); // Línea
  await page.getByRole("radio", { name: "Sharp" }).check();
  await expect(lapiz).toHaveAttribute("fill", "currentColor");
  await page.getByRole("radio", { name: "Escuela de natación", exact: true }).check();
  await expect(vista.getByText("Delfín Natación")).toBeVisible();
});

test("guardar crea el archivo, avisa si ya existe y muestra el comando", async ({ page }) => {
  const archivo = new URL("../estilos/zz-prueba-automatica.json", import.meta.url);
  rmSync(archivo, { force: true });
  try {
    await conBorrador(page, estilo("base"));
    await page.goto("/armar");
    // Las miniaturas también dibujan botones de "Guardar", pero no se pueden usar.
    const guardar = page.locator("form", { has: page.getByLabel("Nombre del estilo") }).getByRole("button", { name: "Guardar" });
    await page.getByLabel("Nombre del estilo").fill("");
    await guardar.click();
    await expect(page.getByText("Escribe un nombre")).toBeVisible();

    await page.getByLabel("Nombre del estilo").fill("ZZ Prueba Automática");
    await guardar.click();
    await expect(page.getByText("npm run llevar -- zz-prueba-automatica ../mi-proyecto")).toBeVisible();
    expect(existsSync(archivo)).toBe(true);
    await expect(page.getByRole("radio", { name: "ZZ Prueba Automática" })).toBeChecked();

    await guardar.click();
    await expect(page.getByText("Ya existe un estilo")).toBeVisible();
    await page.getByRole("button", { name: "Reemplazarlo" }).click();
    await expect(page.getByText("Guardado en")).toBeVisible();
  } finally {
    rmSync(archivo, { force: true });
  }
});

test("la dirección de guardado rechaza datos inválidos", async ({ request }) => {
  const mal = { ...estilo("base"), nombre: "../../fuera", paleta: "no-existe" };
  expect((await request.post("/api/estilos", { data: { estilo: mal } })).status()).toBe(400);
  expect((await request.post("/api/estilos", { headers: { "content-type": "text/plain" }, data: "{}" })).status()).toBe(415);
});
