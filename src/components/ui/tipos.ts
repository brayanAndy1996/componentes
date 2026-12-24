/*
 * CONTRATOS: qué recibe cada componente, sin importar su diseño.
 * Gracias a esto se puede cambiar un diseño por otro sin tocar las pantallas.
 *
 * Regla de nombres: lo que ya existe en HTML se llama como en HTML
 * (value, onChange, disabled, name...). Lo propio va en español.
 */
import type { ComponentProps, ReactNode } from "react";

export type BotonProps = ComponentProps<"button"> & {
  /**
   * - primario: la acción principal de la pantalla (una sola)
   * - secundario: gris, con el texto en el color de la marca
   * - terciario: gris neutro, para acciones de apoyo
   * - contorno: solo borde · fantasma: solo texto · suave: tono claro de la marca
   * - peligro: borrar o anular · peligro-suave: lo mismo, sin llamar tanto la atención
   */
  variante?: "primario" | "secundario" | "terciario" | "contorno" | "fantasma" | "suave" | "peligro" | "peligro-suave";
  tamano?: "sm" | "md" | "lg";
  icono?: ReactNode;
  cargando?: boolean;
  /** Ocupa todo el ancho disponible. */
  completo?: boolean;
  /** Con dirección es un enlace que se ve como botón: "/reservas", "tel:...", "https://..." */
  href?: string;
};

type Campo = {
  etiqueta: string;
  /** Oculta la etiqueta a la vista, pero la mantiene para lectores de pantalla. */
  etiquetaOculta?: boolean;
  ayuda?: ReactNode;
  error?: ReactNode;
  name?: string;
  disabled?: boolean;
  className?: string;
};

export type CampoFechaProps = Campo & {
  /** Fecha como "aaaa-mm-dd", o null si está vacía. */
  value: string | null;
  onChange: (fecha: string | null) => void;
  min?: string;
  max?: string;
};

export type CampoTextoProps = Omit<ComponentProps<"input">, "size"> & Campo & { icono?: ReactNode };

export type AreaTextoProps = ComponentProps<"textarea"> & Campo;

/** Un rango de fechas "aaaa-mm-dd". Los dos días están incluidos. */
export type Rango = { desde: string; hasta: string };

export type CampoRangoProps = Campo & {
  /** El rango, o null si falta alguna de las dos fechas. */
  value: Rango | null;
  onChange: (rango: Rango | null) => void;
  min?: string;
  max?: string;
  /** Rangos a un toque, en el diseño Con atajos. Si no se pasan: hoy, últimos 7 días, este mes y el mes pasado. */
  atajos?: (Rango & { texto: string })[];
  // En un formulario, `name="viaje"` envía viaje-desde y viaje-hasta.
};

export type CalendarioProps = {
  /** Describe el calendario para lectores de pantalla. */
  etiqueta?: string;
  /** Fecha como "aaaa-mm-dd", o null si no hay ninguna. Sin este valor, lleva la cuenta solo. */
  value?: string | null;
  defaultValue?: string;
  onChange?: (fecha: string | null) => void;
  min?: string;
  max?: string;
  /** Días que se ven tachados y no se pueden elegir: feriados, días sin atención. */
  noDisponible?: (fecha: string) => boolean;
  /** Fechas a un toque. Se ven en el diseño Completo. */
  atajos?: { texto: string; fecha: string }[];
  disabled?: boolean;
  className?: string;
};

export type CampoBusquedaProps = Omit<ComponentProps<"input">, "size" | "type" | "value" | "defaultValue" | "onChange"> & Campo & {
  /** El texto. Para que el campo lleve la cuenta solo, usa `defaultValue`. */
  value?: string;
  defaultValue?: string;
  /** Con cada letra: para filtrar una lista que ya está en la pantalla. */
  onChange?: (texto: string) => void;
  /** Al presionar Enter o el botón: para buscar en el servidor. */
  alBuscar?: (texto: string) => void;
  /** Cambia la lupa por un indicador mientras llegan los resultados. */
  cargando?: boolean;
};

export type CasillaProps = Omit<ComponentProps<"input">, "type" | "size"> & {
  /** El texto de la casilla. Es obligatorio: aunque se oculte, lo leen los lectores de pantalla. */
  children: ReactNode;
  /** Oculta el texto a la vista, por ejemplo en las filas de una tabla. */
  etiquetaOculta?: boolean;
  /** Solo algunas de las que agrupa están marcadas ("Seleccionar todas"). */
  parcial?: boolean;
  ayuda?: ReactNode;
  error?: ReactNode;
};

