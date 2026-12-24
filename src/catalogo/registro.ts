/*
 * REGISTRO: todo lo que aparece en el catálogo.
 * Para agregar un diseño nuevo:
 *   1. crea src/disenos/<tipo>/<id>.tsx con el mismo nombre exportado
 *   2. agrega su id en DISENOS (src/temas/estilo.ts)
 *   3. agrégalo aquí, con una frase que diga cuándo conviene
 */
import * as botonBloque from "@/disenos/boton/bloque";
import * as botonPildora from "@/disenos/boton/pildora";
import * as botonRelieve from "@/disenos/boton/relieve";
import * as botonSolido from "@/disenos/boton/solido";
import * as calendarioCompleto from "@/disenos/calendario/completo";
import * as calendarioSencillo from "@/disenos/calendario/sencillo";
import * as busquedaClasica from "@/disenos/campo-busqueda/clasica";
import * as busquedaConBoton from "@/disenos/campo-busqueda/con-boton";
import * as busquedaPildora from "@/disenos/campo-busqueda/pildora";
import * as fechaAtajos from "@/disenos/campo-fecha/atajos";
import * as fechaClasico from "@/disenos/campo-fecha/clasico";
import * as fechaTira from "@/disenos/campo-fecha/tira";
import * as rangoAtajos from "@/disenos/campo-rango/atajos";
import * as rangoClasico from "@/disenos/campo-rango/clasico";
import * as casillaAmplia from "@/disenos/casilla/amplia";
import * as casillaCompacta from "@/disenos/casilla/compacta";
import * as casillaFicha from "@/disenos/casilla/ficha";
import * as casillaTarjeta from "@/disenos/casilla/tarjeta";
import * as grupoLista from "@/disenos/grupo-casillas/lista";
import * as grupoTarjetas from "@/disenos/grupo-casillas/tarjetas";
import * as opcionesFichas from "@/disenos/grupo-opciones/fichas";
import * as opcionesLista from "@/disenos/grupo-opciones/lista";
import * as opcionesPanel from "@/disenos/grupo-opciones/panel";
import * as opcionesTarjetas from "@/disenos/grupo-opciones/tarjetas";
import * as disclosureBarra from "@/disenos/disclosure/barra";
import * as disclosurePildora from "@/disenos/disclosure/pildora";
import * as dialogoCentrado from "@/disenos/dialogo/centrado";
import * as dialogoInferior from "@/disenos/dialogo/inferior";
import * as dialogoLateral from "@/disenos/dialogo/lateral";
import * as formularioPasos from "@/disenos/formulario/pasos";
import * as formularioSecciones from "@/disenos/formulario/secciones";
import * as formularioSencillo from "@/disenos/formulario/sencillo";
import * as cajaBolsillo from "@/disenos/caja/bolsillo";
import * as cajaMosaico from "@/disenos/caja/mosaico";
import * as cajaMostrador from "@/disenos/caja/mostrador";
import * as graficoBarras from "@/disenos/grafico/barras";
import * as graficoLinea from "@/disenos/grafico/linea";
import * as perfilCabecera from "@/disenos/perfil/cabecera";
import * as perfilLateral from "@/disenos/perfil/lateral";
import * as pestanasCarpeta from "@/disenos/pestanas/carpeta";
import * as pestanasLinea from "@/disenos/pestanas/linea";
import * as pestanasPastillas from "@/disenos/pestanas/pastillas";
import * as pestanasRelleno from "@/disenos/pestanas/relleno";
import * as portadaCartel from "@/disenos/portada/cartel";
import * as portadaDividida from "@/disenos/portada/dividida";
import * as portadaInmersiva from "@/disenos/portada/inmersiva";
import * as preciosFilas from "@/disenos/precios/filas";
import * as preciosPlanes from "@/disenos/precios/planes";
import * as serviciosCarta from "@/disenos/servicios/carta";
import * as serviciosTarjetas from "@/disenos/servicios/tarjetas";
import * as serviciosVitrina from "@/disenos/servicios/vitrina";
import * as visitaFicha from "@/disenos/visita/ficha";
import * as visitaFranja from "@/disenos/visita/franja";
import * as resumenDestacado from "@/disenos/resumen/destacado";
import * as resumenFranja from "@/disenos/resumen/franja";
import * as resumenTarjetas from "@/disenos/resumen/tarjetas";
import * as horarioAgenda from "@/disenos/horario/agenda";
import * as horarioCalendario from "@/disenos/horario/calendario";
import * as horarioTablero from "@/disenos/horario/tablero";
import * as menuCompleto from "@/disenos/menu/completo";
import * as menuCurva from "@/disenos/menu/curva";
import * as menuDegradado from "@/disenos/menu/degradado";
import * as menuInferior from "@/disenos/menu/inferior";
import * as menuLateral from "@/disenos/menu/lateral";
import * as menuMuesca from "@/disenos/menu/muesca";
import * as menuPersonal from "@/disenos/menu/personal";
import * as menuRelieve from "@/disenos/menu/relieve";
import * as menuSobrio from "@/disenos/menu/sobrio";
import * as menuSolapa from "@/disenos/menu/solapa";
import * as menuSuperior from "@/disenos/menu/superior";
import * as tablaLibreta from "@/disenos/tabla/libreta";
import * as tablaLimpia from "@/disenos/tabla/limpia";
import * as tablaTarjetas from "@/disenos/tabla/tarjetas";
import type { Elecciones, TipoId } from "@/temas/estilo";

