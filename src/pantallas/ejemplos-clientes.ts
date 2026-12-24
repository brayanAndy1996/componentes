/* Clientes inventados, con sus cobros y visitas. Reemplázalos por los tuyos. */
import type { CalendarDate } from "@internationalized/date";
import type { Cliente } from "@/pantallas/clientes";
import type { Movimiento } from "@/pantallas/cliente";
import { EJEMPLOS } from "@/pantallas/datos-ejemplo";
import type { Reserva } from "@/pantallas/lista";

type NegocioId = keyof typeof EJEMPLOS;
type Cobro = [concepto: string, monto: number];
type Muestra = {
  grupo: { nombre: string; opciones: string[] };
  /** El grupo de cada cliente, según lo que reserva o cómo se llama. */
  grupoDe: (nombre: string, detalle: string) => string;
  /** Un cobro cada tantos días. */
  cada: number;
  cobros: (grupo: string, i: number) => Cobro[];
  /** A quiénes les falta pagar el último cobro. */
  deben: string[];
  notas: Record<string, string>;
};

export const MUESTRAS: Record<NegocioId, Muestra> = {
  natacion: {
    grupo: { nombre: "Plan", opciones: ["Mensualidad bebés", "Mensualidad niños", "Mensualidad adultos", "Clase suelta"] },
    grupoDe: (_, d) => (d.startsWith("Bebés") ? "Mensualidad bebés" : d.startsWith("Niños") ? "Mensualidad niños" : d.startsWith("Adultos") ? "Mensualidad adultos" : "Clase suelta"),
    cada: 30,
    cobros: (g) => Array(4).fill([g, { "Mensualidad bebés": 180, "Mensualidad niños": 180, "Mensualidad adultos": 200 }[g] ?? 35]),
    deben: ["Lucía Fernández", "Renata Vega", "Emilia Cárdenas"],
    notas: { "Lucía Fernández": "La recoge su abuela, la señora Carmen. Usa gafas con aumento.", "Diego Salazar": "Lesión antigua en el hombro derecho: evitar mariposa." },
  },
  restaurante: {
    grupo: { nombre: "Tipo", opciones: ["Persona", "Familia", "Empresa"] },
    grupoDe: (n) => (n.startsWith("Familia") ? "Familia" : n.startsWith("Estudio") ? "Empresa" : "Persona"),
    cada: 18,
    cobros: (g, i) => (g === "Empresa" ? [["Adelanto del salón privado", 450], ["Almuerzo de equipo", 780], ["Almuerzo de equipo", 715]] : [["Cena", 96 + i * 7.5], ["Almuerzo", 58 + i * 4], ["Cena", 121.5]]),
    deben: ["Estudio Norte"],
    notas: { "Familia Rojas": "Una niña celíaca: avisar a cocina.", "Estudio Norte": "Factura a nombre de la empresa. Piden siempre el salón privado.", "Julia Paredes": "Prefiere la mesa junto a la ventana." },
  },
  botica: {
    grupo: { nombre: "Tipo", opciones: ["Mostrador", "A domicilio", "Tratamiento mensual"] },
    grupoDe: (_, d) => (d.startsWith("Entrega") ? "A domicilio" : d.startsWith("Receta") ? "Tratamiento mensual" : "Mostrador"),
    cada: 14,
    cobros: (_, i) => [["Paracetamol y alcohol en gel", 14.3 + i], ["Vitamina C efervescente", 22.5], ["Termómetro digital", 28]],
    deben: ["Félix Ramos", "Elsa Cordero"],
    notas: { "Félix Ramos": "Tocar el timbre del segundo piso.", "Hugo Santana": "Avisarle cuando llegue su receta." },
  },
};

/** Todo lo que se necesita para llenar la lista y las fichas. */
export function clientesDeEjemplo(negocio: NegocioId, hoy: CalendarDate) {
  const { grupoDe, cada, cobros, deben, notas } = MUESTRAS[negocio];
  const clientes: Omit<Cliente, "debe">[] = [];
  const movimientos: (Movimiento & { cliente: string })[] = [];
  const visitas: Reserva[] = [];
  EJEMPLOS[negocio].filas.forEach(([nombre, detalle, , hora], i) => {
    const id = `cliente-${i + 1}`;
    const telefono = `555 01${i + 10}`;
    const grupo = grupoDe(nombre, detalle);
    const visita = (n: number) => hoy.subtract({ days: 1 + ((i * 3) % 7) + n * 7 }).toString();
    clientes.push({ id, nombre, telefono, grupo, notas: notas[nombre], desde: hoy.subtract({ months: 5 + ((i * 7) % 26) }).toString(), ultima: visita(0) });
    for (let n = 0; n < 4; n++) visitas.push({ id: `${id}-visita-${n}`, cliente: nombre, telefono, detalle, fecha: visita(n), hora, estado: n === 2 && i % 3 === 0 ? "cancelada" : "confirmada" });
    cobros(grupo, i).forEach(([concepto, monto], n) => {
      const dia = hoy.subtract({ days: 2 + (i % 5) + n * cada });
      movimientos.push({ id: `${id}-cobro-${n}`, cliente: id, fecha: dia.toString(), concepto, monto });
      if (n > 0 || !deben.includes(nombre)) movimientos.push({ id: `${id}-pago-${n}`, cliente: id, fecha: dia.toString(), concepto: `Pago con ${["efectivo", "tarjeta", "transferencia"][(i + n) % 3]}`, monto: -monto });
    });
  });
  return { clientes, movimientos, visitas };
}
