/*
 * ESTILO: el conjunto de elecciones que se guarda en estilos/*.json.
 * `variablesDe` lo convierte en variables CSS; lo usan el catálogo (para
 * mostrarlo) y scripts/llevar.mjs (para escribir el tema.css del proyecto).
 */
import { encimaDe, legible, resaltar } from "./color.ts";
import { JUEGOS, type JuegoId, PRINCIPAL } from "../iconos/lista.ts";
import { ESTADOS, PALETAS, PELIGRO_SOLIDO, type Paleta, type PaletaId, type Par } from "./paletas.ts";
import { TIPOGRAFIAS, type TipografiaId } from "./tipografias.ts";

export const FORMAS = {
  recto: { nombre: "Rectos", control: "0px", tarjeta: "0px", pastilla: "0px" },
  suave: { nombre: "Suaves", control: "12px", tarjeta: "20px", pastilla: "999px" },
  redondo: { nombre: "Redondos", control: "22px", tarjeta: "28px", pastilla: "999px" },
} as const;

export const SOMBRAS = {
  ninguna: {
    nombre: "Sin sombra", grosor: "1px",
    control: "none", tarjeta: "none",
    flotante: "0 12px 32px -8px rgb(0 0 0 / 0.28)",
  },
  suave: {
    nombre: "Suave", grosor: "1px",
    control: "0 1px 2px rgb(0 0 0 / 0.05)",
    tarjeta: "0 1px 2px rgb(0 0 0 / 0.04), 0 10px 30px -14px rgb(0 0 0 / 0.16)",
    flotante: "0 2px 8px rgb(0 0 0 / 0.08), 0 20px 48px -12px rgb(0 0 0 / 0.32)",
  },
  dura: {
    nombre: "Dura", grosor: "2px",
    control: "none", tarjeta: "4px 4px 0 var(--borde)",
    flotante: "6px 6px 0 var(--borde)",
  },
} as const;

/* Los tipos de componente que tienen varios diseños, y cuáles son. */
export const DISENOS = {
  boton: ["solido", "pildora", "relieve", "bloque"],
  "campo-fecha": ["clasico", "atajos", "tira"],
  "campo-rango": ["clasico", "atajos"],
  calendario: ["sencillo", "completo"],
  "campo-busqueda": ["clasica", "pildora", "con-boton"],
  casilla: ["amplia", "compacta", "tarjeta", "ficha"],
  "grupo-casillas": ["lista", "tarjetas"],
  "grupo-opciones": ["lista", "panel", "tarjetas", "fichas"],
  tabla: ["limpia", "tarjetas", "libreta"],
  horario: ["calendario", "tablero", "agenda"],
  menu: ["completo", "lateral", "superior", "inferior", "solapa", "sobrio", "muesca", "personal", "degradado", "curva", "relieve"],
  dialogo: ["centrado", "lateral", "inferior"],
  formulario: ["sencillo", "secciones", "pasos"],
  resumen: ["tarjetas", "franja", "destacado"],
  grafico: ["barras", "linea"],
  caja: ["mosaico", "mostrador", "bolsillo"],
  disclosure: ["pildora", "barra"],
  pestanas: ["linea", "pastillas", "relleno", "carpeta"],
  perfil: ["lateral", "cabecera"],
  portada: ["dividida", "inmersiva", "cartel"],
  servicios: ["tarjetas", "carta", "vitrina"],
  precios: ["planes", "filas"],
  visita: ["ficha", "franja"],
} as const;

export const NEGOCIOS = { natacion: "Escuela de natación", restaurante: "Restaurante", botica: "Botica" } as const;

export type FormaId = keyof typeof FORMAS;
export type SombraId = keyof typeof SOMBRAS;
export type TipoId = keyof typeof DISENOS;
export type NegocioId = keyof typeof NEGOCIOS;
export type Elecciones = { [T in TipoId]: (typeof DISENOS)[T][number] };

export type Estilo = {
  nombre: string;
  paleta: PaletaId;
  /** Color de la marca (#rrggbb). Reemplaza al primario de la paleta. */
  marca?: string;
  tipografia: TipografiaId;
  forma: FormaId;
  sombra: SombraId;
  /** El juego de íconos: src/iconos/<juego>.tsx */
  iconos: JuegoId;
  disenos: Elecciones;
  /** Con qué datos de ejemplo se muestran las pantallas. */
  negocio: NegocioId;
};

export const aId = (nombre: string) =>
  nombre.normalize("NFD").replace(/[\u0300-\u036f]/g, "").toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "").slice(0, 48);

