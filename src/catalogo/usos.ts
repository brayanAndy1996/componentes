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
  "grupo-opciones": `import { GrupoOpciones } from "@/components/ui/grupo-opciones";
import { Icono } from "@/components/ui/iconos";

const [plan, setPlan] = useState("basico");

<GrupoOpciones
  etiqueta="Elige tu plan"
  ayuda="Puedes cambiarlo cuando quieras."
  name="plan"
  value={plan}
  onChange={setPlan}
  horizontal // quítalo para ponerlas una debajo de otra
  opciones={[
    { valor: "basico", texto: "Básico", ayuda: "4 clases al mes", precio: "S/ 120", icono: <Icono de="olas" /> },
    { valor: "libre", texto: "Libre", ayuda: "Clases sin límite", precio: "S/ 260", icono: <Icono de="trofeo" /> },
  ]}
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
  // Opcional: una casilla por fila y otra para marcar todas
  seleccion={marcados} // ids: ["12", "15"]
  onSeleccion={setMarcados}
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
import { usePathname, useRouter } from "next/navigation";
import { Icono } from "@/components/ui/iconos";
import { Menu } from "@/components/ui/menu";

const ITEMS = [
  { id: "/inicio", href: "/inicio", texto: "Inicio", icono: <Icono de="inicio" /> },
  { id: "/reservas", href: "/reservas", texto: "Reservas", icono: <Icono de="lista" />, avisos: 3 },
  // Con páginas adentro: se abre y se cierra con un clic
  { id: "ajustes", href: "/ajustes/equipo", texto: "Ajustes", icono: <Icono de="ajustes" />, hijos: [
    { id: "/ajustes/equipo", href: "/ajustes/equipo", texto: "Equipo" },
    { id: "/ajustes/precios", href: "/ajustes/precios", texto: "Precios" },
  ] },
];

export default function Layout({ children }: { children: React.ReactNode }) {
  const router = useRouter();
  return (
    <Menu
      marca="Mi negocio"
      items={ITEMS}
      activo={usePathname()}
      usuario="Rosa Medina"
      // Lo que sigue es opcional y se ve en el diseño Completo
      lema="Escuela de natación"
      logo={<Icono de="olas" />}
      cargo="Administración"
      busqueda={{ placeholder: "Buscar un cliente", alBuscar: (texto) => router.push(\`/clientes?buscar=\${encodeURIComponent(texto)}\`) }}
      notificaciones={[{ id: "1", texto: "3 reservas por confirmar", href: "/reservas" }]}
      destacado={{ titulo: "Tu página pública", texto: "Mírala como la ven tus clientes.", accion: { texto: "Ver página", href: "/" } }}
    >
      {children}
    </Menu>
  );
}`,
  dialogo: `import { Dialogo } from "@/components/ui/dialogo";

const [abierto, setAbierto] = useState(false);

<Dialogo
  alerta // pide una decisión: no se cierra tocando fuera
  tamano="sm"
  open={abierto}
  onClose={() => setAbierto(false)}
  titulo="¿Eliminar el producto?"
  descripcion="No se puede deshacer."
  acciones={
    <>
      <Boton variante="terciario" onClick={() => setAbierto(false)}>No, volver</Boton>
      <Boton variante="peligro" onClick={eliminar}>Sí, eliminar</Boton>
    </>
  }
/>

// tamano: "sm" | "md" | "lg". El contenido va dentro: <Dialogo ...>{...}</Dialogo>`,
  formulario: `import { Formulario } from "@/components/ui/formulario";

const [nombre, setNombre] = useState("");
const [error, setError] = useState<string>();

<Formulario
  etiqueta="Nuevo cliente"
  enviar="Guardar"
  onCancel={volver}
  onSubmit={() => guardar({ nombre })} // solo si todo está bien
  secciones={[
    {
      id: "datos",
      titulo: "Datos",
      validar: () => {
        const falta = nombre.trim() ? undefined : "Escribe el nombre.";
        setError(falta);
        return !falta;
      },
      campos: (
        <CampoTexto etiqueta="Nombre" value={nombre} onChange={(e) => setNombre(e.target.value)} error={error} />
      ),
    },
  ]}
/>`,
  resumen: `import { Resumen } from "@/components/ui/resumen";
import { dineroEntero } from "@/lib/dinero";

<Resumen
  etiqueta="Ventas de la semana"
  contra="la semana anterior"
  datos={[
    { id: "ventas", titulo: "Ventas", valor: dineroEntero(4250), cambio: 12, icono: <Icono de="monedas" />, tendencia: [510, 640, 580, 700] },
    { id: "anuladas", titulo: "Anuladas", valor: "3", cambio: 50, subirEsMalo: true },
  ]}
/>`,
  grafico: `import { Grafico } from "@/components/ui/grafico";
import { dineroEntero } from "@/lib/dinero";

<Grafico
  titulo="Ventas por día"
  formato={dineroEntero}
  serie="Esta semana"
  serieAnterior="Semana anterior" // opcional
  puntos={[
    { id: "1", texto: "lun", nombre: "lunes 21", valor: 620, anterior: 540 },
    { id: "2", texto: "mar", nombre: "martes 22", valor: 710, anterior: 690 },
  ]}
/>`,
  caja: `import { Caja } from "@/components/ui/caja";

<Caja
  etiqueta="Caja"
  productos={[
    { id: "1", nombre: "Café", precio: 7, categoria: "Bebidas", icono: <Icono de="cafe" /> },
    { id: "2", nombre: "Paracetamol 500 mg", precio: 4.5, categoria: "Medicinas", codigo: "7750142000018", stock: 320 },
  ]}
  medios={[
    { id: "efectivo", nombre: "Efectivo", conVuelto: true },
    { id: "tarjeta", nombre: "Tarjeta" },
  ]}
  onCobrar={async (venta) => {
    await guardarVenta(venta); // si falla, la cuenta no se pierde
  }}
/>

// La moneda se cambia en un solo lugar: src/lib/dinero.ts`,
  pestanas: `import { Pestanas } from "@/components/ui/pestanas";

<Pestanas
  etiqueta="Información del cliente"
  pestanas={[
    { id: "reservas", texto: "Reservas", cuantos: 2, contenido: <Historial grupos={grupos} /> },
    { id: "cuenta", texto: "Cuenta", contenido: <Tabla {...cuenta} /> },
    { id: "avisos", texto: "Avisos", titulo: "Avisos", descripcion: "Elige qué mensajes recibe.", contenido: <Avisos /> },
    { id: "reportes", texto: "Reportes", disabled: true },
  ]}
/>

// En columna, con el contenido al lado:   vertical
// Repartidas en todo el ancho:            completo`,
  perfil: `import { Perfil } from "@/components/ui/perfil";

<Perfil
  nombre="Lucía Fernández"
  detalle="Mensualidad niños"
  estado={<Estado tono="peligro">Debe S/ 180.00</Estado>}
  cifras={[{ id: "visitas", titulo: "Visitas", valor: "24" }]}
  datos={[{ id: "telefono", titulo: "Teléfono", valor: "555 0112", href: "tel:5550112", icono: <Icono de="telefono" /> }]}
  acciones={<Boton>Registrar pago</Boton>}
>
  <Pestanas etiqueta="Información" pestanas={pestanas} />
</Perfil>`,
  filtros: `import { Filtros } from "@/components/ui/filtros";

const [cuenta, setCuenta] = useState("todos");

<Filtros
  etiqueta="Cuenta"
  valor={cuenta}
  onChange={setCuenta}
  opciones={[
    { id: "todos", texto: "Todos", cuantos: 11 },
    { id: "deben", texto: "Deben", cuantos: 3 },
  ]}
/>`,
  historial: `import { Historial } from "@/components/ui/historial";

<Historial
  grupos={[
    { id: "proximas", titulo: "Próximas", eventos: [
      { id: "1", fecha: "2027-03-12", hora: "16:00", titulo: "Niños, nivel 2", extra: <Estado tono="exito">Confirmada</Estado> },
    ] },
  ]}
/>`,
  portada: `import { Portada } from "@/components/ui/portada";
import { AbiertoAhora } from "@/components/ui/partes-publicas";
import Image from "next/image";

<Portada
  titulo="Aprende a nadar sin apuro"
  texto="Clases para bebés, niños y adultos."
  imagen={<Image src="/piscina.jpg" alt="" fill priority sizes="(min-width: 768px) 50vw, 100vw" />}
  aviso={<AbiertoAhora atencion={atencion} />}
  principal={{ texto: "Reservar una clase", href: "/reservar" }}
  secundaria={{ texto: "Ver clases", href: "#servicios" }}
/>`,
  servicios: `import { Servicios } from "@/components/ui/servicios";

<Servicios
  id="servicios"
  titulo="La carta"
  items={[
    { id: "1", grupo: "Platos", nombre: "Pizza margarita", descripcion: "Masa de 48 horas.", precio: "S/ 32.00" },
    { id: "2", grupo: "Bebidas", nombre: "Café", precio: "S/ 7.00", etiqueta: "Nuevo" },
  ]}
/>`,
  precios: `import { Precios } from "@/components/ui/precios";

<Precios
  id="precios"
  titulo="Precios de las clases"
  planes={[
    { id: "1", nombre: "Clase suelta", precio: "S/ 35", cada: "por clase", incluye: ["Cualquier nivel"], accion: { texto: "Reservar", href: "/reservar" } },
    { id: "2", nombre: "Mensualidad", precio: "S/ 180", cada: "al mes", incluye: ["3 clases por semana"], destacado: "El más elegido", accion: { texto: "Reservar", href: "/reservar" } },
  ]}
/>`,
  visita: `import { Visita } from "@/components/ui/visita";

<Visita
  id="visita"
  titulo="Ven a conocernos"
  direccion="Av. Las Palmeras 240"
  mapa="https://maps.app.goo.gl/..."
  telefono="555 0140"
  whatsapp="+51 900 000 000"
  atencion={[
    { dia: 0, abre: "08:00", cierra: "20:00" }, // 0 es lunes
    { dia: 5, abre: "08:00", cierra: "13:00" },
  ]}
/>

// "Abierto ahora" usa la hora de tu negocio: cámbiala en src/lib/atencion.ts`,
  ranking: `import { Ranking } from "@/components/ui/ranking";

<Ranking
  titulo="Lo más vendido"
  formato={dineroEntero}
  filas={[
    { id: "1", texto: "Pizza margarita", detalle: "41 unidades", valor: 1312 },
    { id: "2", texto: "Café", detalle: "96 unidades", valor: 672 },
  ]}
/>`,
  "area-texto": `import { AreaTexto } from "@/components/ui/area-texto";

<AreaTexto etiqueta="Notas" name="notas" rows={4} />`,
  "campo-texto": `import { CampoTexto } from "@/components/ui/campo-texto";

<CampoTexto etiqueta="Correo" name="correo" type="email" error={errores.correo} />`,
  seleccion: `import { Seleccion } from "@/components/ui/seleccion";

<Seleccion
  etiqueta="Turno"
  value={turno}
  onChange={setTurno}
  opciones={[{ valor: "manana", texto: "Mañana" }, { valor: "tarde", texto: "Tarde" }]}
/>`,
  "campo-rango": `import { CampoRango } from "@/components/ui/campo-rango";
import type { Rango } from "@/components/ui/tipos";

const [rango, setRango] = useState<Rango | null>(null); // { desde: "2027-03-01", hasta: "2027-03-15" }

<CampoRango
  etiqueta="Fechas del viaje"
  value={rango}
  onChange={setRango}
  min="2027-01-01"
  error={!rango && "Elige las dos fechas."}
/>

// Opcional, para el diseño Con atajos:
// atajos={[{ texto: "Verano", desde: "2027-01-04", hasta: "2027-02-26" }]}`,
  disclosure: `import { Disclosure } from "@/components/ui/disclosure";
import { Icono } from "@/components/ui/iconos";

<Disclosure titulo="Detalles del envío" icono={<Icono de="bolsa" />}>
  <p>Despachamos en 2 días hábiles. El envío normal tarda de 3 a 5 días.</p>
</Disclosure>

// Empieza abierto:           defaultOpen
// Lo manejas tú:             open={abierto} onOpenChange={setAbierto}
// Dentro de otra sección:    nivel={4}, para que el encabezado siga el orden de la página`,
  calendario: `import { Calendario } from "@/components/ui/calendario";

const [fecha, setFecha] = useState<string | null>(null); // "2027-03-15"

<Calendario
  etiqueta="Día de la clase"
  value={fecha}
  onChange={setFecha}
  min="2027-01-01"
  noDisponible={(f) => feriados.includes(f)}
  atajos={[{ texto: "Navidad", fecha: "2027-12-25" }]}
/>

// Para escribir la fecha en un formulario, usa CampoFecha: abre este mismo calendario.`,
  "campo-busqueda": `import { CampoBusqueda } from "@/components/ui/campo-busqueda";

// Filtra con cada letra
const [texto, setTexto] = useState("");
<CampoBusqueda etiqueta="Buscar" value={texto} onChange={setTexto} placeholder="Nombre o código" />

// Busca en el servidor al presionar Enter o el botón
<CampoBusqueda etiqueta="Buscar producto" alBuscar={(texto) => pedir(texto)} cargando={pidiendo} />`,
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