export type OpcionCasilla = {
  valor: string;
  texto: string;
  ayuda?: ReactNode;
  /** Se ve en el diseño Tarjetas. */
  icono?: ReactNode;
  disabled?: boolean;
};

export type GrupoCasillasProps = Campo & {
  opciones: OpcionCasilla[];
  /** Los valores marcados. Para que el grupo lleve la cuenta solo, usa `defaultValue`. */
  value?: string[];
  defaultValue?: string[];
  onChange?: (valores: string[]) => void;
  /** Agrega una casilla que marca o quita todas. Es su texto: "Seleccionar todas". */
  todas?: string;
  /** Hay que marcar al menos una. */
  required?: boolean;
  color?: "primario" | "exito" | "aviso" | "info";
};

export type GrupoOpcionesProps = Campo & {
  /** El precio va ya con formato: "S/ 15". El ícono se ve en Tarjetas y Fichas. */
  opciones: (OpcionCasilla & { precio?: string })[];
  /** El valor elegido, o "" si no hay ninguno. Para que el grupo lo recuerde solo, usa `defaultValue`. */
  value?: string;
  defaultValue?: string;
  onChange?: (valor: string) => void;
  /** Una al lado de la otra; las que no entran bajan al siguiente renglón. */
  horizontal?: boolean;
  /** Hay que elegir una. */
  required?: boolean;
  color?: GrupoCasillasProps["color"];
};

export type DisclosureProps = {
  /** Lo que se lee en el botón que abre y cierra. */
  titulo: string;
  icono?: ReactNode;
  /** El contenido del panel. Cerrado sigue en la página, así que un formulario no pierde lo escrito. */
  children: ReactNode;
  /** Si está abierto. Para que se maneje solo, usa `defaultOpen`. */
  open?: boolean;
  defaultOpen?: boolean;
  onOpenChange?: (abierto: boolean) => void;
  disabled?: boolean;
  /** Nivel del encabezado: 3 si va dentro de una sección con h2. */
  nivel?: 2 | 3 | 4 | 5 | 6;
  className?: string;
};

export type Opcion = { valor: string; texto: string };
export type SeleccionProps = Campo & {
  opciones: Opcion[];
  /** Lo que se lee cuando value es "". */
  placeholder?: string;
  value: string;
  onChange: (valor: string) => void;
};

export type Columna<T> = {
  id: string;
  titulo: string;
  /** Dato simple: se usa para ordenar y, si no hay `celda`, para mostrar. */
  valor: (fila: T) => string | number;
  celda?: (fila: T) => ReactNode;
  ordenable?: boolean;
  /** La columna que identifica a la fila (un nombre). Marca solo una. */
  principal?: boolean;
  numerica?: boolean;
};

export type DialogoProps = {
  open: boolean;
  /** Se llama al cerrar con la X, con Escape o tocando fuera. */
  onClose: () => void;
  titulo: string;
  descripcion?: ReactNode;
  children?: ReactNode;
  /** Botones del pie. */
  acciones?: ReactNode;
  tamano?: "sm" | "md" | "lg";
  /** Pide una decisión (¿eliminar?): no se cierra tocando fuera. */
  alerta?: boolean;
};

export type SeccionFormulario = {
  id: string;
  titulo: string;
  descripcion?: string;
  /** Los campos. Se acomodan en dos columnas; con className="col-span-full" uno ocupa las dos. */
  campos: ReactNode;
  /** Revisa los campos, muestra sus errores y dice si está todo bien. */
  validar?: () => boolean;
};

export type FormularioProps = {
  /** Describe el formulario para lectores de pantalla. */
  etiqueta: string;
  secciones: SeccionFormulario[];
  /** Se llama solo si todas las secciones están bien. */
  onSubmit: () => void | Promise<void>;
  /** Texto del botón final: "Guardar", "Reservar"... */
  enviar: string;
  onCancel?: () => void;
  /** Problema al guardar, como "Sin conexión". */
  error?: ReactNode;
};

export type ItemMenu = {
  id: string;
  texto: string;
  href: string;
  icono: ReactNode;
  /** Cuántas cosas hay por revisar ahí. */
  avisos?: number;
  /** Páginas de adentro: la sección se abre y se cierra con un clic. `extra` va a la derecha. */
  hijos?: { id: string; texto: string; href: string; extra?: ReactNode }[];
  /** Va separada de las demás, al final: ajustes, ayuda. */
  aparte?: boolean;
};

