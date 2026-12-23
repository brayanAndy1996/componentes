import { expect, test } from "@playwright/test";
import { contraste, mezclar, resaltar } from "../src/temas/color.ts";
import { coloresDe } from "../src/temas/estilo.ts";
import { ESTADOS, PALETAS, type PaletaId, PELIGRO_SOLIDO } from "../src/temas/paletas.ts";

/* Todo texto debe leerse (contraste 4.5, WCAG AA) en cada paleta, en ambos
   modos, y también con cualquier color de marca. */
const MARCAS = [undefined, "#ffcc00", "#e91e63", "#00c853", "#1a1a1a", "#f5f5f5", "#7b2ff7"];

test("el botón de peligro relleno se lee, también con el cursor encima", () => {
  const { fondo, texto } = PELIGRO_SOLIDO;
  expect(contraste(texto, fondo)).toBeGreaterThanOrEqual(4.5);
  expect(contraste(texto, resaltar(fondo, texto))).toBeGreaterThanOrEqual(4.5);
});

for (const paleta of Object.keys(PALETAS) as PaletaId[]) {
  test(`los textos se leen en la paleta ${paleta}`, () => {
    const fallos: string[] = [];
    for (const marca of MARCAS) {
      const p = coloresDe({ paleta, marca });
      for (const i of [0, 1] as const) {
        const ver = (que: string, texto: string, fondo: string) => {
          const c = contraste(texto, fondo);
          if (c < 4.5) fallos.push(`${marca ?? "sin marca"} ${i ? "oscuro" : "claro"} ${que}: ${c.toFixed(2)}`);
        };
        for (const t of ["texto", "textoSuave", "primarioTexto"] as const)
          for (const f of ["fondo", "superficie", "superficie2", "campo"] as const) ver(`${t} sobre ${f}`, p[t][i], p[f][i]);
        ver("botón", p.sobrePrimario[i], p.primario[i]);
        ver("botón con el cursor encima", p.sobrePrimario[i], resaltar(p.primario[i], p.sobrePrimario[i]));
        ver("botón suave", p.primarioTexto[i], mezclar(p.primario[i], p.superficie[i], 0.13));
        ver("acento", p.sobreAcento[i], p.acento[i]);
        for (const [nombre, par] of Object.entries(ESTADOS)) {
          ver(nombre, par[i], p.superficie[i]);
          if (nombre !== "peligro") ver(`${nombre} suave`, par[i], mezclar(par[i], p.superficie[i], 0.13));
          else for (const parte of [0.18, 0.24]) ver(`peligro suave al ${parte}`, par[i], mezclar(PELIGRO_SOLIDO.fondo, p.superficie[i], parte));
        }
      }
    }
    expect(fallos).toEqual([]);
  });
}
