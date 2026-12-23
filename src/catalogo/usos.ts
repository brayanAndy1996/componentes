import type { ApoyoId } from "@/catalogo/registro";
import type { TipoId } from "@/temas/estilo";

/* El ejemplo de uso que muestra cada página del catálogo. */
export const USOS: Record<TipoId | ApoyoId, string> = {
  boton: `import { Boton } from "@/components/ui/boton";

<Boton onClick={guardar}>Guardar</Boton>
<Boton variante="terciario" tamano="sm">Cancelar</Boton>
<Boton variante="peligro">Eliminar</Boton>
<Boton type="submit" completo cargando={enviando}>Enviar</Boton>

// variante: "primario" | "secundario" | "terciario" | "contorno"
//           "fantasma" | "suave" | "peligro" | "peligro-suave"
// tamano:   "sm" | "md" | "lg"`,
  "campo-fecha": `import { CampoFecha } from "@/components/ui/campo-fecha";

const [fecha, setFecha] = useState<string | null>(null); // "2027-03-15"

<CampoFecha
  etiqueta="Día de la clase"
  value={fecha}
  onChange={setFecha}
  min="2027-01-01"
  error={!fecha && "Elige un día."}
/>`,
  "grupo-casillas": `import { GrupoCasillas } from "@/components/ui/grupo-casillas";

const [avisos, setAvisos] = useState<string[]>(["correo"]);

<GrupoCasillas
  etiqueta="¿Cómo te avisamos?"
  ayuda="Marca todas las que quieras."
  name="avisos"
  value={avisos}
  onChange={setAvisos}
  todas="Seleccionar todas"
  required
  error={!avisos.length && "Elige al menos una."}
  opciones={[
    { valor: "correo", texto: "Correo", ayuda: "Llega en unos minutos.", icono: <Icono de="correo" /> },
    { valor: "sms", texto: "Mensaje de texto" },
  ]}
/>

// Sin value ni onChange también funciona, dentro de un formulario normal.
// color: "primario" | "exito" | "aviso" | "info"`,
  tabla: `import { Tabla } from "@/components/ui/tabla";

<Tabla
  etiqueta="Alumnos"
  filas={alumnos}
  idDe={(a) => a.id}
  porPagina={10}
  columnas={[
    { id: "nombre", titulo: "Alumno", valor: (a) => a.nombre, principal: true, ordenable: true },
    { id: "edad", titulo: "Edad", valor: (a) => a.edad, numerica: true },
    { id: "pago", titulo: "Pago", valor: (a) => a.pago, celda: (a) => <Estado tono="exito">{a.pago}</Estado> },
  ]}
  acciones={(a) => <button onClick={() => editar(a)}>Editar</button>}
/>`,
  horario: `import { Horario } from "@/components/ui/horario";

const [fecha, setFecha] = useState("2027-03-10"); // cualquier día de la semana

<Horario
  etiqueta="Clases de la semana"
  fecha={fecha}
  onFecha={setFecha}
  alElegir={(turno) => abrir(turno.id)}
  turnos={[
    {
      id: "1",
      titulo: "Niños, nivel 2",
      detalle: "Prof. Andrea",
      fecha: "2027-03-10",
      inicio: "16:00",
      fin: "17:00",
      color: "primario", // "exito" | "aviso" | "info" | "neutro"
      cupos: { usados: 8, total: 10 },
    },
  ]}
/>`,
  menu: `// app/(sistema)/layout.tsx: el menú rodea todas las páginas de esa sección
"use client";
import { usePathname } from "next/navigation";
import { Icono } from "@/components/ui/iconos";
import { Menu } from "@/components/ui/menu";

const ITEMS = [
  { id: "/inicio", href: "/inicio", texto: "Inicio", icono: <Icono de="inicio" /> },
  { id: "/reservas", href: "/reservas", texto: "Reservas", icono: <Icono de="lista" />, avisos: 3 },
];

export default function Layout({ children }: { children: React.ReactNode }) {
  return (
    <Menu marca="Mi negocio" items={ITEMS} activo={usePathname()} usuario="Rosa Medina">
      {children}
    </Menu>
  );
}`,
  "campo-texto": `import { CampoTexto } from "@/components/ui/campo-texto";

<CampoTexto etiqueta="Correo" name="correo" type="email" error={errores.correo} />`,
  seleccion: `import { Seleccion } from "@/components/ui/seleccion";

<Seleccion
  etiqueta="Turno"
  value={turno}
  onChange={setTurno}
  opciones={[{ valor: "manana", texto: "Mañana" }, { valor: "tarde", texto: "Tarde" }]}
/>`,
  casilla: `import { Casilla } from "@/components/ui/casilla";

<Casilla name="avisar" defaultChecked ayuda="Un día antes de la clase.">Avisar por correo</Casilla>
<Casilla name="terminos" required error={errores.terminos}>Acepto los términos y condiciones</Casilla>

// En una tabla: "parcial" cuando solo hay algunas marcadas
<Casilla
  etiquetaOculta
  checked={elegidos.length === filas.length}
  parcial={elegidos.length > 0 && elegidos.length < filas.length}
  onChange={(e) => setElegidos(e.target.checked ? filas.map((f) => f.id) : [])}
>
  Seleccionar todas
</Casilla>`,
  estado: `import { Estado } from "@/components/ui/estado";

<Estado tono="exito">Pagado</Estado>

// tono: "exito" | "aviso" | "peligro" | "info" | "neutro"`,
};
