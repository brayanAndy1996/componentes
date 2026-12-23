/*
 * PALETAS: cada color es [claro, oscuro].
 * Para agregar una, copia un bloque y cambia los valores; `npm test`
 * comprueba que los textos se lean en ambos modos.
 */

export type Par = readonly [claro: string, oscuro: string];

export type Paleta = {
  nombre: string;
  fondo: Par;
  superficie: Par; // tarjetas, ventanas
  superficie2: Par; // rellenos suaves: cabeceras, botones secundarios
  campo: Par; // fondo de los campos de formulario
  borde: Par;
  texto: Par;
  textoSuave: Par;
  primario: Par;
  sobrePrimario: Par;
  primarioTexto: Par; // el primario usado como texto o enlace
  acento: Par;
  sobreAcento: Par;
};

/* Estados: iguales en todas las paletas para que siempre signifiquen lo mismo. */
export const ESTADOS = {
  exito: ["#0b6636", "#74dba0"],
  aviso: ["#7d4300", "#ffc65c"],
  peligro: ["#a80f1d", "#ffa29d"],
  info: ["#0a4c8c", "#9ccbfa"],
} as const satisfies Record<string, Par>;

/* Botón de peligro relleno: el mismo rojo en ambos modos, con texto blanco. */
export const PELIGRO_SOLIDO = { fondo: "#d4303a", texto: "#ffffff" } as const;

