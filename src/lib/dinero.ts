/* La moneda de todo el proyecto: cámbiala solo aquí.
   Ejemplos: ("MXN", "es-MX"), ("COP", "es-CO"), ("EUR", "es-ES"), ("USD", "es-EC"). */
const MONEDA = "PEN";
const PAIS = "es-PE";

const completo = new Intl.NumberFormat(PAIS, { style: "currency", currency: MONEDA });
const entero = new Intl.NumberFormat(PAIS, { style: "currency", currency: MONEDA, maximumFractionDigits: 0 });

/** Con céntimos, para precios y cuentas: "S/ 12.50" */
export const dinero = (n: number) => completo.format(n);

/** Sin céntimos, para totales y gráficos: "S/ 1,240" */
export const dineroEntero = (n: number) => entero.format(n);

/** Evita errores como 0.1 + 0.2 = 0.30000000000000004 */
export const redondear = (n: number) => Math.round((n + Number.EPSILON) * 100) / 100;

/** Lee lo que alguien escribe: "12,50" o "12.50". Devuelve null si no es un monto. */
export function aMonto(texto: string): number | null {
  const limpio = texto.trim().replace(",", ".");
  return /^\d+(\.\d{1,2})?$/.test(limpio) ? Number(limpio) : null;
}

/** Montos rápidos para pagar en efectivo: el exacto y los billetes que siguen. */
export function montosRapidos(total: number): number[] {
  const billetes = [10, 20, 50, 100, 200].map((b) => Math.ceil(total / b) * b);
  return [...new Set([total, ...billetes])].sort((a, b) => a - b).slice(0, 4);
}
