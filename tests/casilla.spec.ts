import { readFileSync } from "node:fs";
import AxeBuilder from "@axe-core/playwright";
import { expect, test, type Page } from "@playwright/test";
import { contraste, mezclar } from "../src/temas/color.ts";
import { coloresDe, DISENOS } from "../src/temas/estilo.ts";
import { PALETAS, type PaletaId } from "../src/temas/paletas.ts";
import { abrirVista, conBorrador, desborde, estilo } from "./util.ts";

const NOMBRES = { amplia: "Amplia", compacta: "Compacta", tarjeta: "Tarjeta", ficha: "Ficha" } as const;

/** La muestra de un diseño en su página del catálogo. */
async function abrir(page: Page, diseno: keyof typeof NOMBRES) {
  await conBorrador(page, estilo("base"));
  await page.goto("/componentes/casilla");
  await expect(page.locator("html")).toHaveAttribute("data-modo", "claro");
  const muestra = page.getByRole("listitem").filter({ has: page.getByRole("heading", { name: NOMBRES[diseno], exact: true }) });
  return { muestra, casilla: (name: string) => muestra.getByRole("checkbox", { name, exact: true }) };
}

for (const [id, modo] of [["base", "claro"], ["base", "oscuro"], ["mercado", "claro"], ["mercado", "oscuro"]] as const) {
  test(`casilla con ${id} ${modo}: accesible y sin desbordes`, async ({ page }) => {
    const errores: string[] = [];
    page.on("pageerror", (e) => errores.push(e.message));
    page.on("console", (m) => m.type() === "error" && errores.push(m.text()));
    await conBorrador(page, estilo(id), modo);
    await page.goto("/componentes/casilla");
    await expect(page.locator("html")).toHaveAttribute("data-modo", modo);
    for (const width of [360, 1024, 1440]) {
      await page.setViewportSize({ width, height: 900 });
      expect(await desborde(page), `a ${width}px`).toBeLessThanOrEqual(0);
      // La tarjeta de la grilla recorta lo que sobra: hay que mirar también adentro.
      const cortados = await page.locator("main form").evaluateAll((fs) => fs.filter((f) => f.scrollWidth > f.clientWidth).length);
      expect(cortados, `muestras cortadas a ${width}px`).toBe(0);
    }
    const { violations } = await new AxeBuilder({ page }).exclude("[inert]").analyze();
    expect(violations.map((v) => `${v.id}: ${v.nodes[0].html}`)).toEqual([]);
    expect(errores).toEqual([]);
  });
}

