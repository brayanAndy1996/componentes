/*
 * REGISTRO: todo lo que aparece en el catálogo.
 * Para agregar un diseño nuevo:
 *   1. crea src/disenos/<tipo>/<id>.tsx con el mismo nombre exportado
 *   2. agrega su id en DISENOS (src/temas/estilo.ts)
 *   3. agrégalo aquí, con una frase que diga cuándo conviene
 */
import * as botonBloque from "@/disenos/boton/bloque";
import * as botonRelieve from "@/disenos/boton/relieve";
import * as botonSolido from "@/disenos/boton/solido";
import * as fechaAtajos from "@/disenos/campo-fecha/atajos";
import * as fechaClasico from "@/disenos/campo-fecha/clasico";
import * as fechaTira from "@/disenos/campo-fecha/tira";
import * as tablaLibreta from "@/disenos/tabla/libreta";
import * as tablaLimpia from "@/disenos/tabla/limpia";
import * as tablaTarjetas from "@/disenos/tabla/tarjetas";
import type { Elecciones, TipoId } from "@/temas/estilo";

export const COMPONENTES = {
  boton: { solido: botonSolido.Boton, relieve: botonRelieve.Boton, bloque: botonBloque.Boton },
  "campo-fecha": { clasico: fechaClasico.CampoFecha, atajos: fechaAtajos.CampoFecha, tira: fechaTira.CampoFecha },
  tabla: { limpia: tablaLimpia.Tabla, tarjetas: tablaTarjetas.Tabla, libreta: tablaLibreta.Tabla },
} satisfies { [T in TipoId]: Record<Elecciones[T], unknown> };

type Ficha = { nombre: string; conviene: string };
export const TIPOS: { [T in TipoId]: { nombre: string; grupo: string; resumen: string; disenos: Record<Elecciones[T], Ficha> } } = {
  boton: {
    nombre: "Botón",
    grupo: "Acciones",
    resumen: "Para guardar, enviar, confirmar o empezar algo.",
    disenos: {
      solido: { nombre: "Sólido", conviene: "Sistemas de uso diario. No distrae y funciona con cualquier marca." },
      relieve: { nombre: "Relieve", conviene: "Pantallas táctiles, cajas y apps para niños. Se siente como una tecla." },
      bloque: { nombre: "Bloque", conviene: "Páginas públicas con carácter: restaurantes, eventos, promociones." },
    },
  },
  "campo-fecha": {
    nombre: "Fecha",
    grupo: "Campos",
    resumen: "Para elegir un solo día.",
    disenos: {
      clasico: { nombre: "Clásico", conviene: "Formularios largos y fechas lejanas. Se puede escribir o elegir." },
      atajos: { nombre: "Con atajos", conviene: "Filtros y pedidos, donde casi siempre es hoy o mañana." },
      tira: { nombre: "Tira de días", conviene: "Reservas de clases, mesas o turnos dentro de la semana." },
    },
  },
  tabla: {
    nombre: "Tabla",
    grupo: "Datos",
    resumen: "Para listas de clientes, reservas, productos o ventas.",
    disenos: {
      limpia: { nombre: "Limpia", conviene: "Paneles generales. Fácil de leer; en celular se compacta en dos renglones." },
      tarjetas: { nombre: "Tarjetas", conviene: "Listas cortas donde cada fila importa. En celular, cada una es una ficha." },
      libreta: { nombre: "Libreta", conviene: "Muchos datos a la vez: inventario, caja, asistencia. En celular se desliza." },
    },
  },
};

/* Piezas con un solo diseño por ahora. */
export const APOYO = [
  { id: "campo-texto", nombre: "Texto", grupo: "Campos" },
  { id: "seleccion", nombre: "Lista desplegable", grupo: "Campos" },
  { id: "casilla", nombre: "Casilla", grupo: "Campos" },
  { id: "estado", nombre: "Estado", grupo: "Datos" },
] as const;
export type ApoyoId = (typeof APOYO)[number]["id"];
