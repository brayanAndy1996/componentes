/*
 * LISTA DE ÍCONOS: cada nombre en español, con su ícono en los dos juegos.
 *
 *   linea   Iconoir: nombre del archivo en node_modules/iconoir/icons/regular
 *   sharp   Material Symbols Sharp: archivo en node_modules/@material-symbols/svg-400/sharp
 *   buscar  otras palabras con las que alguien lo buscaría (con o sin tildes)
 *
 * Si una librería no lo tiene, se dibuja en dibujos.ts y aquí se pone DIBUJO.
 * Después de cambiar algo:  npm run iconos
 */
export const DIBUJO = "(dibujo propio)";

/** El juego de un estilo nuevo. Cada estilo puede cambiarlo en el armador. */
export const PRINCIPAL: JuegoId = "linea";

export const JUEGOS = {
  linea: { nombre: "Línea", fuente: "Iconoir" },
  sharp: { nombre: "Sharp", fuente: "Material Symbols Sharp" },
} as const;
export type JuegoId = keyof typeof JUEGOS;

export type Ficha = { linea: string; sharp: string; buscar: string };

export const TEMAS = {
  general: {
    nombre: "General",
    iconos: {
      inicio: { linea: "home-simple-door", sharp: "home", buscar: "casa principal portada" },
      menu: { linea: "menu", sharp: "menu", buscar: "hamburguesa rayas navegación" },
      "menu-ocultar": { linea: "sidebar-collapse", sharp: "left_panel_close", buscar: "plegar encoger esconder barra lateral" },
      "menu-mostrar": { linea: "sidebar-expand", sharp: "left_panel_open", buscar: "desplegar abrir barra lateral" },
      puntos: { linea: DIBUJO, sharp: "more_horiz", buscar: "más opciones tres puntos" },
      lista: { linea: DIBUJO, sharp: "assignment", buscar: "reservas portapapeles pedidos registro" },
      tablero: { linea: DIBUJO, sharp: "dashboard", buscar: "resumen panel dashboard" },
      grafico: { linea: DIBUJO, sharp: "bar_chart", buscar: "reporte estadísticas ventas barras" },
      ajustes: { linea: "settings", sharp: "settings", buscar: "configuración engranaje opciones" },
      paleta: { linea: "palette", sharp: "palette", buscar: "colores diseño estilo pintura" },
      cursor: { linea: "cursor-pointer", sharp: "touch_app", buscar: "clic botón tocar mouse" },
      campo: { linea: "input-field", sharp: "input", buscar: "formulario escribir texto" },
      web: { linea: "app-window", sharp: "web", buscar: "página sitio internet navegador" },
      brujula: { linea: "compass", sharp: "explore", buscar: "navegación orientación explorar" },
      ventanas: { linea: "multi-window", sharp: "select_window", buscar: "diálogo modal emergente" },
      izquierda: { linea: "nav-arrow-left", sharp: "chevron_left", buscar: "flecha anterior atrás volver" },
      derecha: { linea: "nav-arrow-right", sharp: "chevron_right", buscar: "flecha siguiente adelante" },
      arriba: { linea: "nav-arrow-up", sharp: "keyboard_arrow_up", buscar: "flecha subir ascendente" },
      abajo: { linea: "nav-arrow-down", sharp: "keyboard_arrow_down", buscar: "flecha bajar desplegar descendente" },
      ordenar: { linea: DIBUJO, sharp: "unfold_more", buscar: "flechas orden" },
      ubicacion: { linea: DIBUJO, sharp: "location_on", buscar: "dirección lugar sede pin mapa" },
      mapa: { linea: "map", sharp: "map", buscar: "ruta plano" },
      telefono: { linea: "phone", sharp: "call", buscar: "llamar llamada contacto" },
      celular: { linea: DIBUJO, sharp: "mobile", buscar: "móvil teléfono" },
      whatsapp: { linea: "whatsapp", sharp: DIBUJO, buscar: "wasap chat mensaje contacto" },
      correo: { linea: "mail", sharp: "mail", buscar: "email carta sobre mensaje" },
      mensaje: { linea: "chat-bubble-empty", sharp: "chat_bubble", buscar: "chat comentario conversación" },
      camara: { linea: "camera", sharp: "photo_camera", buscar: "foto fotografía" },
      imagen: { linea: "media-image", sharp: "image", buscar: "foto galería" },
      archivo: { linea: "page", sharp: "description", buscar: "documento hoja papel" },
      carpeta: { linea: "folder", sharp: "folder", buscar: "archivos documentos" },
      tienda: { linea: "shop", sharp: "storefront", buscar: "local negocio comercio" },
      edificio: { linea: "building", sharp: "apartment", buscar: "empresa oficina sede" },
      candado: { linea: "lock", sharp: "lock", buscar: "contraseña clave seguridad bloqueado" },
      llave: { linea: "key", sharp: "key", buscar: "acceso clave permiso" },
      estrella: { linea: "star", sharp: "star", buscar: "favorito calificación destacado" },
      corazon: { linea: "heart", sharp: "favorite", buscar: "favorito me gusta salud" },
      sol: { linea: "sun-light", sharp: "light_mode", buscar: "claro día verano" },
      luna: { linea: "half-moon", sharp: "dark_mode", buscar: "oscuro noche" },
    },
  },
  acciones: {
    nombre: "Acciones",
    iconos: {
      buscar: { linea: "search", sharp: "search", buscar: "lupa encontrar" },
      mas: { linea: "plus", sharp: "add", buscar: "agregar crear nuevo añadir sumar" },
      menos: { linea: "minus", sharp: "remove", buscar: "quitar restar" },
      check: { linea: "check", sharp: "check", buscar: "listo hecho aceptar confirmar visto" },
      cerrar: { linea: "xmark", sharp: "close", buscar: "cancelar equis quitar" },
      editar: { linea: "edit-pencil", sharp: "edit", buscar: "lápiz modificar cambiar" },
      borrar: { linea: "trash", sharp: "delete", buscar: "eliminar basura tacho" },
      copiar: { linea: "copy", sharp: "content_copy", buscar: "duplicar" },
      ver: { linea: DIBUJO, sharp: "visibility", buscar: "ojo mostrar" },
      ocultar: { linea: DIBUJO, sharp: "visibility_off", buscar: "ojo esconder tachado" },
      guardar: { linea: "floppy-disk", sharp: "save", buscar: "grabar disquete" },
      descargar: { linea: "download", sharp: "download", buscar: "bajar exportar" },
      subir: { linea: "upload", sharp: "upload", buscar: "cargar importar" },
      compartir: { linea: "share-android", sharp: "share", buscar: "enviar redes" },
      enviar: { linea: "send-diagonal", sharp: "send", buscar: "mandar avión mensaje" },
      imprimir: { linea: "printer", sharp: "print", buscar: "impresora ticket" },
      filtrar: { linea: "filter-list", sharp: "filter_list", buscar: "filtros" },
      actualizar: { linea: "refresh-double", sharp: "sync", buscar: "recargar refrescar sincronizar" },
      deshacer: { linea: "undo", sharp: "undo", buscar: "volver atrás revertir" },
      adjuntar: { linea: "attachment", sharp: "attach_file", buscar: "clip archivo" },
      enlace: { linea: "link", sharp: "link", buscar: "link url cadena" },
      abrir: { linea: "open-new-window", sharp: "open_in_new", buscar: "ventana nueva externo" },
      entrar: { linea: "log-in", sharp: "login", buscar: "iniciar sesión acceder ingresar" },
      salir: { linea: "log-out", sharp: "logout", buscar: "cerrar sesión puerta" },
    },
  },
  avisos: {
    nombre: "Avisos",
    iconos: {
      campana: { linea: "bell", sharp: "notifications", buscar: "notificación aviso" },
      "campana-apagada": { linea: "bell-off", sharp: "notifications_off", buscar: "silencio notificación silenciar" },
      info: { linea: "info-circle", sharp: "info", buscar: "información detalle" },
      ayuda: { linea: "help-circle", sharp: "help", buscar: "pregunta duda soporte" },
      exito: { linea: "check-circle", sharp: "check_circle", buscar: "correcto listo confirmado" },
      alerta: { linea: "warning-triangle", sharp: "warning", buscar: "advertencia cuidado peligro" },
      error: { linea: "warning-circle", sharp: "error", buscar: "falla problema exclamación" },
      rechazado: { linea: "xmark-circle", sharp: "cancel", buscar: "cancelado equis no" },
      prohibido: { linea: "prohibition", sharp: "block", buscar: "bloqueado no permitido" },
      seguro: { linea: "shield-check", sharp: "verified_user", buscar: "escudo protección garantía" },
      bandera: { linea: "white-flag", sharp: "flag", buscar: "marcar importante meta" },
    },
  },
  personas: {
    nombre: "Personas",
    iconos: {
      persona: { linea: "user", sharp: "person", buscar: "usuario cliente alumno cuenta perfil" },
      personas: { linea: "group", sharp: "group", buscar: "clientes grupo alumnos usuarios equipo" },
      "persona-mas": { linea: "user-plus", sharp: "person_add", buscar: "agregar nuevo cliente inscribir matrícula" },
      "persona-check": { linea: DIBUJO, sharp: "person_check", buscar: "asistencia presente verificado" },
      "persona-menos": { linea: "user-xmark", sharp: "person_remove", buscar: "ausente falta quitar baja" },
      menor: { linea: DIBUJO, sharp: "child_care", buscar: "niño niña hijo infantil peque" },
      bebe: { linea: "stroller", sharp: "stroller", buscar: "coche infantil matronatación" },
      familia: { linea: DIBUJO, sharp: "family_restroom", buscar: "padres hijos apoderado" },
      profesor: { linea: "graduation-cap", sharp: "school", buscar: "instructor docente curso clase birrete" },
      carnet: { linea: DIBUJO, sharp: "id_card", buscar: "dni identificación documento credencial" },
    },
  },
  dinero: {
    nombre: "Dinero",
    iconos: {
      tarjeta: { linea: "credit-card", sharp: "credit_card", buscar: "pago crédito débito visa" },
      efectivo: { linea: DIBUJO, sharp: "payments", buscar: "billete plata dinero soles pago" },
      monedas: { linea: "coins", sharp: "toll", buscar: "sencillo vuelto dinero" },
      billetera: { linea: DIBUJO, sharp: "account_balance_wallet", buscar: "yape plin cartera" },
      banco: { linea: "bank", sharp: "account_balance", buscar: "transferencia cuenta" },
      caja: { linea: DIBUJO, sharp: "point_of_sale", buscar: "registradora cobrar punto de venta cierre" },
      recibo: { linea: DIBUJO, sharp: "receipt_long", buscar: "boleta factura comprobante ticket" },
      calculadora: { linea: "calculator", sharp: "calculate", buscar: "cuentas total" },
      descuento: { linea: "percentage", sharp: "percent", buscar: "porcentaje oferta promoción" },
      etiqueta: { linea: DIBUJO, sharp: "sell", buscar: "precio oferta categoría" },
      ingreso: { linea: "graph-up", sharp: "trending_up", buscar: "ganancia sube crecimiento" },
      egreso: { linea: "graph-down", sharp: "trending_down", buscar: "gasto pérdida baja" },
      carrito: { linea: DIBUJO, sharp: "shopping_cart", buscar: "compras comprar" },
      bolsa: { linea: DIBUJO, sharp: "shopping_bag", buscar: "compras tienda" },
      regalo: { linea: "gift", sharp: "redeem", buscar: "premio cupón obsequio" },
    },
  },
  calendario: {
    nombre: "Calendario",
    iconos: {
      calendario: { linea: "calendar", sharp: "calendar_today", buscar: "fecha agenda día mes" },
      "calendario-mas": { linea: "calendar-plus", sharp: "calendar_add_on", buscar: "agendar nueva reserva cita" },
      "calendario-check": { linea: "calendar-check", sharp: "event_available", buscar: "reserva confirmada cita" },
      "calendario-cancelar": { linea: "calendar-xmark", sharp: "event_busy", buscar: "reserva cancelada vencido" },
      reloj: { linea: "clock", sharp: "schedule", buscar: "hora horario tiempo" },
      cronometro: { linea: "timer", sharp: "timer", buscar: "tiempo marca carrera" },
      alarma: { linea: "alarm", sharp: "alarm", buscar: "despertador recordatorio" },
      espera: { linea: "hourglass", sharp: "hourglass_empty", buscar: "pendiente cola reloj de arena" },
      historial: { linea: "clock-rotate-right", sharp: "history", buscar: "anterior pasado registro" },
      repetir: { linea: "repeat", sharp: "repeat", buscar: "semanal recurrente" },
    },
  },
  natacion: {
    nombre: "Natación",
    iconos: {
      piscina: { linea: DIBUJO, sharp: DIBUJO, buscar: "alberca pileta escalera agua" },
      nadar: { linea: "swimming", sharp: "pool", buscar: "nadador natación clase" },
      olas: { linea: "sea-waves", sharp: "waves", buscar: "agua mar" },
      agua: { linea: "droplet", sharp: "water_drop", buscar: "gota cloro" },
      carriles: { linea: DIBUJO, sharp: DIBUJO, buscar: "carril calle línea piscina" },
      gafas: { linea: DIBUJO, sharp: DIBUJO, buscar: "lentes goggles antiparras" },
      gorro: { linea: DIBUJO, sharp: DIBUJO, buscar: "gorra silicona cabeza" },
      flotador: { linea: "lifebelt", sharp: "support", buscar: "salvavidas rescate aro" },
      silbato: { linea: DIBUJO, sharp: "sports", buscar: "pito entrenador árbitro" },
      temperatura: { linea: "temperature-high", sharp: "device_thermostat", buscar: "calor grados agua termómetro" },
      ducha: { linea: DIBUJO, sharp: "shower", buscar: "baño regadera" },
      vestuario: { linea: DIBUJO, sharp: "checkroom", buscar: "vestidor camerino ropa gancho" },
      medalla: { linea: "medal-1st", sharp: "workspace_premium", buscar: "premio nivel logro competencia" },
      trofeo: { linea: "trophy", sharp: "trophy", buscar: "copa ganador competencia torneo" },
    },
  },
  restaurante: {
    nombre: "Restaurante",
    iconos: {
      cubiertos: { linea: DIBUJO, sharp: "restaurant", buscar: "comida tenedor cuchillo carta" },
      mesa: { linea: DIBUJO, sharp: "table_restaurant", buscar: "salón reserva sitio" },
      chef: { linea: DIBUJO, sharp: "chef_hat", buscar: "cocina cocinero gorro" },
      plato: { linea: DIBUJO, sharp: "room_service", buscar: "servicio mozo campana menú del día" },
      comanda: { linea: "notes", sharp: "receipt", buscar: "pedido orden nota cocina" },
      sopa: { linea: DIBUJO, sharp: "ramen_dining", buscar: "caldo tazón entrada" },
      pescado: { linea: "fish", sharp: "set_meal", buscar: "ceviche marino" },
      hamburguesa: { linea: DIBUJO, sharp: "lunch_dining", buscar: "comida rápida sándwich" },
      pizza: { linea: "pizza-slice", sharp: "local_pizza", buscar: "comida rápida" },
      pan: { linea: "bread-slice", sharp: "bakery_dining", buscar: "panadería desayuno" },
      cafe: { linea: "coffee-cup", sharp: "local_cafe", buscar: "taza bebida caliente desayuno té" },
      copa: { linea: DIBUJO, sharp: "wine_bar", buscar: "vino bebida bar" },
      cerveza: { linea: DIBUJO, sharp: "sports_bar", buscar: "chela bebida bar vaso jarra" },
      helado: { linea: "ice-cream", sharp: "icecream", buscar: "postre" },
      torta: { linea: "birthday-cake", sharp: "cake", buscar: "cumpleaños postre pastel" },
      picante: { linea: "fire-flame", sharp: "local_fire_department", buscar: "fuego ají parrilla caliente" },
      vegetariano: { linea: "leaf", sharp: "eco", buscar: "vegano hoja planta natural" },
      "para-llevar": { linea: DIBUJO, sharp: "takeout_dining", buscar: "caja comida recojo" },
      moto: { linea: "motorcycle", sharp: "two_wheeler", buscar: "delivery reparto envío motorizado" },
      camion: { linea: "delivery-truck", sharp: "local_shipping", buscar: "envío reparto proveedor despacho" },
    },
  },
  botica: {
    nombre: "Botica",
    iconos: {
      pastilla: { linea: DIBUJO, sharp: "pill", buscar: "cápsula medicina medicamento tableta remedio" },
      frasco: { linea: DIBUJO, sharp: "medication", buscar: "medicina medicamento pastillas pomo" },
      jarabe: { linea: DIBUJO, sharp: "medication_liquid", buscar: "medicina botella líquido tos" },
      jeringa: { linea: DIBUJO, sharp: "syringe", buscar: "inyección vacuna ampolla inyectable" },
      receta: { linea: DIBUJO, sharp: "prescriptions", buscar: "médica rx prescripción" },
      botica: { linea: DIBUJO, sharp: "local_pharmacy", buscar: "farmacia mortero preparado" },
      cruz: { linea: DIBUJO, sharp: "health_cross", buscar: "farmacia salud médico" },
      botiquin: { linea: DIBUJO, sharp: "medical_services", buscar: "primeros auxilios maletín" },
      curita: { linea: DIBUJO, sharp: "healing", buscar: "venda herida parche bandita" },
      mascarilla: { linea: DIBUJO, sharp: "masks", buscar: "tapabocas cubrebocas" },
      termometro: { linea: DIBUJO, sharp: "thermometer", buscar: "fiebre temperatura" },
      pulso: { linea: "activity", sharp: "ecg_heart", buscar: "latido presión corazón salud" },
      laboratorio: { linea: "flask", sharp: "science", buscar: "análisis matraz química" },
      refrigerado: { linea: "snow-flake", sharp: "ac_unit", buscar: "frío nieve cadena de frío congelado" },
      balanza: { linea: DIBUJO, sharp: "scale", buscar: "peso pesar kilos" },
      paquete: { linea: DIBUJO, sharp: "package_2", buscar: "caja producto pedido" },
      inventario: { linea: "packages", sharp: "inventory_2", buscar: "stock almacén productos lote" },
      "codigo-barras": { linea: "barcode", sharp: "barcode", buscar: "escanear producto lector" },
      qr: { linea: "qr-code", sharp: "qr_code_2", buscar: "escanear yape código pago" },
    },
  },
} as const satisfies Record<string, { nombre: string; iconos: Record<string, Ficha> }>;

export type TemaId = keyof typeof TEMAS;

/** Todos los íconos seguidos, cada uno con su nombre y su tema. */
export const ICONOS = Object.entries(TEMAS).flatMap(([tema, t]) =>
  Object.entries(t.iconos as Record<string, Ficha>).map(([nombre, ficha]) => ({ nombre, tema: tema as TemaId, ...ficha })),
);