for (const diseno of DISENOS.casilla) {
  test(`${diseno}: se marca con el teclado, y el foco se ve`, async ({ page }) => {
    const { muestra, casilla } = await abrir(page, diseno);
    const terminos = casilla("Acepto los términos y condiciones");
    await terminos.focus();
    await page.keyboard.press("Tab");
    await expect(casilla("Avisar por correo")).toBeFocused();
    await page.keyboard.press("Shift+Tab");
    await expect(terminos).toBeFocused();
    const conContorno = await terminos.evaluate((el) => {
      for (let e: Element | null = el; e && e.tagName !== "FORM"; e = e.parentElement) if (getComputedStyle(e).outlineStyle === "solid") return true;
      return false;
    });
    expect(conContorno).toBe(true);
    await page.keyboard.press("Space");
    await expect(terminos).toBeChecked();
    await page.keyboard.press("Space");
    await expect(terminos).not.toBeChecked();

    // La deshabilitada se salta y no cambia al tocar su texto.
    await casilla("Viernes").focus();
    await page.keyboard.press("Tab");
    await expect(casilla("Revisé los datos del pedido")).toBeFocused();
    await expect(casilla("Cobro automático")).toBeDisabled();
    await muestra.getByText("Cobro automático").click({ force: true });
    await expect(casilla("Cobro automático")).not.toBeChecked();
  });

  test(`${diseno}: funciona en un formulario normal`, async ({ page }) => {
    const { muestra, casilla } = await abrir(page, diseno);
    const form = muestra.locator("form");
    const datos = () => form.evaluate((f: HTMLFormElement) => [...new FormData(f)].map((d) => d.join("=")));
    const valido = () => form.evaluate((f: HTMLFormElement) => f.checkValidity());
    expect(await datos()).toEqual(["avisar=on", "dias=Lunes", "dias=Viernes"]);
    expect(await valido()).toBe(false); // falta la obligatoria
    await muestra.getByText("Acepto los términos y condiciones").click();
    await expect(casilla("Acepto los términos y condiciones")).toBeChecked();
    expect(await valido()).toBe(true);
    expect(await datos()).toContain("terminos=si");
    await form.evaluate((f: HTMLFormElement) => f.reset());
    await expect(casilla("Acepto los términos y condiciones")).not.toBeChecked();
    await expect(casilla("Avisar por correo")).toBeChecked();
  });

  test(`${diseno}: parcial cuando solo hay algunas marcadas`, async ({ page }) => {
    const { casilla } = await abrir(page, diseno);
    const todas = casilla("Todos los días");
    await expect(todas).toBeChecked({ indeterminate: true });
    await todas.click();
    await expect(todas).toBeChecked();
    for (const d of ["Lunes", "Miércoles", "Viernes"]) await expect(casilla(d)).toBeChecked();
    await casilla("Lunes").click();
    await expect(todas).toBeChecked({ indeterminate: true });
    await casilla("Miércoles").click();
    await casilla("Viernes").click();
    await expect(todas).toBeChecked({ indeterminate: false, checked: false });
  });

  test(`${diseno}: la ayuda y el error se leen con la casilla`, async ({ page }) => {
    const { casilla } = await abrir(page, diseno);
    await expect(casilla("Avisar por correo")).toHaveAccessibleDescription("Un día antes de la clase.");
    const revisado = casilla("Revisé los datos del pedido");
    await expect(revisado).toHaveAttribute("aria-invalid", "true");
    await expect(revisado).toHaveAccessibleDescription("Marca esta casilla para continuar.");
    await revisado.click();
    await expect(revisado).toBeChecked();
    await expect(revisado).not.toHaveAttribute("aria-invalid");
    await expect(revisado).toHaveAccessibleDescription("");
  });

  test(`${diseno}: en el acceso, "Recordarme" viene marcada`, async ({ page }) => {
    const base = estilo("base");
    await page.setViewportSize({ width: 360, height: 800 });
    await abrirVista(page, "acceso", { ...base, disenos: { ...base.disenos, casilla: diseno } });
    const recordar = page.getByRole("checkbox", { name: "Recordarme" });
    const enviado = () => page.locator("form").evaluate((f: HTMLFormElement) => new FormData(f).get("recordar"));
    await expect(recordar).toBeChecked();
    expect(await enviado()).toBe("on");
    await page.getByText("Recordarme").click();
    await expect(recordar).not.toBeChecked();
    expect(await enviado()).toBeNull();
    expect(await desborde(page)).toBeLessThanOrEqual(0);
  });

  test(`${diseno}: no depende del catálogo`, () => {
    const codigo = readFileSync(new URL(`../src/disenos/casilla/${diseno}.tsx`, import.meta.url), "utf8");
    expect(codigo).not.toMatch(/@\/(catalogo|disenos|temas)\//);
  });
}

test("tarjeta: se toca en cualquier parte, también en la ayuda y el borde", async ({ page }) => {
  const { muestra, casilla } = await abrir(page, "tarjeta");
  const avisar = casilla("Avisar por correo");
  const texto = muestra.getByText("Un día antes de la clase.");
  await texto.scrollIntoViewIfNeeded();
  const ayuda = (await texto.boundingBox())!;
  await page.mouse.click(ayuda.x + 20, ayuda.y + ayuda.height / 2);
  await expect(avisar).not.toBeChecked();
  await page.mouse.click(ayuda.x - 8, ayuda.y + ayuda.height + 6);
  await expect(avisar).toBeChecked();
});

test("tarjeta marcada: los textos se leen en todas las paletas", () => {
  const fallos: string[] = [];
  for (const paleta of Object.keys(PALETAS) as PaletaId[]) {
    for (const marca of [undefined, "#ffcc00", "#e91e63", "#00c853", "#1a1a1a", "#f5f5f5", "#7b2ff7"]) {
      const p = coloresDe({ paleta, marca });
      for (const i of [0, 1] as const) {
        const fondo = mezclar(p.primario[i], p.superficie[i], 0.07);
        for (const t of ["texto", "textoSuave"] as const) {
          const c = contraste(p[t][i], fondo);
          if (c < 4.5) fallos.push(`${paleta} ${marca ?? "sin marca"} ${i ? "oscuro" : "claro"} ${t}: ${c.toFixed(2)}`);
        }
      }
    }
  }
  expect(fallos).toEqual([]);
});
