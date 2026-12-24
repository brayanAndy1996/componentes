/* Textos y datos inventados de la página pública. Reemplázalos por los de tu negocio. */
import { Icono, type IconoId } from "@/components/ui/iconos";
import type { Atencion, Plan, Servicio } from "@/components/ui/tipos";
import { dinero, dineroEntero } from "@/lib/dinero";
import type { NegocioPublico } from "@/pantallas/publica";

const icono = (de: IconoId) => <Icono de={de} />;
const dias = (lista: number[], abre: string, cierra: string): Atencion[] => lista.map((dia) => ({ dia, abre, cierra }));
const plan = (id: string, nombre: string, precio: number, cada: string, incluye: string[], reserva?: string, extra: Partial<Plan> = {}) => ({ id, nombre, precio: dineroEntero(precio), cada, incluye, reserva, ...extra });
const plato = (grupo: string, nombre: string, precio: number, descripcion?: string, etiqueta?: string): Servicio => ({ id: nombre, grupo, nombre, precio: dinero(precio), descripcion, etiqueta });

export const PUBLICOS: Record<"natacion" | "restaurante" | "botica", NegocioPublico> = {
  natacion: {
    reservar: "Reservar una clase",
    portada: { titulo: "Aprende a nadar sin apuro", texto: "Clases para bebés, niños y adultos, en grupos de 12 personas como máximo." },
    servicios: {
      titulo: "Clases para cada edad",
      enlace: "Clases",
      texto: "El nivel se decide el primer día, dentro del agua. Así cada alumno empieza donde le toca.",
      items: [
        { id: "bebes", nombre: "Bebés", descripcion: "Desde los 6 meses, siempre con mamá, papá o quien los cuide en el agua.", icono: icono("bebe") },
        { id: "ninos", nombre: "Niños", descripcion: "Tres niveles: perder el miedo, flotar solos y nadar los cuatro estilos.", icono: icono("nadar") },
        { id: "adultos", nombre: "Adultos", descripcion: "Para empezar de cero o corregir la técnica, temprano o después del trabajo.", icono: icono("gafas") },
        { id: "aquagym", nombre: "Aquagym", descripcion: "Ejercicio sin impacto en la piscina baja. No hace falta saber nadar.", icono: icono("olas"), etiqueta: "Los sábados, en familia" },
      ],
    },
    precios: {
      titulo: "Precios de las clases",
      enlace: "Precios",
      texto: "Sin matrícula. Si faltas y avisas un día antes, recuperas la clase.",
      planes: [
        plan("suelta", "Clase suelta", 35, "por clase", ["Cualquier nivel", "Reserva hasta el mismo día"], "Clase particular"),
        plan("ninos", "Mensualidad niños", 180, "al mes", ["3 clases por semana", "Gorro de regalo", "Informe de avance cada mes"], "Niños, nivel 1", { destacado: "El más elegido" }),
        plan("adultos", "Mensualidad adultos", 200, "al mes", ["3 clases por semana", "1 hora semanal de nado libre"], "Adultos, inicial"),
      ],
    },
    visita: {
      titulo: "Ven a conocer la piscina",
      enlace: "Visítanos",
      direccion: "Av. Las Palmeras 240",
      referencia: "Frente al parque. Hay estacionamiento para bicicletas.",
      mapa: "https://www.google.com/maps",
      telefono: "555 0140",
      whatsapp: "+51 900 000 000",
      correo: "hola@delfin.example",
      atencion: [...dias([0, 1, 2, 3, 4], "08:00", "20:00"), ...dias([5], "08:00", "13:00")],
    },
  },
  restaurante: {
    reservar: "Reservar mesa",
    portada: { titulo: "Ven con hambre y sin reloj", texto: "Pizza al horno de leña, pescado del día y una mesa larga para que entren todos." },
    servicios: {
      titulo: "La carta",
      enlace: "Carta",
      items: [
        plato("Entradas", "Sopa de tomate", 16, "Tomates asados, albahaca y pan tostado.", "Vegetariano"),
        plato("Entradas", "Pan al ajo", 12, "Recién salido del horno, con mantequilla de la casa."),
        plato("Platos", "Pizza margarita", 32, "Masa de 48 horas, mozzarella fresca y albahaca.", "Vegetariano"),
        plato("Platos", "Pasta al pesto", 28, "Pesto molido a mano y queso curado."),
        plato("Platos", "Pescado del día", 42, "A la plancha, con ensalada y papas doradas."),
        plato("Platos", "Hamburguesa de la casa", 29.5, "Carne molida cada mañana, queso y cebolla caramelizada."),
        plato("Postres", "Torta de chocolate", 14.5, "Húmeda, con sal de mar."),
        plato("Postres", "Helado, 2 bolas", 11),
        plato("Bebidas", "Cerveza artesanal", 14),
        plato("Bebidas", "Copa de vino", 18),
        plato("Bebidas", "Café", 7),
      ],
    },
    precios: {
      titulo: "Menús para compartir",
      enlace: "Menús",
      texto: "Para grupos y celebraciones. Se piden con un día de anticipación.",
      planes: [
        plan("almuerzo", "Almuerzo del día", 28, "por persona", ["Entrada, plato y refresco", "De martes a viernes"], "Salón, 2 personas"),
        plan("mesa", "Mesa larga", 65, "por persona", ["Tres entradas al centro, plato y postre", "Desde 8 personas"], "Terraza, 8 personas", { destacado: "Para grupos" }),
        plan("fiesta", "Salón privado", 90, "por persona", ["Menú de cuatro tiempos y una bebida", "Hasta 12 personas, con música propia"], "Privado, 12 personas"),
      ],
    },
    visita: {
      titulo: "Te guardamos un sitio",
      enlace: "Visítanos",
      texto: "Si son más de ocho, escríbenos y juntamos las mesas.",
      direccion: "Calle Los Olivos 118",
      referencia: "A una cuadra de la plaza, puerta roja.",
      mapa: "https://www.google.com/maps",
      telefono: "555 0118",
      whatsapp: "+51 900 000 000",
      atencion: [...dias([1, 2, 3], "12:00", "16:00"), ...dias([4, 5], "12:00", "16:00"), ...dias([4, 5], "19:00", "00:00"), ...dias([6], "12:00", "17:00")],
    },
  },
  botica: {
    reservar: "Pedir una cita",
    portada: { titulo: "Tu receta lista, sin hacer cola", texto: "Mándanos la receta, la preparamos y te avisamos. También la llevamos a tu casa." },
    servicios: {
      titulo: "Qué hacemos aquí",
      enlace: "Servicios",
      items: [
        { id: "receta", nombre: "Receta por preparar", descripcion: "La dejas o la envías, y te avisamos cuando esté lista para recoger.", icono: icono("receta") },
        { id: "entrega", nombre: "Entrega a domicilio", descripcion: "De lunes a sábado por la tarde, a menos de 5 km de la botica.", icono: icono("moto") },
        { id: "presion", nombre: "Toma de presión", descripcion: "Cinco minutos, con el resultado anotado en tu tarjeta de control.", precio: dinero(5), icono: icono("corazon") },
        { id: "inyectable", nombre: "Inyectables", descripcion: "Aplicados por el químico de turno. Trae tu receta médica.", precio: dinero(12), icono: icono("jeringa") },
      ],
    },
    precios: {
      titulo: "Controles y servicios",
      enlace: "Precios",
      planes: [
        plan("presion", "Toma de presión", 5, "por vez", ["Resultado al momento", "Sin cita si no hay cola"], "Toma de presión"),
        plan("control", "Control mensual", 15, "al mes", ["4 tomas de presión", "Aviso cuando toca comprar tu medicina"], "Toma de presión", { destacado: "Para tratamientos largos" }),
        plan("inyectable", "Inyectable", 12, "por aplicación", ["Incluye jeringa y algodón", "Con receta médica"], "Inyectable"),
      ],
    },
    visita: {
      titulo: "Estamos en tu barrio",
      enlace: "Visítanos",
      direccion: "Jr. Los Cedros 305",
      referencia: "En la esquina del mercado.",
      mapa: "https://www.google.com/maps",
      telefono: "555 0135",
      whatsapp: "+51 900 000 000",
      correo: "pedidos@lasalud.example",
      atencion: [...dias([0, 1, 2, 3, 4], "08:00", "20:00"), ...dias([5], "08:00", "19:00")],
    },
  },
};
