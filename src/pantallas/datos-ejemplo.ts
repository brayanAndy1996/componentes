/* Datos inventados para ver las pantallas llenas. Reemplázalos por los tuyos. */
import { type CalendarDate, startOfWeek } from "@internationalized/date";
import type { TurnoDeGrupo } from "./horario";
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

/* Cada clase o turno se repite en ciertos días: 0 es lunes y 6, domingo. */
type Clase = [grupo: string, titulo: string, detalle: string, color: TurnoDeGrupo["color"], dias: number[], inicio: string, fin: string, usados: number, total: number];

const CLASES_NATACION: Clase[] = [
  ["Bebés", "Bebés, nivel 1", "Prof. Andrea, carril 1", "aviso", [0, 2, 4], "09:00", "09:45", 5, 6],
  ["Niños", "Niños, nivel 1", "Prof. Luis, carril 2", "primario", [0, 2, 4], "15:00", "16:00", 7, 10],
  ["Niños", "Niños, nivel 2", "Prof. Andrea, carril 3", "primario", [0, 2, 4], "15:30", "16:30", 10, 10],
  ["Niños", "Niños, nivel 3", "Prof. Luis, carril 4", "primario", [1, 3], "16:00", "17:00", 6, 10],
  ["Adultos", "Adultos, inicial", "Prof. Carla, carril 1", "exito", [0, 1, 3], "18:00", "19:00", 8, 12],
  ["Adultos", "Adultos, avanzado", "Prof. Marco, carriles 3 y 4", "exito", [1, 3], "08:00", "09:00", 9, 12],
  ["Aquagym", "Aquagym", "Prof. Carla, piscina baja", "info", [1, 3], "10:00", "11:00", 14, 20],
  ["Niños", "Niños, nivel 1", "Prof. Luis, carril 2", "primario", [5], "09:00", "10:00", 10, 10],
  ["Bebés", "Bebés, nivel 1", "Prof. Andrea, carril 1", "aviso", [5], "10:00", "10:45", 3, 6],
  ["Aquagym", "Aquagym en familia", "Prof. Carla, piscina baja", "info", [5], "11:00", "12:00", 9, 20],
];

const TURNOS_RESTAURANTE: Clase[] = [
  ["Cocina", "Cocina, almuerzo", "Marta, Iván y Leo", "exito", [1, 2, 3, 4, 5, 6], "11:00", "16:00", 3, 3],
  ["Salón", "Salón, almuerzo", "Nora y Tomás", "primario", [1, 2, 3, 4], "12:00", "16:00", 2, 3],
  ["Salón", "Salón, almuerzo", "Nora, Tomás, Eva y Hugo", "primario", [5, 6], "12:00", "16:30", 4, 4],
  ["Cocina", "Cocina, cena", "Rosa y Leo", "exito", [3, 4, 5], "18:00", "23:00", 2, 3],
  ["Salón", "Salón, cena", "Eva y Hugo", "primario", [3], "19:00", "23:00", 2, 2],
  ["Barra", "Barra, cena", "Julián", "info", [4, 5], "19:00", "23:00", 1, 2],
  ["Limpieza", "Limpieza general", "Equipo completo", "neutro", [0], "09:00", "12:00", 5, 6],
];

const BOTICA: Fila[] = [
  ["Rosario Medina", "Toma de presión", 0, "09:30", "confirmada"],
  ["Félix Ramos", "Entrega a domicilio", 0, "10:00", "pendiente"],
  ["Marisol Díaz", "Inyectable", 0, "11:15", "confirmada"],
  ["Hugo Santana", "Receta por preparar", 0, "16:00", "pendiente"],
  ["Elsa Cordero", "Toma de presión", 1, "09:00", "confirmada"],
  ["Raúl Espinoza", "Entrega a domicilio", 1, "12:30", "confirmada"],
  ["Gladys Peña", "Inyectable", 1, "17:45", "cancelada"],
  ["Iván Cabrera", "Receta por preparar", 2, "10:30", "confirmada"],
  ["Noemí Vargas", "Toma de presión", 3, "08:45", "pendiente"],
];

const TURNOS_BOTICA: Clase[] = [
  ["Mostrador", "Mostrador, mañana", "Clara y Beto", "primario", [0, 1, 2, 3, 4, 5], "08:00", "14:00", 2, 2],
  ["Mostrador", "Mostrador, tarde", "Lía", "primario", [0, 1, 2, 3, 4], "14:00", "20:00", 1, 2],
  ["Químico", "Químico de turno", "Dr. Salas", "exito", [0, 2, 4], "09:00", "13:00", 1, 1],
  ["Químico", "Químico de turno", "Dra. Prado", "exito", [1, 3, 5], "09:00", "13:00", 1, 1],
  ["Reparto", "Reparto a domicilio", "Memo", "info", [0, 1, 2, 3, 4, 5], "15:00", "19:00", 1, 2],
  ["Almacén", "Conteo de inventario", "Todo el equipo", "neutro", [6], "09:00", "12:00", 4, 5],
];

export const EJEMPLOS = {
  natacion: { marca: "Delfín Natación", lema: "Escuela de natación", logo: "olas" as const, nombres: { cliente: "Alumno", detalle: "Clase" }, filas: NATACION, usuario: "Rosa Medina", textos: { crear: "Nueva clase", editar: "Editar clase" }, servicios: ["Bebés, nivel 1", "Niños, nivel 1", "Niños, nivel 2", "Niños, nivel 3", "Adultos, inicial", "Adultos, avanzado", "Clase particular"], clases: CLASES_NATACION },
  restaurante: { marca: "La Mesa Larga", lema: "Restaurante", logo: "cubiertos" as const, nombres: { cliente: "Cliente", detalle: "Mesa" }, filas: RESTAURANTE, usuario: "Rosa Medina", textos: { crear: "Nuevo turno", editar: "Editar turno" }, servicios: ["Terraza, 2 personas", "Terraza, 4 personas", "Terraza, 6 personas", "Terraza, 8 personas", "Salón, 2 personas", "Salón, 3 personas", "Salón, 5 personas", "Barra, 1 persona", "Barra, 2 personas", "Privado, 12 personas"], clases: TURNOS_RESTAURANTE },
  botica: { marca: "Botica La Salud", lema: "Botica de barrio", logo: "botica" as const, nombres: { cliente: "Cliente", detalle: "Servicio" }, filas: BOTICA, usuario: "Rosa Medina", textos: { crear: "Nuevo turno", editar: "Editar turno" }, servicios: ["Toma de presión", "Inyectable", "Entrega a domicilio", "Receta por preparar"], clases: TURNOS_BOTICA },
};

export const reservasDeEjemplo = (filas: Fila[], hoy: CalendarDate): Reserva[] =>
  filas.map(([cliente, detalle, dias, hora, estado], i) => ({ id: String(i + 1), cliente, detalle, fecha: hoy.add({ days: dias }).toString(), hora, estado, telefono: `555 01${String(i + 10)}` }));

/** Las clases de la semana pasada, esta y las dos siguientes. */
export function turnosDeEjemplo(clases: Clase[], hoy: CalendarDate): TurnoDeGrupo[] {
  const lunes = startOfWeek(hoy, "es-ES", "mon");
  return [-1, 0, 1, 2].flatMap((semana) =>
    clases.flatMap(([grupo, titulo, detalle, color, dias, inicio, fin, usados, total], i) =>
      dias.map((dia) => ({ id: `${semana}-${i}-${dia}`, grupo, titulo, detalle, color, fecha: lunes.add({ weeks: semana, days: dia }).toString(), inicio, fin, cupos: { usados, total } })),
    ),
  );
}
