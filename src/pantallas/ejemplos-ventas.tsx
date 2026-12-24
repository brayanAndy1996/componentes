/* Productos y ventas inventados para ver el panel y la caja llenos. Reemplázalos por los tuyos. */
import type { CalendarDate } from "@internationalized/date";
import { Icono, type IconoId } from "@/components/ui/iconos";
import type { MedioPago, Producto, Rango } from "@/components/ui/tipos";
import { dinero, dineroEntero, redondear } from "@/lib/dinero";
import { aFecha, enUTC } from "@/lib/fechas";
import { agruparVentas, cuantosDias, nombrarRango, rangoAnterior, type VentasDia } from "@/lib/periodo";
import type { PeriodoPanel, VentaReciente } from "@/pantallas/panel";

type Fila = [nombre: string, precio: number, categoria: string, icono: IconoId, codigo?: string, stock?: number];
const productos = (prefijo: string, filas: Fila[]): Producto[] =>
  filas.map(([nombre, precio, categoria, icono, codigo, stock], i) => ({ id: `${prefijo}-${i + 1}`, nombre, precio, categoria, icono: <Icono de={icono} />, codigo, stock }));

export const PRODUCTOS = {
  natacion: productos("nat", [
    ["Mensualidad niños", 180, "Clases", "piscina"],
    ["Mensualidad adultos", 200, "Clases", "nadar"],
    ["Aquagym mensual", 160, "Clases", "olas"],
    ["Clase suelta", 35, "Clases", "silbato"],
    ["Nado libre, 1 hora", 20, "Clases", "carriles"],
    ["Gorro de silicona", 25, "Tienda", "gorro", "TIE-011", 18],
    ["Gafas de natación", 45, "Tienda", "gafas", "TIE-024", 7],
    ["Tabla flotadora", 38, "Tienda", "flotador", "TIE-030", 3],
    ["Agua mineral", 3.5, "Tienda", "agua", "TIE-002", 60],
    ["Casillero, 1 mes", 30, "Tienda", "candado", undefined, 0],
  ]),
  restaurante: productos("res", [
    ["Pizza margarita", 32, "Platos", "pizza"],
    ["Pasta al pesto", 28, "Platos", "plato"],
    ["Pescado del día", 42, "Platos", "pescado", undefined, 4],
    ["Hamburguesa de la casa", 29.5, "Platos", "hamburguesa"],
    ["Sopa de tomate", 16, "Entradas", "sopa"],
    ["Pan al ajo", 12, "Entradas", "pan"],
    ["Cerveza artesanal", 14, "Bebidas", "cerveza"],
    ["Copa de vino", 18, "Bebidas", "copa"],
    ["Café", 7, "Bebidas", "cafe"],
    ["Torta de chocolate", 14.5, "Postres", "torta", undefined, 2],
    ["Helado, 2 bolas", 11, "Postres", "helado"],
  ]),
  botica: productos("bot", [
    ["Paracetamol 500 mg, 10 tabletas", 4.5, "Medicinas", "pastilla", "7750142000018", 320],
    ["Ibuprofeno 400 mg, 10 tabletas", 6.9, "Medicinas", "pastilla", "7750142000025", 145],
    ["Jarabe para la tos 120 ml", 18.9, "Medicinas", "jarabe", "7750142000032", 24],
    ["Suero oral sabor fresa", 5.2, "Medicinas", "frasco", "7750142000049", 0],
    ["Vitamina C efervescente", 22.5, "Vitaminas", "frasco", "7750208000011", 96],
    ["Alcohol en gel 250 ml", 9.8, "Cuidado", "frasco", "7750087000014", 14],
    ["Venda elástica 10 cm", 7.4, "Cuidado", "curita", "7750019000019", 41],
    ["Termómetro digital", 28, "Cuidado", "termometro", "7750019000026", 5],
    ["Mascarillas, caja de 50", 15.5, "Cuidado", "mascarilla", "7750019000033", 62],
  ]),
};
type NegocioId = keyof typeof PRODUCTOS;

export const MEDIOS: MedioPago[] = [
  { id: "efectivo", nombre: "Efectivo", icono: <Icono de="efectivo" className="size-6" />, conVuelto: true },
  { id: "tarjeta", nombre: "Tarjeta", icono: <Icono de="tarjeta" className="size-6" /> },
  { id: "transferencia", nombre: "Transferencia", icono: <Icono de="celular" className="size-6" /> },
];

/* Números que parecen al azar pero siempre salen iguales. */
const azar = (n: number) => {
  const x = Math.sin(n * 12.9898) * 43758.5453;
  return x - Math.floor(x);
};

/** Ventas por día, ticket promedio y cuánto se mueve cada día, de lunes a domingo. */
const RITMO: Record<NegocioId, { ventas: number; ticket: number; semana: number[] }> = {
  natacion: { ventas: 16, ticket: 88, semana: [1.2, 1, 1.1, 0.9, 0.9, 1.3, 0.3] },
  restaurante: { ventas: 46, ticket: 58, semana: [0.4, 0.8, 0.9, 1, 1.4, 1.6, 1.3] },
  botica: { ventas: 92, ticket: 21, semana: [1.15, 1, 1, 0.95, 1.1, 1.05, 0.6] },
};