export const PALETAS = {
  base: {
    nombre: "Grafito y azul",
    fondo: ["#f4f4f5", "#060607"],
    superficie: ["#ffffff", "#161618"],
    superficie2: ["#ececee", "#26262a"],
    campo: ["#ffffff", "#1f1f23"],
    borde: ["#e0e0e4", "#303036"],
    texto: ["#18181b", "#fafafa"],
    textoSuave: ["#5c5c66", "#a5a5af"],
    primario: ["#0068e0", "#0068e0"],
    sobrePrimario: ["#ffffff", "#ffffff"],
    primarioTexto: ["#0057c0", "#72b4ff"],
    acento: ["#18181b", "#fafafa"],
    sobreAcento: ["#ffffff", "#18181b"],
  },
  senal: {
    nombre: "Negro y rojo",
    fondo: ["#ffffff", "#0e0e0e"],
    superficie: ["#ffffff", "#181818"],
    superficie2: ["#efefef", "#292929"],
    campo: ["#ffffff", "#0e0e0e"],
    borde: ["#0a0a0a", "#6f6f6f"],
    texto: ["#0a0a0a", "#f7f7f7"],
    textoSuave: ["#565656", "#b4b4b4"],
    primario: ["#d9002a", "#ff6b75"],
    sobrePrimario: ["#ffffff", "#0e0e0e"],
    primarioTexto: ["#c70026", "#ff8088"],
    acento: ["#0a0a0a", "#f7f7f7"],
    sobreAcento: ["#ffffff", "#0e0e0e"],
  },
  tinta: {
    nombre: "Tinta azul",
    fondo: ["#ffffff", "#14161a"],
    superficie: ["#ffffff", "#1c1f25"],
    superficie2: ["#ebf0f2", "#2a2f37"],
    campo: ["#ffffff", "#14161a"],
    borde: ["#cbd2d6", "#3f4650"],
    texto: ["#10131a", "#eceef0"],
    textoSuave: ["#505664", "#a9b0bb"],
    primario: ["#0b4f8a", "#93c7f5"],
    sobrePrimario: ["#ffffff", "#071c30"],
    primarioTexto: ["#0b4f8a", "#93c7f5"],
    acento: ["#c1121f", "#ff8f8f"],
    sobreAcento: ["#ffffff", "#2c0407"],
  },
  chicle: {
    nombre: "Chicle y limón",
    fondo: ["#ffd3ea", "#2a1036"],
    superficie: ["#ffffff", "#3a1a4a"],
    superficie2: ["#fff06b", "#512968"],
    campo: ["#ffffff", "#2a1036"],
    borde: ["#0b0b0b", "#fff4fb"],
    texto: ["#0b0b0b", "#fff4fb"],
    textoSuave: ["#4a3642", "#dcc3e2"],
    primario: ["#ff4da6", "#ff7cc0"],
    sobrePrimario: ["#0b0b0b", "#0b0b0b"],
    primarioTexto: ["#8f0f55", "#ffa9d6"],
    acento: ["#3ddcff", "#3ddcff"],
    sobreAcento: ["#0b0b0b", "#0b0b0b"],
  },
  piscina: {
    nombre: "Agua y durazno",
    fondo: ["#e2f6f8", "#071f29"],
    superficie: ["#ffffff", "#0e2e3b"],
    superficie2: ["#cdeef1", "#17414f"],
    campo: ["#ffffff", "#0a2631"],
    borde: ["#b4dfe4", "#265566"],
    texto: ["#06303f", "#e9f8fa"],
    textoSuave: ["#3c616c", "#a7c9d0"],
    primario: ["#00707f", "#5fdcec"],
    sobrePrimario: ["#ffffff", "#04242c"],
    primarioTexto: ["#00626f", "#7be4f1"],
    acento: ["#ffb08f", "#ffb08f"],
    sobreAcento: ["#3d1408", "#3d1408"],
  },
  plano: {
    nombre: "Azul de plano",
    fondo: ["#ffffff", "#0b2e83"],
    superficie: ["#ffffff", "#0f3591"],
    superficie2: ["#e6edff", "#1c46a8"],
    campo: ["#ffffff", "#0b2e83"],
    borde: ["#a9bcf0", "#6a8adb"],
    texto: ["#0b2466", "#ffffff"],
    textoSuave: ["#45588f", "#cdd9fb"],
    primario: ["#0a3fc4", "#ffffff"],
    sobrePrimario: ["#ffffff", "#0b2e83"],
    primarioTexto: ["#0a3fc4", "#dbe6ff"],
    acento: ["#ffd84a", "#ffd84a"],
    sobreAcento: ["#0b2466", "#0b2466"],
  },
  ciruela: {
    nombre: "Ciruela y rosa",
    fondo: ["#f4eff1", "#1c0a15"],
    superficie: ["#fcf9fa", "#28121f"],
    superficie2: ["#e8dde2", "#3b1d2f"],
    campo: ["#fcf9fa", "#1c0a15"],
    borde: ["#cdbbc4", "#5a3a4b"],
    texto: ["#2a0f1f", "#f6eaee"],
    textoSuave: ["#644856", "#c9afba"],
    primario: ["#4a1035", "#f0c4d0"],
    sobrePrimario: ["#fcf3f6", "#2a0f1f"],
    primarioTexto: ["#5c1642", "#f0c4d0"],
    acento: ["#e6b3c1", "#8c3a5c"],
    sobreAcento: ["#2a0f1f", "#fff3f6"],
  },
  mostaza: {
    nombre: "Mostaza y tomate",
    fondo: ["#ffe59b", "#2c1009"],
    superficie: ["#fff8e2", "#3d1a10"],
    superficie2: ["#ffd670", "#572818"],
    campo: ["#fffdf5", "#2c1009"],
    borde: ["#3a1508", "#a86a4c"],
    texto: ["#3a1508", "#ffebc2"],
    textoSuave: ["#663722", "#dfb994"],
    primario: ["#b8230d", "#ffb938"],
    sobrePrimario: ["#fff8e2", "#2c1009"],
    primarioTexto: ["#9e1c0a", "#ffc659"],
    acento: ["#1d6442", "#8fd0a4"],
    sobreAcento: ["#fff8e2", "#0c2a1a"],
  },
} as const satisfies Record<string, Paleta>;

export type PaletaId = keyof typeof PALETAS;
