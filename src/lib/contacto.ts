/* El código de tu país, para los números guardados sin él: cámbialo solo aquí.
   Ejemplos: "52" México, "57" Colombia, "34" España. */
const PREFIJO = "51";

export const enlaceTelefono = (numero: string) => `tel:${numero.replace(/[^\d+]/g, "")}`;

export function enlaceWhatsapp(numero: string, mensaje = "Hola, quisiera hacer una consulta.") {
  const cifras = numero.replace(/\D/g, "");
  return `https://wa.me/${numero.trim().startsWith("+") ? cifras : PREFIJO + cifras}?text=${encodeURIComponent(mensaje)}`;
}

/** Compara dos números sin importar espacios, guiones ni el código del país. */
export function mismoTelefono(a: string, b: string) {
  const limpio = (n: string) => (n.trim().startsWith("+") ? n.replace(/\D/g, "").replace(new RegExp(`^${PREFIJO}`), "") : n.replace(/\D/g, ""));
  return limpio(a) !== "" && limpio(a) === limpio(b);
}