export const COMPONENTES = {
  boton: { solido: botonSolido.Boton, pildora: botonPildora.Boton, relieve: botonRelieve.Boton, bloque: botonBloque.Boton },
  "campo-fecha": { clasico: fechaClasico.CampoFecha, atajos: fechaAtajos.CampoFecha, tira: fechaTira.CampoFecha },
  "campo-rango": { clasico: rangoClasico.CampoRango, atajos: rangoAtajos.CampoRango },
  calendario: { sencillo: calendarioSencillo.Calendario, completo: calendarioCompleto.Calendario },
  "campo-busqueda": { clasica: busquedaClasica.CampoBusqueda, pildora: busquedaPildora.CampoBusqueda, "con-boton": busquedaConBoton.CampoBusqueda },
  casilla: { amplia: casillaAmplia.Casilla, compacta: casillaCompacta.Casilla, tarjeta: casillaTarjeta.Casilla, ficha: casillaFicha.Casilla },
  "grupo-casillas": { lista: grupoLista.GrupoCasillas, tarjetas: grupoTarjetas.GrupoCasillas },
  disclosure: { pildora: disclosurePildora.Disclosure, barra: disclosureBarra.Disclosure },
  "grupo-opciones": { lista: opcionesLista.GrupoOpciones, panel: opcionesPanel.GrupoOpciones, tarjetas: opcionesTarjetas.GrupoOpciones, fichas: opcionesFichas.GrupoOpciones },
  tabla: { limpia: tablaLimpia.Tabla, tarjetas: tablaTarjetas.Tabla, libreta: tablaLibreta.Tabla },
  horario: { calendario: horarioCalendario.Horario, tablero: horarioTablero.Horario, agenda: horarioAgenda.Horario },
  menu: { completo: menuCompleto.Menu, lateral: menuLateral.Menu, superior: menuSuperior.Menu, inferior: menuInferior.Menu, solapa: menuSolapa.Menu, sobrio: menuSobrio.Menu, muesca: menuMuesca.Menu, personal: menuPersonal.Menu, degradado: menuDegradado.Menu, curva: menuCurva.Menu, relieve: menuRelieve.Menu },
  dialogo: { centrado: dialogoCentrado.Dialogo, lateral: dialogoLateral.Dialogo, inferior: dialogoInferior.Dialogo },
  formulario: { sencillo: formularioSencillo.Formulario, secciones: formularioSecciones.Formulario, pasos: formularioPasos.Formulario },
  resumen: { tarjetas: resumenTarjetas.Resumen, franja: resumenFranja.Resumen, destacado: resumenDestacado.Resumen },
  grafico: { barras: graficoBarras.Grafico, linea: graficoLinea.Grafico },
  caja: { mosaico: cajaMosaico.Caja, mostrador: cajaMostrador.Caja, bolsillo: cajaBolsillo.Caja },
  pestanas: { linea: pestanasLinea.Pestanas, pastillas: pestanasPastillas.Pestanas, relleno: pestanasRelleno.Pestanas, carpeta: pestanasCarpeta.Pestanas },
  perfil: { lateral: perfilLateral.Perfil, cabecera: perfilCabecera.Perfil },
  portada: { dividida: portadaDividida.Portada, inmersiva: portadaInmersiva.Portada, cartel: portadaCartel.Portada },
  servicios: { tarjetas: serviciosTarjetas.Servicios, carta: serviciosCarta.Servicios, vitrina: serviciosVitrina.Servicios },
  precios: { planes: preciosPlanes.Precios, filas: preciosFilas.Precios },
  visita: { ficha: visitaFicha.Visita, franja: visitaFranja.Visita },
} satisfies { [T in TipoId]: Record<Elecciones[T], unknown> };

