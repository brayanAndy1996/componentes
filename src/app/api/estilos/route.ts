import { guardarEstilo } from "@/catalogo/estilos-guardados";
import { validarEstilo } from "@/temas/estilo";

/* Guarda un estilo en estilos/. Solo funciona en tu computadora (npm run dev). */
export async function POST(peticion: Request) {
  if (process.env.NODE_ENV !== "development") {
    return Response.json({ error: "Para guardar, abre el catálogo en tu computadora con npm run dev." }, { status: 403 });
  }
  // Exigir JSON impide que otra página web abierta en el navegador escriba aquí.
  if (!peticion.headers.get("content-type")?.startsWith("application/json")) {
    return Response.json({ error: "Formato no válido." }, { status: 415 });
  }
  const datos = await peticion.json().catch(() => null);
  const estilo = validarEstilo(datos?.estilo);
  if (!estilo) return Response.json({ error: "Escribe un nombre para el estilo." }, { status: 400 });
  const { id, existia } = await guardarEstilo(estilo, datos.reemplazar === true);
  return Response.json({ id, existia }, { status: existia ? 409 : 200 });
}