/** Devuelve un Estilo limpio, o null si algún valor no existe. */
export function validarEstilo(dato: unknown): Estilo | null {
  if (!dato || typeof dato !== "object") return null;
  const d = dato as Record<string, unknown>;
  const esta = (v: unknown, lista: object) => typeof v === "string" && Object.hasOwn(lista, v);
  const nombre = typeof d.nombre === "string" ? d.nombre.trim().slice(0, 60) : "";
  if (!aId(nombre)) return null;
  if (!esta(d.paleta, PALETAS) || !esta(d.tipografia, TIPOGRAFIAS)) return null;
  if (!esta(d.forma, FORMAS) || !esta(d.sombra, SOMBRAS) || !esta(d.negocio, NEGOCIOS)) return null;
  if (d.marca !== undefined && !(typeof d.marca === "string" && /^#[0-9a-f]{6}$/i.test(d.marca))) return null;
  const iconos = d.iconos ?? PRINCIPAL; // los estilos guardados antes no lo tienen
  if (!esta(iconos, JUEGOS)) return null;
  const elegidos = (d.disenos ?? {}) as Record<string, unknown>;
  const disenos: Record<string, string> = {};
  for (const [tipo, opciones] of Object.entries(DISENOS)) {
    const v = elegidos[tipo] ?? opciones[0];
    if (!(opciones as readonly unknown[]).includes(v)) return null;
    disenos[tipo] = v as string;
  }
  return {
    nombre,
    paleta: d.paleta, ...(d.marca ? { marca: (d.marca as string).toLowerCase() } : {}),
    tipografia: d.tipografia, forma: d.forma, sombra: d.sombra, iconos, disenos, negocio: d.negocio,
  } as Estilo;
}

/** La paleta del estilo, ya con el color de marca aplicado si lo hay. */
export function coloresDe(estilo: Pick<Estilo, "paleta" | "marca">): Paleta {
  const p: Paleta = PALETAS[estilo.paleta];
  if (!estilo.marca) return p;
  const fondos = (i: 0 | 1) => [p.fondo[i], p.superficie[i], p.superficie2[i]];
  const sobre = encimaDe(estilo.marca);
  return {
    ...p,
    primario: [estilo.marca, estilo.marca],
    sobrePrimario: [sobre, sobre],
    primarioTexto: [legible(estilo.marca, fondos(0), "oscuro"), legible(estilo.marca, fondos(1), "claro")],
  };
}

export function variablesDe(estilo: Estilo): Record<`--${string}`, string> {
  const c = coloresDe(estilo);
  const t = TIPOGRAFIAS[estilo.tipografia];
  const f = FORMAS[estilo.forma];
  const s = SOMBRAS[estilo.sombra];
  const par = ([claro, oscuro]: Par) => (claro === oscuro ? claro : `light-dark(${claro}, ${oscuro})`);
  return {
    "--fondo": par(c.fondo),
    "--superficie": par(c.superficie),
    "--superficie-2": par(c.superficie2),
    "--campo": par(c.campo),
    "--borde": par(c.borde),
    "--texto": par(c.texto),
    "--texto-suave": par(c.textoSuave),
    "--primario": par(c.primario),
    "--primario-fuerte": par([0, 1].map((i) => resaltar(c.primario[i], c.sobrePrimario[i])) as unknown as Par),
    "--sobre-primario": par(c.sobrePrimario),
    "--primario-texto": par(c.primarioTexto),
    "--acento": par(c.acento),
    "--sobre-acento": par(c.sobreAcento),
    "--exito": par(ESTADOS.exito),
    "--aviso": par(ESTADOS.aviso),
    "--peligro": par(ESTADOS.peligro),
    "--info": par(ESTADOS.info),
    "--peligro-solido": PELIGRO_SOLIDO.fondo,
    "--peligro-solido-fuerte": resaltar(PELIGRO_SOLIDO.fondo, PELIGRO_SOLIDO.texto),
    "--sobre-peligro": PELIGRO_SOLIDO.texto,
    "--radio": f.control,
    "--radio-tarjeta": f.tarjeta,
    "--radio-pastilla": f.pastilla,
    "--grosor": s.grosor,
    "--sombra-control": s.control,
    "--sombra-tarjeta": s.tarjeta,
    "--sombra-flotante": s.flotante,
    "--fuente-titulo": t.titulo,
    "--fuente-texto": t.texto,
    "--peso-titulo": String(t.peso),
    "--tracking-titulo": t.tracking,
    "--escala-titulo": String(t.escala),
  };
}