export type MenuProps = {
  marca: string;
  items: ItemMenu[];
  /** El id de la sección en la que está la persona. */
  activo: string;
  usuario: string;
  alSalir?: () => void;
  /* Lo que sigue es opcional. Lo muestran todos los diseños menos Lateral, Superior e Inferior. */
  /** Una línea debajo de la marca: "Escuela de natación". */
  lema?: string;
  /** Un ícono o tu logo. Sin él se muestran las iniciales. */
  logo?: ReactNode;
  /** El cargo de quien entró: "Administración". */
  cargo?: string;
  /** Un buscador para todo el sistema. */
  busqueda?: { placeholder: string; alBuscar: (texto: string) => void };
  notificaciones?: { id: string; texto: string; href: string; icono?: ReactNode }[];
  /** Una tarjeta al pie del menú, para algo que quieras que se note. */
  destacado?: { titulo: string; texto: string; imagen?: ReactNode; accion: { texto: string; href?: string; onClick?: () => void } };
  /** La página. El menú la coloca a su lado, arriba o abajo. */
  children: ReactNode;
};

export type Turno = {
  id: string;
  titulo: string;
  detalle?: string;
  /** "aaaa-mm-dd" */
  fecha: string;
  /** "hh:mm" */
  inicio: string;
  fin: string;
  color?: "primario" | "exito" | "aviso" | "info" | "neutro";
  cupos?: { usados: number; total: number };
};

export type HorarioProps = {
  /** Describe el horario para lectores de pantalla. */
  etiqueta: string;
  /** El día que se está viendo ("aaaa-mm-dd"). Define la semana. */
  fecha: string;
  onFecha: (fecha: string) => void;
  turnos: Turno[];
  /** El id del turno marcado. */
  elegido?: string | null;
  alElegir: (turno: Turno) => void;
};

export type TablaProps<T> = {
  /** Describe la tabla para lectores de pantalla. */
  etiqueta: string;
  columnas: Columna<T>[];
  filas: T[];
  idDe: (fila: T) => string;
  /** Botones al final de cada fila. */
  acciones?: (fila: T) => ReactNode;
  /** Qué mostrar cuando no hay filas. */
  vacio?: ReactNode;
  /** Filas por página. Sin este valor se muestran todas. */
  porPagina?: number;
  /** Ids de las filas marcadas. */
  seleccion?: string[];
  /** Con esta función, cada fila lleva una casilla y hay una para marcar todas. */
  onSeleccion?: (ids: string[]) => void;
};

export type DatoResumen = {
  id: string;
  titulo: string;
  /** Ya con formato: "S/ 4,250", "128". */
  valor: string;
  /** Variación en %, contra el periodo anterior: 12 o -4. */
  cambio?: number;
  /** Para gastos, anulaciones o quejas: subir se marca como malo. */
  subirEsMalo?: boolean;
  icono?: ReactNode;
  /** Valores recientes, del más viejo al más nuevo, para la línea pequeña. */
  tendencia?: number[];
};

export type ResumenProps = {
  /** Describe el grupo para lectores de pantalla. */
  etiqueta: string;
  /** Con qué se compara: "la semana anterior". */
  contra?: string;
  /** Entre 2 y 5. El primero es el más importante. */
  datos: DatoResumen[];
};

export type PuntoGrafico = {
  id: string;
  /** Corto, para el eje: "lun". */
  texto: string;
  /** Completo, para el detalle: "lunes, 21 de diciembre". */
  nombre?: string;
  valor: number;
  /** El mismo punto en el periodo anterior. */
  anterior?: number;
};

export type GraficoProps = {
  titulo: string;
  puntos: PuntoGrafico[];
  /** Cómo se escribe un valor: (n) => `S/ ${n}`. */
  formato: (n: number) => string;
  /** Nombre de los datos: "Esta semana". */
  serie: string;
  /** Nombre del periodo anterior. Sin este valor no se compara. */
  serieAnterior?: string;
  /** Qué es cada punto, para la tabla: "Día", "Semana", "Mes". Si falta, "Día". */
  unidad?: string;
};

export type Producto = {
  id: string;
  nombre: string;
  precio: number;
  categoria: string;
  /** Código de barras o interno. */
  codigo?: string;
  /** Cuántos quedan. Sin este valor no hay límite. */
  stock?: number;
  icono?: ReactNode;
};

export type MedioPago = {
  id: string;
  nombre: string;
  icono?: ReactNode;
  /** Efectivo: pide cuánto se recibió y calcula el vuelto. */
  conVuelto?: boolean;
};

