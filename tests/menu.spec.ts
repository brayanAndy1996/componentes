import { expect, test, type Page } from "@playwright/test";
import { DISENOS, type Elecciones } from "../src/temas/estilo.ts";
import AxeBuilder from "@axe-core/playwright";
import { abrirVista, conBorrador, desborde, estilo, quieto } from "./util.ts";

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
    // Unos tienen el botón a la vista y otros, dentro de la cuenta.
    const salir = page.getByRole("button", { name: "Cerrar sesión" });
    if (!(await salir.isVisible())) await page.getByRole("button", { name: /Rosa Medina/ }).click();
    await salir.click();
    await expect(page.getByRole("heading", { name: "Entra a tu cuenta" })).toBeVisible();
  });
}

for (const diseno of DISENOS.menu.filter((d) => d !== "inferior")) {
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

const PLEGABLES = DISENOS.menu.filter((d) => d !== "superior" && d !== "inferior");
for (const diseno of PLEGABLES) {
  test(`${diseno}: con un clic se oculta, siguen los íconos y se recuerda`, async ({ page }) => {
    await abrir(page, diseno, 1280);
    const nav = page.getByRole("navigation", { name: "Principal" });
    const ancho = async () => (await nav.boundingBox())!.width;
    const mostrar = page.getByRole("button", { name: "Mostrar menú" });
    if (await mostrar.isVisible()) await mostrar.click(); // Muesca y Curva empiezan solo con íconos
    await expect.poll(ancho).toBeGreaterThan(180);
    await expect(nav.getByText("Horario")).toBeInViewport({ ratio: 1 });
    await page.getByRole("button", { name: "Ocultar menú" }).click();
    await expect.poll(ancho).toBeLessThan(90);
    await nav.getByRole("link", { name: "Horario" }).click(); // los íconos conservan su nombre
    await expect(page.getByRole("heading", { name: "Horario", level: 1 })).toBeVisible();

    await page.reload();
    await expect.poll(ancho).toBeLessThan(90);
    await mostrar.click();
    await expect.poll(ancho).toBeGreaterThan(180);
  });
}

for (const diseno of DISENOS.menu) {
  test(`${diseno}: accesible y sin desbordes, abierto y oculto`, async ({ page }) => {
    for (const [id, modo] of [["base", "claro"], ["botica", "oscuro"], ["mercado", "claro"]] as const) {
      const e = estilo(id);
      for (const width of [390, 800, 1280]) {
        await page.setViewportSize({ width, height: 800 });
        await abrirVista(page, "panel", { ...e, disenos: { ...e.disenos, menu: diseno } }, modo);
        expect(await desborde(page), `${id} a ${width}px`).toBeLessThanOrEqual(0);
      }
      for (let vez = 0; vez < 2; vez++) {
        const { violations } = await new AxeBuilder({ page }).analyze();
        expect(violations.map((v) => `${v.id}: ${v.nodes[0].html}`), id).toEqual([]);
        const plegar = page.getByRole("button", { name: /^(Ocultar|Mostrar) menú$/ });
        if (!(await plegar.isVisible())) break;
        await plegar.click();
        await quieto(page);
        expect(await desborde(page), id).toBeLessThanOrEqual(0);
      }
    }
  });
}

test("completo: el buscador lleva al cliente y las notificaciones a lo pendiente", async ({ page }) => {
  await abrir(page, "completo", 1280);
  const buscar = page.getByRole("banner").getByRole("searchbox", { name: "Buscar un cliente" });
  await buscar.press("Enter"); // vacío no hace nada
  await expect(page.getByRole("heading", { name: "Reservas", level: 1 })).toBeVisible();
  await buscar.fill("mateo");
  await buscar.press("Enter");
  await expect(page.getByRole("heading", { name: "Clientes", level: 1 })).toBeVisible();
  await expect(page.locator("tbody tr")).toHaveCount(1);
  await expect(buscar).toHaveValue("");
  await page.getByRole("navigation", { name: "Principal" }).getByRole("link", { name: "Clientes" }).click();
  await expect(page.getByText(/^11 clientes/)).toBeVisible();

  const campana = page.getByRole("button", { name: /Notificaciones.*3 por revisar/ });
  await campana.click();
  const lista = page.getByRole("dialog", { name: "Notificaciones" });
  await expect(lista.getByRole("link")).toHaveCount(3);
  await page.keyboard.press("Escape");
  await expect(campana).toBeFocused();
  await campana.click();
  await lista.getByRole("link", { name: "3 reservas por confirmar" }).click();
  await expect(lista).toBeHidden();
  await page.getByRole("checkbox", { name: "Marcar todas" }).or(page.locator("thead input[type=checkbox]")).first().check({ force: true });
  await page.getByRole("button", { name: "Confirmar" }).click();
  // Ya no queda nada por confirmar: el aviso desaparece del menú y de la campana.
  await expect(page.getByRole("button", { name: /Notificaciones/ })).not.toHaveAccessibleName(/3 por revisar/);

  await page.getByRole("link", { name: "Ver página" }).click();
  await expect(page.getByRole("heading", { name: "Aprende a nadar sin apuro" })).toBeVisible();
});

for (const diseno of ["Completo", "Lateral", "Superior", "Solapa", "Sobrio", "Muesca", "Personal", "Degradado", "Curva", "Relieve"]) {
  test(`${diseno}: una sección con páginas adentro se abre y se cierra`, async ({ page }) => {
    await page.setViewportSize({ width: 1440, height: 900 });
    await conBorrador(page, estilo("base"));
    await page.goto("/componentes/menu");
    const muestra = page.getByRole("main").getByRole("listitem").filter({ has: page.getByRole("heading", { name: diseno, exact: true }) }).first();
    const ajustes = muestra.getByRole("button", { name: "Ajustes" });
    if (diseno !== "Relieve") {
      await expect(ajustes).toHaveAttribute("aria-expanded", "false");
      await ajustes.click();
    }
    await expect(ajustes).toHaveAttribute("aria-expanded", "true"); // en Relieve empieza abierta
    const equipo = (diseno === "Superior" ? page.getByRole("dialog", { name: "Ajustes" }) : muestra).getByRole("link", { name: "Equipo" });
    await expect(equipo).toBeVisible();
    if (diseno === "Superior") await page.keyboard.press("Escape");
    else await ajustes.click();
    await expect(equipo).toHaveCount(0);
  });
}

test("el menú del catálogo abre y cierra sus grupos, y se oculta", async ({ page }) => {
  await page.setViewportSize({ width: 1440, height: 900 });
  await conBorrador(page, estilo("base"));
  await page.goto("/componentes/tabla");
  const nav = page.getByRole("navigation", { name: "Catálogo" });
  await expect(nav.getByRole("link", { name: /^Tabla/ })).toHaveAttribute("aria-current", "page"); // el grupo de la página ya está abierto
  await expect(nav.getByRole("link", { name: /^Fecha/ })).toHaveCount(0);
  await nav.getByRole("button", { name: "Campos" }).click();
  await nav.getByRole("link", { name: /^Fecha/ }).click();
  await expect(page.getByRole("heading", { name: "Fecha", level: 1 })).toBeVisible();
  await nav.getByRole("button", { name: "Campos" }).click();
  await expect(nav.getByRole("link", { name: /^Fecha/ })).toHaveCount(0);

  await page.getByRole("complementary", { name: "Menú del catálogo" }).getByRole("button", { name: "Ocultar menú" }).click();
  await expect.poll(async () => (await nav.boundingBox())!.width).toBeLessThan(90);
  await nav.getByRole("button", { name: "Datos" }).click(); // con el menú oculto, tocar un grupo lo vuelve a mostrar
  await expect(nav.getByRole("link", { name: /^Tabla/ })).toBeVisible();
});

test("en celular, el menú del catálogo se abre desde arriba", async ({ page }) => {
  await page.setViewportSize({ width: 390, height: 800 });
  await conBorrador(page, estilo("base"));
  await page.goto("/");
  await page.getByRole("button", { name: "Abrir menú" }).click();
  const cajon = page.getByRole("dialog", { name: /Mi Catálogo/ });
  await cajon.getByRole("button", { name: "Datos" }).click();
  await cajon.getByRole("link", { name: /^Tabla/ }).click();
  await expect(cajon).toBeHidden();
  await expect(page.getByRole("heading", { name: "Tabla", level: 1 })).toBeVisible();
});
