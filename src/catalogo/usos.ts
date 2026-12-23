import type { ApoyoId } from "@/catalogo/registro";
import type { TipoId } from "@/temas/estilo";

/* El ejemplo de uso que muestra cada página del catálogo. */
export const USOS: Record<TipoId | ApoyoId, string> = {
  boton: `import { Boton } from "@/components/ui/boton";

<Boton onClick={guardar}>Guardar</Boton>
<Boton variante="secundario" tamano="sm">Cancelar</Boton>
<Boton type="submit" completo cargando={enviando}>Enviar</Boton>

// variante: "primario" | "secundario" | "suave" | "peligro"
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

<Casilla name="avisar" defaultChecked>Avisar por correo</Casilla>`,
  estado: `import { Estado } from "@/components/ui/estado";

<Estado tono="exito">Pagado</Estado>

// tono: "exito" | "aviso" | "peligro" | "info" | "neutro"`,
};