/** Un día de ventas. El mismo día siempre da lo mismo, y el negocio crece un poco con el tiempo. */
function diaDeEjemplo(negocio: NegocioId, fecha: string, hoy: CalendarDate): VentasDia {
  const { ventas, ticket, semana } = RITMO[negocio];
  const numero = Math.round(enUTC(fecha).getTime() / 86_400_000);
  const haceDias = cuantosDias({ desde: fecha, hasta: hoy.toString() }) - 1;
  const factor = semana[(enUTC(fecha).getUTCDay() + 6) % 7] * (1.07 - haceDias * 0.0004);
  const n = Math.max(1, Math.round(ventas * factor * (0.85 + azar(numero) * 0.3)));
  return { fecha, ventas: n, total: Math.round(n * ticket * (0.9 + azar(numero + 101) * 0.2)) };
}
const diasDeEjemplo = (negocio: NegocioId, rango: Rango, hoy: CalendarDate) =>
  Array.from({ length: cuantosDias(rango) }, (_, i) => diaDeEjemplo(negocio, aFecha(rango.desde)!.add({ days: i }).toString(), hoy));

const suma = (lista: VentasDia[], de: "total" | "ventas") => lista.reduce((s, d) => s + d[de], 0);
const cambio = (ahora: number, antes: number) => (antes ? ((ahora - antes) / antes) * 100 : undefined);

/** Lo que muestra el panel para un rango. `nuevas` son las ventas hechas hoy en la caja de muestra. */
export function periodoDeEjemplo(negocio: NegocioId, rango: Rango, hoy: CalendarDate, nuevas: number[] = []): PeriodoPanel {
  const ahora = diasDeEjemplo(negocio, rango, hoy).map((d) => (d.fecha === hoy.toString() ? { ...d, total: d.total + nuevas.reduce((s, n) => s + n, 0), ventas: d.ventas + nuevas.length } : d));
  const antes = diasDeEjemplo(negocio, rangoAnterior(rango), hoy);
  const { grupos, ...grafico } = agruparVentas(ahora, antes);
  const n = ahora.length;
  const total = suma(ahora, "total");
  const promedio = (l: VentasDia[]) => suma(l, "total") / suma(l, "ventas");
  const anuladas = [Math.round(n * 0.4), Math.round(n * 0.3)];
  return {
    ...nombrarRango(rango, hoy.toString()),
    ...grafico,
    datos: [
      { id: "ventas", titulo: "Ventas", valor: dineroEntero(total), cambio: cambio(total, suma(antes, "total")), icono: <Icono de="monedas" />, tendencia: grupos.map((d) => d.total) },
      { id: "tickets", titulo: "Tickets", valor: suma(ahora, "ventas").toLocaleString("es-PE"), cambio: cambio(suma(ahora, "ventas"), suma(antes, "ventas")), icono: <Icono de="recibo" />, tendencia: grupos.map((d) => d.ventas) },
      { id: "promedio", titulo: "Ticket promedio", valor: dinero(redondear(promedio(ahora))), cambio: cambio(promedio(ahora), promedio(antes)), icono: <Icono de="calculadora" />, tendencia: grupos.map((d) => d.total / d.ventas) },
      { id: "anuladas", titulo: "Anuladas", valor: String(anuladas[0]), cambio: cambio(anuladas[0], anuladas[1]), subirEsMalo: true, icono: <Icono de="egreso" /> },
    ],
    ranking: [0.2, 0.16, 0.11, 0.08, 0.05].map((parte, i) => {
      const p = PRODUCTOS[negocio][(i * 2) % PRODUCTOS[negocio].length];
      const unidades = Math.max(1, Math.round((total * parte) / p.precio));
      return { id: p.id, texto: p.nombre, detalle: unidades === 1 ? "1 unidad" : `${unidades.toLocaleString("es-PE")} unidades`, valor: redondear(unidades * p.precio) };
    }),
  };
}

export function ultimasDeEjemplo(negocio: NegocioId): VentaReciente[] {
  const lista = PRODUCTOS[negocio];
  return Array.from({ length: 6 }, (_, i) => {
    const [a, b] = [lista[(i * 3) % lista.length], lista[(i * 5 + 1) % lista.length]];
    const cuantos = 1 + (i % 2);
    const minutos = 11 * 60 + 52 - i * 13;
    return {
      id: `venta-${i}`,
      hora: `${String(Math.floor(minutos / 60)).padStart(2, "0")}:${String(minutos % 60).padStart(2, "0")}`,
      detalle: a === b ? a.nombre : `${a.nombre}${cuantos > 1 ? ` × ${cuantos}` : ""} y ${b.nombre}`,
      medio: MEDIOS[i % 3].nombre,
      total: redondear(a === b ? a.precio : a.precio * cuantos + b.precio),
    };
  });
}
