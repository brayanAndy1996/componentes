/* Datos inventados para ver las pantallas llenas. Reemplázalos por los tuyos. */
import type { CalendarDate } from "@internationalized/date";
import type { Reserva } from "./lista";

type Fila = [cliente: string, detalle: string, enDias: number, hora: string, estado: Reserva["estado"]];

const NATACION: Fila[] = [
  ["Valentina Rojas", "Bebés, nivel 1", 0, "09:00", "confirmada"],
  ["Mateo Quispe", "Niños, nivel 2", 0, "16:00", "confirmada"],
  ["Lucía Fernández", "Niños, nivel 2", 0, "16:00", "pendiente"],
  ["Diego Salazar", "Adultos, inicial", 0, "19:30", "confirmada"],
  ["Camila Torres", "Clase particular", 1, "08:00", "pendiente"],
  ["Joaquín Paredes", "Niños, nivel 1", 1, "15:00", "confirmada"],
  ["Renata Vega", "Bebés, nivel 1", 1, "09:00", "cancelada"],
  ["Sebastián Núñez", "Adultos, avanzado", 2, "06:30", "confirmada"],
  ["Emilia Cárdenas", "Niños, nivel 3", 2, "17:00", "confirmada"],
  ["Thiago Mendoza", "Clase particular", 3, "11:00", "pendiente"],
  ["Abril Castillo", "Niños, nivel 1", 4, "15:00", "confirmada"],
];

const RESTAURANTE: Fila[] = [
  ["Familia Rojas", "Terraza, 6 personas", 0, "13:00", "confirmada"],
  ["Andrés Molina", "Salón, 2 personas", 0, "13:30", "pendiente"],
  ["Carla Benítez", "Barra, 2 personas", 0, "20:00", "confirmada"],
  ["Estudio Norte", "Privado, 12 personas", 0, "20:30", "confirmada"],
  ["Julia Paredes", "Terraza, 4 personas", 1, "13:00", "confirmada"],
  ["Óscar Ledesma", "Salón, 3 personas", 1, "21:00", "cancelada"],
  ["Natalia Ríos", "Terraza, 2 personas", 1, "21:00", "pendiente"],
  ["Pablo Herrera", "Salón, 5 personas", 2, "14:00", "confirmada"],
  ["Inés Aguilar", "Barra, 1 persona", 2, "20:00", "confirmada"],
  ["Familia Soto", "Terraza, 8 personas", 3, "13:30", "pendiente"],
  ["Bruno Acosta", "Salón, 2 personas", 4, "20:30", "confirmada"],
];

export const EJEMPLOS = {
  natacion: { marca: "Delfín Natación", nombres: { cliente: "Alumno", detalle: "Clase" }, filas: NATACION },
  restaurante: { marca: "La Mesa Larga", nombres: { cliente: "Cliente", detalle: "Mesa" }, filas: RESTAURANTE },
};

export const reservasDeEjemplo = (filas: Fila[], hoy: CalendarDate): Reserva[] =>
  filas.map(([cliente, detalle, dias, hora, estado], i) => ({ id: String(i + 1), cliente, detalle, fecha: hoy.add({ days: dias }).toString(), hora, estado }));
