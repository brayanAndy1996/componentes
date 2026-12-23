/* Cuentas de color: contraste (WCAG) y ajuste de luminosidad en OKLCH. */

type RGB = [number, number, number];

export function hexARgb(hex: string): RGB {
  const h = hex.replace("#", "");
  const n = h.length === 3 ? [...h].map((c) => c + c).join("") : h;
  return [0, 2, 4].map((i) => parseInt(n.slice(i, i + 2), 16) / 255) as RGB;
}

const aHex = (rgb: RGB) =>
  "#" + rgb.map((v) => Math.round(Math.min(1, Math.max(0, v)) * 255).toString(16).padStart(2, "0")).join("");
const aLineal = (v: number) => (v <= 0.04045 ? v / 12.92 : ((v + 0.055) / 1.055) ** 2.4);
const aGamma = (v: number) => (v <= 0.0031308 ? v * 12.92 : 1.055 * v ** (1 / 2.4) - 0.055);

export function contraste(a: string, b: string): number {
  const luz = (hex: string) => {
    const [r, g, z] = hexARgb(hex).map(aLineal);
    return 0.2126 * r + 0.7152 * g + 0.0722 * z;
  };
  const [x, y] = [luz(a), luz(b)].sort((m, n) => n - m);
  return (x + 0.05) / (y + 0.05);
}

function aOklab(hex: string): RGB {
  const [r, g, b] = hexARgb(hex).map(aLineal);
  const l = Math.cbrt(0.4122214708 * r + 0.5363325363 * g + 0.0514459929 * b);
  const m = Math.cbrt(0.2119034982 * r + 0.6806995451 * g + 0.1073969566 * b);
  const s = Math.cbrt(0.0883024619 * r + 0.2817188376 * g + 0.6299787005 * b);
  return [
    0.2104542553 * l + 0.793617785 * m - 0.0040720468 * s,
    1.9779984951 * l - 2.428592205 * m + 0.4505937099 * s,
    0.0259040371 * l + 0.7827717662 * m - 0.808675766 * s,
  ];
}

function deOklab([L, a, b]: RGB): string {
  const l = (L + 0.3963377774 * a + 0.2158037573 * b) ** 3;
  const m = (L - 0.1055613458 * a - 0.0638541728 * b) ** 3;
  const s = (L - 0.0894841775 * a - 1.291485548 * b) ** 3;
  return aHex([
    aGamma(4.0767416621 * l - 3.3077115913 * m + 0.2309699292 * s),
    aGamma(-1.2684380046 * l + 2.6097574011 * m - 0.3413193965 * s),
    aGamma(-0.0041960863 * l - 0.7034186147 * m + 1.707614701 * s),
  ]);
}

/** Mezcla dos colores como lo hace color-mix(in oklab, a X%, b). */
export function mezclar(a: string, b: string, parteA: number): string {
  const [x, y] = [aOklab(a), aOklab(b)];
  return deOklab(x.map((v, i) => v * parteA + y[i] * (1 - parteA)) as RGB);
}

/** El blanco o casi negro que mejor se lee encima de un color. */
export const encimaDe = (fondo: string) =>
  contraste("#ffffff", fondo) >= 4.5 ? "#ffffff" : contraste("#0b0b0b", fondo) >= 4.5 ? "#0b0b0b" : "#000000";

/** Acerca un color al negro o al blanco hasta que se lea sobre todos los fondos. */
export function legible(color: string, fondos: string[], hacia: "claro" | "oscuro", minimo = 4.6): string {
  const [, a, b] = aOklab(color);
  let [L] = aOklab(color);
  let actual = color;
  while (fondos.some((f) => contraste(actual, f) < minimo) && L > 0.02 && L < 0.99) {
    L += hacia === "claro" ? 0.01 : -0.01;
    const c = hacia === "claro" ? Math.min(1, (1 - L) / 0.3) : 1; // evita colores fuera de rango
    actual = deOklab([L, a * c, b * c]);
  }
  return actual;
}

/** Tono para el hover: se aleja del texto de encima, o se le acerca si sobra contraste. */
export function resaltar(fondo: string, encima: string): string {
  const alejar = contraste(encima, "#000000") > contraste(encima, "#ffffff") ? "#000000" : "#ffffff";
  return mezclar(fondo, contraste(fondo, encima) > 7 ? encima : alejar, 0.88);
}