export type Venta = {
  lineas: { producto: Producto; cantidad: number }[];
  total: number;
  /** El id del medio de pago. */
  medio: string;
  /** Solo en efectivo. */
  recibido?: number;
};

export type CajaProps = {
  /** Describe la caja para lectores de pantalla. */
  etiqueta: string;
  productos: Producto[];
  medios: MedioPago[];
  /** Guarda la venta. Si falla, lanza un error: la cuenta no se pierde. */
  onCobrar: (venta: Venta) => void | Promise<void>;
};

/* ---------- Página pública ---------- */

/** Un botón de la página: lleva a una dirección o hace algo. */
export type Accion = { texto: string; icono?: ReactNode; href?: string; onClick?: () => void };

type SeccionPublica = {
  /** Para enlazarla desde el menú: id="precios" → "#precios". */
  id?: string;
  titulo: string;
  texto?: string;
};

export type PortadaProps = SeccionPublica & {
  texto: string;
  /** Foto (con next/image o <img>) o dibujo. Llena todo su espacio. */
  imagen: ReactNode;
  principal: Accion;
  secundaria?: Accion;
  /** Algo útil al instante: "Abierto hasta las 23:00". */
  aviso?: ReactNode;
};

export type Servicio = {
  id: string;
  nombre: string;
  descripcion?: string;
  /** Ya con formato: "S/ 32.00", "Desde S/ 120". */
  precio?: string;
  icono?: ReactNode;
  /** "Entradas", "Bebidas"... En la carta, separa la lista. */
  grupo?: string;
  /** "Nuevo", "Agotado", "Vegetariano" */
  etiqueta?: string;
};
export type ServiciosProps = SeccionPublica & { items: Servicio[]; accion?: Accion };

export type Plan = {
  id: string;
  nombre: string;
  precio: string;
  /** "al mes", "por clase" */
  cada?: string;
  descripcion?: string;
  incluye: string[];
  /** Resalta el plan, con este texto: "El más elegido". Marca solo uno. */
  destacado?: string;
  accion: Accion;
};
export type PreciosProps = SeccionPublica & { planes: Plan[] };

/** Un tramo de atención. Si cierra después de medianoche, `cierra` es menor que `abre`. */
export type Atencion = {
  /** 0 es lunes y 6, domingo. */
  dia: number;
  /** "hh:mm" */
  abre: string;
  cierra: string;
};

export type VisitaProps = SeccionPublica & {
  direccion: string;
  /** Cómo reconocer el lugar: "Frente al parque, puerta azul". */
  referencia?: string;
  /** Dirección de Google Maps u otro mapa. */
  mapa?: string;
  telefono: string;
  /** Con código de país: "+51 999 555 010". */
  whatsapp?: string;
  correo?: string;
  atencion: Atencion[];
};

/* ---------- Pestañas y perfil ---------- */

export type Pestana = {
  id: string;
  texto: string;
  icono?: ReactNode;
  /** Cuántas cosas hay dentro. */
  cuantos?: number;
  /** Encabezan el contenido. */
  titulo?: string;
  descripcion?: ReactNode;
  contenido?: ReactNode;
  disabled?: boolean;
};
export type PestanasProps = {
  /** Describe el grupo para lectores de pantalla. */
  etiqueta: string;
  pestanas: Pestana[];
  /** Para manejarla desde fuera, junto con onChange. Sin este valor, empieza en la primera. */
  activa?: string;
  onChange?: (id: string) => void;
  /** Una debajo de otra, con el contenido al lado. Si no hay ancho, como en celular, van arriba. */
  vertical?: boolean;
  /** Se reparten todo el ancho por igual. */
  completo?: boolean;
  className?: string;
};

export type DatoPerfil = { id: string; titulo: string; valor: ReactNode; href?: string; icono?: ReactNode };
export type PerfilProps = {
  nombre: string;
  /** Una línea debajo del nombre: "Mensualidad niños". */
  detalle?: string;
  /** Una imagen. Sin ella se muestran las iniciales. */
  foto?: ReactNode;
  estado?: ReactNode;
  /** Los números que importan, ya con formato. `alerta` los pone en rojo. */
  cifras?: { id: string; titulo: string; valor: string; alerta?: boolean }[];
  datos: DatoPerfil[];
  /** Botones. */
  acciones?: ReactNode;
  /** Lo demás: pestañas, tablas, historial... */
  children: ReactNode;
};
