import { readFileSync } from "node:fs";
import type { Page } from "@playwright/test";
import type { Estilo } from "../src/temas/estilo.ts";

export const estilo = (id: string): Estilo => JSON.parse(readFileSync(new URL(`../estilos/${id}.json`, import.meta.url), "utf8"));

/** Abre una pantalla suelta con un estilo, como la muestra el armador. */
export async function abrirVista(page: Page, pantalla: "publica" | "acceso" | "lista" | "horario" | "formulario" | "panel" | "caja" | "clientes" | "cliente", e: Estilo, modo: "claro" | "oscuro" = "claro") {
  await page.goto("about:blank"); // cambiar solo el # no recarga la página
  await page.goto(`/vista#${encodeURIComponent(JSON.stringify({ pantalla, modo, estilo: e }))}`);
  await page.locator("h1").waitFor();
  await quieto(page);
}

/** Espera a que terminen las transiciones de color, para no medir a mitad de camino. */
export const quieto = (page: Page) =>
  page.waitForFunction(() => document.getAnimations().every((a) => a.playState !== "running" || a.effect?.getComputedTiming().endTime === Infinity));

/** Abre una página del catálogo con un borrador puesto. */
export async function conBorrador(page: Page, e: Estilo, modo: "claro" | "oscuro" = "claro") {
  await page.addInitScript((v) => {
    if (window.top === window && !localStorage.getItem("componentes:borrador")) localStorage.setItem("componentes:borrador", v);
  }, JSON.stringify({ estilo: e, modo }));
}

export const desborde = (page: Page) => page.evaluate(() => document.documentElement.scrollWidth - window.innerWidth);