type Ficha = { nombre: string; conviene: string };
export const TIPOS: { [T in TipoId]: { nombre: string; grupo: string; resumen: string; disenos: Record<Elecciones[T], Ficha> } } = {
  boton: {
    nombre: "Botón",
    grupo: "Acciones",
    resumen: "Para guardar, enviar, confirmar o empezar algo.",
    disenos: {
      solido: { nombre: "Sólido", conviene: "Sistemas de uso diario. No distrae y funciona con cualquier marca." },
      pildora: { nombre: "Píldora", conviene: "Apps modernas y páginas de producto. Queda redondo aunque el resto tenga esquinas." },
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
  "campo-rango": {
    nombre: "Rango de fechas",
    grupo: "Campos",
    resumen: "Para elegir desde qué día hasta qué día.",
    disenos: {
      clasico: { nombre: "Clásico", conviene: "Viajes, vacaciones, matrículas: fechas exactas. Se pueden escribir o elegir." },
      atajos: { nombre: "Con atajos", conviene: "Reportes de ventas, caja y asistencia, donde casi siempre es esta semana o este mes." },
    },
  },
  calendario: {
    nombre: "Calendario",
    grupo: "Campos",
    resumen: "Para ver un mes y elegir un día. Es el mismo que se abre en el campo de fecha.",
    disenos: {
      sencillo: { nombre: "Sencillo", conviene: "Casi siempre: campos de fecha, reservas, filtros. Al tocar el mes se elige el año." },
      completo: { nombre: "Completo", conviene: "Agendar a futuro, con el calendario siempre a la vista. Trae saltos y fechas a un toque." },
    },
  },
  "campo-busqueda": {
    nombre: "Búsqueda",
    grupo: "Campos",
    resumen: "Para encontrar un cliente, un producto o una reserva. Escape borra lo escrito.",
    disenos: {
      clasica: { nombre: "Clásica", conviene: "Filtros y formularios. Mide y se ve igual que los demás campos." },
      pildora: { nombre: "Píldora", conviene: "Arriba de la página, cuando buscar es lo principal: catálogos, cartas, tiendas." },
      "con-boton": { nombre: "Con botón", conviene: "Búsquedas que se confirman: miles de productos, historial, consultas al servidor." },
    },
  },
  casilla: {
    nombre: "Casilla",
    grupo: "Campos",
    resumen: "Para aceptar algo o marcar varias opciones a la vez.",
    disenos: {
      amplia: { nombre: "Amplia", conviene: "Registros, pagos y accesos: pocas casillas, fáciles de leer y de tocar." },
      compacta: { nombre: "Compacta", conviene: "Tablas, filtros y formularios largos, donde hay muchas casillas juntas." },
      tarjeta: { nombre: "Tarjeta", conviene: "Elegir servicios o extras con su explicación. Se toca completa, ideal en celular o tablet." },
      ficha: { nombre: "Ficha", conviene: "Opciones cortas una al lado de otra: días de clase, alergias, extras de un plato." },
    },
  },
  "grupo-casillas": {
    nombre: "Grupo de casillas",
    grupo: "Campos",
    resumen: "Para elegir varias opciones de una misma pregunta.",
    disenos: {
      lista: { nombre: "Lista", conviene: "Formularios y permisos. Ocupa poco y usa la casilla que elegiste para el estilo." },
      tarjetas: { nombre: "Tarjetas", conviene: "Pocas opciones que necesitan ícono y explicación: avisos, servicios, planes." },
    },
  },
  "grupo-opciones": {
    nombre: "Grupo de opciones",
    grupo: "Campos",
    resumen: "Para elegir una sola opción, con todas a la vista.",
    disenos: {
      lista: { nombre: "Lista", conviene: "Dentro de formularios. Sin marco, se acomoda junto a los demás campos." },
      panel: { nombre: "Panel", conviene: "Una decisión que va sola en la página: el plan, la sede, la forma de entrega." },
      tarjetas: { nombre: "Tarjetas", conviene: "Pocas opciones que se reconocen por su ícono: turnos, entrega, medios de pago." },
      fichas: { nombre: "Fichas", conviene: "Comparar lado a lado: envíos con su precio, tarjetas guardadas, planes." },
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
  horario: {
    nombre: "Horario semanal",
    grupo: "Datos",
    resumen: "Para clases, turnos del personal, citas o reservas de la semana.",
    disenos: {
      calendario: { nombre: "Calendario", conviene: "Ver huecos libres y qué coincide a la misma hora. En celular, un día a la vez." },
      tablero: { nombre: "Tablero", conviene: "Ver cupos y encargados de un vistazo, sin importar cuánto dura cada turno." },
      agenda: { nombre: "Agenda", conviene: "Pocas citas por día, equipos que miran desde el celular, o para imprimir." },
    },
  },
  menu: {
    nombre: "Menú",
    grupo: "Navegación",
    resumen: "Para moverse entre las secciones. Rodea la página y se adapta al celular.",
    disenos: {
      completo: { nombre: "Completo", conviene: "El sistema principal de un negocio. Trae buscador, avisos y usuario arriba, y se oculta con un clic." },
      lateral: { nombre: "Lateral", conviene: "Sistemas internos en PC, con muchas secciones. Se oculta con un clic; en celular se guarda en un cajón." },
      superior: { nombre: "Superior", conviene: "Pocas secciones y pantallas que necesitan todo el ancho, como tablas y horarios." },
      inferior: { nombre: "Inferior", conviene: "Equipos que trabajan desde el celular. Hasta 5 secciones, al alcance del pulgar." },
      solapa: { nombre: "Solapa", conviene: "Paneles tranquilos, de tonos claros. La opción elegida se levanta desde el borde." },
      sobrio: { nombre: "Sobrio", conviene: "Oficinas y sistemas serios. Menú y barra enmarcan la página, con un botón fijo al pie." },
      muesca: { nombre: "Muesca", conviene: "Marcas con un color fuerte. Ocupa poco: empieza solo con íconos." },
      personal: { nombre: "Personal", conviene: "Portales donde cada quien entra a lo suyo: alumnos, socios, pacientes." },
      degradado: { nombre: "Degradado", conviene: "Marcas frescas y cercanas. El color baja desde arriba y se aclara." },
      curva: { nombre: "Curva", conviene: "Pocas secciones y mucho espacio para la página. Empieza solo con íconos." },
      relieve: { nombre: "Relieve", conviene: "Paneles de consulta, suaves a la vista. Cada sección muestra sus páginas abiertas." },
    },
  },
  dialogo: {
    nombre: "Diálogo",
    grupo: "Ventanas",
    resumen: "Para confirmar algo, o para crear y editar sin salir de la pantalla.",
    disenos: {
      centrado: { nombre: "Centrado", conviene: "Confirmaciones y formularios cortos. Es el que todos reconocen." },
      lateral: { nombre: "Lateral", conviene: "Editar mientras se ve la lista detrás. En celular ocupa todo; las confirmaciones salen centradas." },
      inferior: { nombre: "Inferior", conviene: "Uso desde el celular: los botones quedan al alcance del pulgar." },
    },
  },
  formulario: {
    nombre: "Formulario",
    grupo: "Campos",
    resumen: "Para registrar clientes, reservas o productos. Revisa los datos y lleva al primer error.",
    disenos: {
      sencillo: { nombre: "Sencillo", conviene: "Pocos campos, o formularios dentro de un diálogo." },
      secciones: { nombre: "Secciones", conviene: "Páginas con muchos datos, como la ficha de un cliente o un producto." },
      pasos: { nombre: "Por pasos", conviene: "Inscripciones y reservas que llena el cliente. Una cosa a la vez, sin abrumar." },
    },
  },
  resumen: {
    nombre: "Resumen",
    grupo: "Ventas",
    resumen: "Los números importantes de un vistazo, y si suben o bajan.",
    disenos: {
      tarjetas: { nombre: "Tarjetas", conviene: "Paneles de inicio. Cada dato lleva su ícono y su tendencia." },
      franja: { nombre: "Franja", conviene: "Encima de una tabla o un gráfico: dice lo mismo en poco espacio." },
      destacado: { nombre: "Destacado", conviene: "Cuando un número manda, como la venta del día. Se lee desde lejos." },
    },
  },
  grafico: {
    nombre: "Gráfico",
    grupo: "Ventas",
    resumen: "Para ver cómo cambia algo con el tiempo y compararlo con el periodo anterior.",
    disenos: {
      barras: { nombre: "Barras", conviene: "Comparar un día con otro. Mejor con pocos: una semana o doce meses." },
      linea: { nombre: "Línea", conviene: "Ver si algo sube o baja. También funciona con un mes completo." },
    },
  },
  caja: {
    nombre: "Caja",
    grupo: "Ventas",
    resumen: "Para armar la cuenta, cobrar y dar el vuelto. Cuida que no se venda más de lo que hay.",
    disenos: {
      mosaico: { nombre: "Mosaico", conviene: "Restaurantes y cafés: pocos productos, botones grandes para pantalla táctil." },
      mostrador: { nombre: "Mostrador", conviene: "Boticas y tiendas con muchos productos: se busca o se escanea el código." },
      bolsillo: { nombre: "Bolsillo", conviene: "Tomar pedidos caminando, con el celular en una mano." },
    },
  },
  disclosure: {
    nombre: "Disclosure",
    grupo: "Navegación",
    resumen: "Una sección plegable: un encabezado con título y botón, y un panel que envuelve el contenido.",
    disenos: {
      pildora: { nombre: "Píldora", conviene: "Mostrar algo puntual y centrado: un código QR, una promoción, cómo llegar." },
      barra: { nombre: "Barra", conviene: "Detalles que no todos necesitan leer: envíos, cambios, preguntas frecuentes." },
    },
  },
  pestanas: {
    nombre: "Pestañas",
    grupo: "Navegación",
    resumen: "Tabs: reparten la información de una misma cosa sin cambiar de página. Van en fila o en columna.",
    disenos: {
      linea: { nombre: "Línea", conviene: "Casi siempre. Es discreta y deja que mande el contenido." },
      pastillas: { nombre: "Pastillas", conviene: "De 2 a 4 opciones cortas, como Día, Semana y Mes." },
      relleno: { nombre: "Relleno", conviene: "Elegir entre dos o tres modos que cambian lo de abajo: Mensual o Anual." },
      carpeta: { nombre: "Carpeta", conviene: "Cuando cada pestaña es un bloque aparte, con su propio formulario o tabla." },
    },
  },
  perfil: {
    nombre: "Perfil",
    grupo: "Datos",
    resumen: "La ficha de un cliente, un alumno o un proveedor: quién es, cómo va y qué puedes hacer.",
    disenos: {
      lateral: { nombre: "Lateral", conviene: "Si se consulta el teléfono o el saldo mientras se revisa el historial." },
      cabecera: { nombre: "Cabecera", conviene: "Si lo de abajo necesita todo el ancho, como tablas con muchas columnas." },
    },
  },
  portada: {
    nombre: "Portada",
    grupo: "Página pública",
    resumen: "Lo primero que ve un cliente: qué ofreces, si está abierto y cómo reservar.",
    disenos: {
      dividida: { nombre: "Dividida", conviene: "Casi cualquier negocio. Funciona con foto o con dibujo." },
      inmersiva: { nombre: "Inmersiva", conviene: "Si tienes una foto muy buena del local o de tus platos." },
      cartel: { nombre: "Cartel", conviene: "Marcas con carácter y una frase corta. No depende de la foto." },
    },
  },
  servicios: {
    nombre: "Servicios",
    grupo: "Página pública",
    resumen: "Lo que ofreces, con su precio si quieres mostrarlo.",
    disenos: {
      tarjetas: { nombre: "Tarjetas", conviene: "De 3 a 8 servicios que necesitan una explicación corta." },
      carta: { nombre: "Carta", conviene: "Restaurantes, o cualquier lista larga con precios por grupos." },
      vitrina: { nombre: "Vitrina", conviene: "Destacar pocos servicios con mucho color. Se desliza de lado." },
    },
  },
  precios: {
    nombre: "Precios",
    grupo: "Página pública",
    resumen: "Para comparar planes y elegir uno en el momento.",
    disenos: {
      planes: { nombre: "Planes", conviene: "De 2 a 4 planes, con uno recomendado." },
      filas: { nombre: "Filas", conviene: "Muchos planes, o cuando se diferencian en poco." },
    },
  },
  visita: {
    nombre: "Visítanos",
    grupo: "Página pública",
    resumen: "Dirección, contacto y horarios. Dice si está abierto en este momento.",
    disenos: {
      ficha: { nombre: "Ficha", conviene: "Información clara y ordenada, junto a otras secciones con tarjetas." },
      franja: { nombre: "Franja", conviene: "Cerrar la página con fuerza, con el color de la marca." },
    },
  },
};

/* Piezas con un solo diseño por ahora. */
export const APOYO = [
  { id: "campo-texto", nombre: "Texto", grupo: "Campos" },
  { id: "area-texto", nombre: "Texto largo", grupo: "Campos" },
  { id: "seleccion", nombre: "Lista desplegable", grupo: "Campos" },
  { id: "filtros", nombre: "Filtros rápidos", grupo: "Campos" },
  { id: "estado", nombre: "Estado", grupo: "Datos" },
  { id: "historial", nombre: "Historial", grupo: "Datos" },
  { id: "ranking", nombre: "Lo más vendido", grupo: "Ventas" },
] as const;
export type ApoyoId = (typeof APOYO)[number]["id"];
