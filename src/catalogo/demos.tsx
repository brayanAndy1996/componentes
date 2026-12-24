"use client";
import { type ComponentType, useMemo, useState } from "react";
import { useDiseno } from "@/catalogo/elecciones";
import { COMPONENTES, type ApoyoId } from "@/catalogo/registro";
import { Boton as BotonElegido } from "@/components/ui/boton";
import { AreaTexto } from "@/components/ui/area-texto";
import { CampoFecha } from "@/components/ui/campo-fecha";
import { CampoTexto } from "@/components/ui/campo-texto";
import { Estado } from "@/components/ui/estado";
import { Filtros } from "@/components/ui/filtros";
import { Historial } from "@/components/ui/historial";
import { Icono } from "@/components/ui/iconos";
import { ContenidoDialogo } from "@/components/ui/partes-dialogo";
import { Ranking } from "@/components/ui/ranking";
import { Seleccion } from "@/components/ui/seleccion";
import type { BotonProps, CajaProps, CalendarioProps, CampoBusquedaProps, CampoFechaProps, CampoRangoProps, CasillaProps, DialogoProps, DisclosureProps, FormularioProps, GraficoProps, GrupoCasillasProps, GrupoOpcionesProps, HorarioProps, ItemMenu, MenuProps, PerfilProps, PestanasProps, PortadaProps, PreciosProps, Rango, ResumenProps, ServiciosProps, TablaProps, VisitaProps } from "@/components/ui/tipos";
import { CLASES as DIALOGO_CENTRADO } from "@/disenos/dialogo/centrado";
import { CLASES as DIALOGO_INFERIOR } from "@/disenos/dialogo/inferior";
import { CLASES as DIALOGO_LATERAL } from "@/disenos/dialogo/lateral";
import { AbiertoAhora } from "@/components/ui/partes-publicas";
import { cx } from "@/lib/cx";
import { dineroEntero } from "@/lib/dinero";
import { useHoy } from "@/lib/fechas";
import { ultimosDias } from "@/lib/periodo";
import { EJEMPLOS, turnosDeEjemplo } from "@/pantallas/datos-ejemplo";
import { MEDIOS, periodoDeEjemplo, PRODUCTOS as EN_VENTA } from "@/pantallas/ejemplos-ventas";
import { PUBLICOS } from "@/pantallas/ejemplos-publicos";
import { Estante, Mesa, Piscina } from "@/pantallas/ilustraciones";
import { SECCIONES } from "@/pantallas/marco";
import type { TipoId } from "@/temas/estilo";

/* Cómo se muestra cada tipo en el catálogo. `breve` es la versión de miniatura. */
type Demo = { diseno: string; breve?: boolean };

function DemoBoton({ diseno, breve }: Demo) {
  const Boton = COMPONENTES.boton[diseno as keyof typeof COMPONENTES.boton] as ComponentType<BotonProps>;
  if (breve) return <Boton>Confirmar</Boton>;
  return (
    <div className="flex flex-col items-center gap-6">
      <div className="flex flex-wrap items-center justify-center gap-3">
        <Boton>Primario</Boton>
        <Boton variante="secundario">Secundario</Boton>
        <Boton variante="terciario">Terciario</Boton>
        <Boton variante="contorno">Contorno</Boton>
        <Boton variante="fantasma">Fantasma</Boton>
        <Boton variante="suave">Suave</Boton>
        <Boton variante="peligro">Peligro</Boton>
        <Boton variante="peligro-suave">Peligro suave</Boton>
      </div>
      <div className="flex flex-wrap items-center justify-center gap-3">
        <Boton tamano="sm">Chico</Boton>
        <Boton tamano="lg">Grande</Boton>
        <Boton icono={<Icono de="mas" />}>Con ícono</Boton>
        <Boton cargando>Guardando</Boton>
        <Boton disabled>Inactivo</Boton>
      </div>
    </div>
  );
}

function DemoRango({ diseno, breve }: Demo) {
  const CampoRango = COMPONENTES["campo-rango"][diseno as keyof (typeof COMPONENTES)["campo-rango"]] as ComponentType<CampoRangoProps>;
  const hoy = useHoy();
  const [elegido, setElegido] = useState<Rango | null | undefined>(undefined);
  const value = elegido === undefined ? (hoy && { desde: hoy.set({ day: 1 }).toString(), hasta: hoy.toString() }) : elegido;
  return <CampoRango etiqueta={diseno === "atajos" ? "Ventas del periodo" : "Fechas del viaje"} etiquetaOculta={breve} value={value} onChange={setElegido} ayuda={breve ? undefined : "Los dos días están incluidos."} className="w-full max-w-sm" />;
}

function DemoCalendario({ diseno, breve }: Demo) {
  const Calendario = COMPONENTES.calendario[diseno as keyof typeof COMPONENTES.calendario] as ComponentType<CalendarioProps>;
  const hoy = useHoy();
  if (breve) return <Calendario etiqueta="Fecha" />;
  return <Calendario etiqueta={`Fecha, diseño ${diseno}`} atajos={hoy ? [{ texto: "Navidad", fecha: `${hoy.year}-12-25` }] : []} />;
}

function DemoFecha({ diseno, breve }: Demo) {
  const CampoFecha = COMPONENTES["campo-fecha"][diseno as keyof (typeof COMPONENTES)["campo-fecha"]] as ComponentType<CampoFechaProps>;
  const hoy = useHoy();
  const [elegida, setElegida] = useState<string | null | undefined>(undefined);
  const value = elegida === undefined ? (hoy?.toString() ?? null) : elegida;
  return <CampoFecha etiqueta="Día de la clase" etiquetaOculta={breve} value={value} onChange={setElegida} ayuda={breve ? undefined : "Puedes cambiarla hasta un día antes."} className="w-full max-w-sm" />;
}

const sinTildes = (t: string) => t.normalize("NFD").replace(/[\u0300-\u036f]/g, "").toLowerCase();

function DemoBusqueda({ diseno, breve }: Demo) {
  const CampoBusqueda = COMPONENTES["campo-busqueda"][diseno as keyof (typeof COMPONENTES)["campo-busqueda"]] as ComponentType<CampoBusquedaProps>;
  const [buscado, setBuscado] = useState("");
  if (breve) return <CampoBusqueda etiqueta="Buscar" className="w-full max-w-sm" />;
  const hallados = PRODUCTOS.filter((p) => sinTildes(`${p.nombre} ${p.codigo}`).includes(sinTildes(buscado.trim())));
  const conBoton = diseno === "con-boton";
  const muestra = conBoton ? { alBuscar: () => {} } : {};
  return (
    <div className="flex w-full max-w-sm flex-col gap-7">
      <div className="flex flex-col gap-3">
        <CampoBusqueda etiqueta="Buscar" {...(conBoton ? { alBuscar: setBuscado } : { onChange: setBuscado })} />
        <ul aria-label="Resultados" className="flex min-h-36 flex-col text-[0.9375rem]">
          {hallados.map((p) => (
            <li key={p.id} className="flex justify-between gap-4 py-1"><span>{p.nombre}</span><span className="text-texto-suave tabular-nums">{p.codigo}</span></li>
          ))}
          {!hallados.length && <li className="py-1 text-texto-suave">Ningún producto coincide.</li>}
        </ul>
      </div>
      <CampoBusqueda {...muestra} etiqueta="Buscando" defaultValue="paracetamol" cargando ayuda="Mientras llegan los resultados." />
      <CampoBusqueda {...muestra} etiqueta="Con error" defaultValue="ab" error="Escribe al menos 3 letras." />
      <CampoBusqueda {...muestra} etiqueta="Deshabilitada" disabled />
    </div>
  );
}

const DIAS = ["Lunes", "Miércoles", "Viernes"];

function DemoCasilla({ diseno, breve }: Demo) {
  const Casilla = COMPONENTES.casilla[diseno as keyof typeof COMPONENTES.casilla] as ComponentType<CasillaProps>;
  const [dias, setDias] = useState(["Lunes", "Viernes"]);
  const [revisado, setRevisado] = useState(false);
  const grupo = cx("flex", diseno === "ficha" ? "flex-wrap gap-2" : diseno === "tarjeta" ? "flex-col gap-2.5" : "flex-col items-start");
  if (breve) {
    return (
      <div className={cx(grupo, "w-full max-w-60")}>
        <Casilla defaultChecked>Avisar por correo</Casilla>
        <Casilla>Repetir cada semana</Casilla>
      </div>
    );
  }
  return (
    <form onSubmit={(e) => e.preventDefault()} className="flex w-full max-w-sm flex-col gap-4">
      <div className={grupo}>
        <Casilla name="terminos" value="si" required>Acepto los términos y condiciones</Casilla>
        <Casilla name="avisar" defaultChecked ayuda="Un día antes de la clase.">Avisar por correo</Casilla>
      </div>
      <div role="group" aria-label="Días de clase" className={grupo}>
        <Casilla checked={dias.length === DIAS.length} parcial={dias.length > 0 && dias.length < DIAS.length} onChange={(e) => setDias(e.target.checked ? DIAS : [])}>Todos los días</Casilla>
        {DIAS.map((d) => (
          <Casilla key={d} name="dias" value={d} checked={dias.includes(d)} onChange={(e) => setDias(e.target.checked ? [...dias, d] : dias.filter((x) => x !== d))}>{d}</Casilla>
        ))}
      </div>
      <div className={grupo}>
        <Casilla name="cobro" disabled ayuda="Primero registra una tarjeta.">Cobro automático</Casilla>
        <Casilla checked={revisado} onChange={(e) => setRevisado(e.target.checked)} error={!revisado && "Marca esta casilla para continuar."}>Revisé los datos del pedido</Casilla>
      </div>
    </form>
  );
}

const AVISOS = [
  { valor: "correo", texto: "Correo", ayuda: "Recibos y cambios de horario.", icono: <Icono de="correo" /> },
  { valor: "sms", texto: "Mensaje de texto", ayuda: "Solo para avisos urgentes.", icono: <Icono de="mensaje" /> },
  { valor: "celular", texto: "Aviso en el celular", ayuda: "Un día antes de cada clase.", icono: <Icono de="campana" /> },
];
const DIAS_CLASE = DIAS.map((d) => ({ valor: d.toLowerCase(), texto: d }));

function DemoGrupoCasillas({ diseno, breve }: Demo) {
  const GrupoCasillas = COMPONENTES["grupo-casillas"][diseno as keyof (typeof COMPONENTES)["grupo-casillas"]] as ComponentType<GrupoCasillasProps>;
  const [dias, setDias] = useState(["lunes"]);
  const [servicios, setServicios] = useState<string[]>([]);
  const [enviado, setEnviado] = useState(false);
  if (breve) return <GrupoCasillas etiqueta="Días de clase" opciones={DIAS_CLASE.slice(0, 2)} defaultValue={["lunes"]} className="w-full max-w-60" />;
  return (
    <div className="flex w-full max-w-sm flex-col gap-9">
      <GrupoCasillas etiqueta="¿Cómo te avisamos?" ayuda="Marca todas las que quieras." opciones={AVISOS} />
      <div className="flex flex-col gap-3">
        <GrupoCasillas etiqueta="Días de clase" todas="Todos los días" opciones={DIAS_CLASE} value={dias} onChange={setDias} />
        <p aria-live="polite" className="text-sm text-texto-suave">Elegidos: {dias.join(", ") || "ninguno"}</p>
      </div>
      <form noValidate onSubmit={(e) => { e.preventDefault(); setEnviado(true); }} className="flex flex-col items-start gap-4">
        <GrupoCasillas
          etiqueta="Servicios"
          name="servicios"
          required
          value={servicios}
          onChange={setServicios}
          error={enviado && !servicios.length && "Elige al menos un servicio."}
          opciones={[{ valor: "clases", texto: "Clases" }, { valor: "libre", texto: "Nado libre" }, { valor: "casillero", texto: "Casillero", ayuda: "No quedan libres este mes.", disabled: true }]}
          className="w-full"
        />
        <BotonElegido type="submit">Guardar</BotonElegido>
      </form>
      <form onSubmit={(e) => e.preventDefault()}>
        <GrupoCasillas etiqueta="Canales activos" ayuda="Por dónde te podemos escribir." color="exito" defaultValue={["correo"]} opciones={AVISOS.map(({ valor, texto }) => ({ valor, texto }))} />
      </form>
    </div>
  );
}

const PLANES = [
  { valor: "basico", texto: "Plan básico", ayuda: "4 clases al mes", icono: <Icono de="olas" /> },
  { valor: "frecuente", texto: "Plan frecuente", ayuda: "8 clases al mes", icono: <Icono de="nadar" /> },
  { valor: "libre", texto: "Plan libre", ayuda: "Clases sin límite", icono: <Icono de="trofeo" /> },
];

function DemoGrupoOpciones({ diseno, breve }: Demo) {
  const GrupoOpciones = COMPONENTES["grupo-opciones"][diseno as keyof (typeof COMPONENTES)["grupo-opciones"]] as ComponentType<GrupoOpcionesProps>;
  const [plan, setPlan] = useState("basico");
  const [entrega, setEntrega] = useState("");
  const [enviado, setEnviado] = useState(false);
  if (breve) return <GrupoOpciones etiqueta="Elige tu plan" opciones={PLANES.slice(0, 2)} defaultValue="basico" className="w-full max-w-60" />;
  return (
    <div className="flex w-full max-w-lg flex-col gap-9">
      <div className="flex flex-col gap-3">
        <GrupoOpciones etiqueta="Elige tu plan" ayuda="Puedes cambiarlo cuando quieras." opciones={PLANES} value={plan} onChange={setPlan} />
        <p aria-live="polite" className="text-sm text-texto-suave">Elegido: {PLANES.find((p) => p.valor === plan)?.texto}</p>
      </div>
      <form onSubmit={(e) => e.preventDefault()}>
        <GrupoOpciones horizontal etiqueta="Turno" name="turno" defaultValue="tarde" opciones={[{ valor: "manana", texto: "Mañana", ayuda: "7 a 12", icono: <Icono de="sol" /> }, { valor: "tarde", texto: "Tarde", ayuda: "2 a 6", icono: <Icono de="reloj" /> }, { valor: "noche", texto: "Noche", ayuda: "6 a 9", icono: <Icono de="luna" /> }]} />
      </form>
      <GrupoOpciones horizontal etiqueta="Envío" defaultValue="rapido" opciones={[{ valor: "normal", texto: "Normal", ayuda: "3 a 5 días", precio: "S/ 8" }, { valor: "rapido", texto: "Rápido", ayuda: "Mañana", precio: "S/ 15" }, { valor: "hoy", texto: "Hoy", ayuda: "En 2 horas", precio: "S/ 25" }]} />
      <form noValidate onSubmit={(e) => { e.preventDefault(); setEnviado(true); }} className="flex flex-col items-start gap-4">
        <GrupoOpciones
          etiqueta="Entrega"
          name="entrega"
          required
          value={entrega}
          onChange={setEntrega}
          error={enviado && !entrega && "Elige cómo lo entregamos."}
          opciones={[{ valor: "local", texto: "Recojo en el local", icono: <Icono de="tienda" /> }, { valor: "domicilio", texto: "A domicilio", icono: <Icono de="moto" /> }, { valor: "agencia", texto: "Por agencia", ayuda: "No disponible en tu zona.", icono: <Icono de="camion" />, disabled: true }]}
          className="w-full"
        />
        <BotonElegido type="submit">Guardar</BotonElegido>
      </form>
    </div>
  );
}

type Producto = { id: string; nombre: string; codigo: string; stock: number; vence: string };
const PRODUCTOS: Producto[] = [
  { id: "1", nombre: "Paracetamol 500 mg", codigo: "MED-0142", stock: 320, vence: "08/2028" },
  { id: "2", nombre: "Alcohol en gel 250 ml", codigo: "HIG-0087", stock: 14, vence: "02/2028" },
  { id: "3", nombre: "Vitamina C efervescente", codigo: "VIT-0031", stock: 96, vence: "11/2027" },
  { id: "4", nombre: "Suero oral sabor fresa", codigo: "MED-0208", stock: 0, vence: "05/2027" },
  { id: "5", nombre: "Venda elástica 10 cm", codigo: "CUR-0019", stock: 41, vence: "01/2030" },
];

function DemoTabla({ diseno, breve }: Demo) {
  const Tabla = COMPONENTES.tabla[diseno as keyof typeof COMPONENTES.tabla] as ComponentType<TablaProps<Producto>>;
  const [seleccion, setSeleccion] = useState<string[]>(["2"]);
  return (
    <div className="w-full">
      <Tabla
        seleccion={seleccion}
        onSeleccion={breve ? undefined : setSeleccion}
        etiqueta={`Productos, diseño ${diseno}`}
        filas={breve ? PRODUCTOS.slice(0, 3) : PRODUCTOS}
        idDe={(p) => p.id}
        porPagina={breve ? undefined : 4}
        columnas={[
          { id: "nombre", titulo: "Producto", valor: (p) => p.nombre, principal: true, ordenable: true },
          ...(breve ? [] : [{ id: "codigo", titulo: "Código", valor: (p: Producto) => p.codigo }, { id: "vence", titulo: "Vence", valor: (p: Producto) => p.vence }]),
          { id: "stock", titulo: "Stock", valor: (p) => p.stock, numerica: true, ordenable: true },
          { id: "estado", titulo: "Estado", valor: (p) => p.stock, celda: (p) => (p.stock === 0 ? <Estado tono="peligro">Agotado</Estado> : p.stock < 20 ? <Estado tono="aviso">Por agotarse</Estado> : <Estado tono="exito">Disponible</Estado>) },
        ]}
      />
    </div>
  );
}

function DemoHorario({ diseno }: Demo) {
  const Horario = COMPONENTES.horario[diseno as keyof typeof COMPONENTES.horario] as ComponentType<HorarioProps>;
  const hoy = useHoy();
  const turnos = useMemo(() => (hoy ? turnosDeEjemplo(EJEMPLOS.natacion.clases, hoy) : []), [hoy]);
  const [vista, setVista] = useState<string | null>(null);
  const [elegido, setElegido] = useState<string | null>(null);
  const fecha = vista ?? hoy?.toString();
  if (!fecha) return null;
  return <div className="w-full"><Horario etiqueta={`Clases, diseño ${diseno}`} fecha={fecha} onFecha={setVista} turnos={turnos} elegido={elegido} alElegir={(t) => setElegido(t.id === elegido ? null : t.id)} /></div>;
}

const ITEMS_MENU: ItemMenu[] = [
  ...SECCIONES.map((s) => (s.id === "lista" ? { ...s, avisos: 3 } : s)),
  { id: "ajustes", texto: "Ajustes", href: "/equipo", icono: <Icono de="ajustes" />, aparte: true, hijos: [{ id: "equipo", texto: "Equipo", href: "/equipo" }, { id: "precios", texto: "Precios", href: "/precios" }] },
  { id: "ayuda", texto: "Ayuda", href: "/ayuda", icono: <Icono de="ayuda" />, aparte: true },
];
const PARTES_MENU = ITEMS_MENU.flatMap<{ id: string; texto: string; href: string }>((i) => i.hijos ?? [i]);

function DemoMenu({ diseno }: Demo) {
  const Menu = COMPONENTES.menu[diseno as keyof typeof COMPONENTES.menu] as ComponentType<MenuProps>;
  const [activo, setActivo] = useState("lista");
  return (
    <div
      className={cx("borde w-full overflow-clip rounded-[16px]", diseno === "personal" || diseno === "relieve" ? "[--alto-menu:55rem]" : "[--alto-menu:42rem]")}
      onClickCapture={(e) => {
        const direccion = (e.target as Element).closest("a")?.getAttribute("href");
        if (!direccion) return;
        e.preventDefault(); // es una muestra: cambia la sección sin salir de la página
        const seccion = PARTES_MENU.find((s) => direccion.endsWith(s.href));
        if (seccion) setActivo(seccion.id);
      }}
    >
      <Menu
        marca="Delfín Natación"
        lema="Escuela de natación"
        logo={<Icono de="olas" />}
        items={diseno === "inferior" ? ITEMS_MENU.slice(0, 5) : ITEMS_MENU}
        activo={activo}
        usuario="Rosa Medina"
        cargo="Administración"
        alSalir={() => {}}
        busqueda={{ placeholder: "Buscar un cliente", alBuscar: () => setActivo("clientes") }}
        notificaciones={[{ id: "reservas", texto: "3 reservas por confirmar", href: "/reservas", icono: <Icono de="calendario" /> }]}
        destacado={{ titulo: "Tu página pública", texto: "Mírala como la ven tus clientes.", accion: { texto: "Ver página" }, imagen: <Piscina /> }}
      >
        <div className="flex flex-col gap-4 p-5">
          <p className="titulo text-2xl">{PARTES_MENU.find((s) => s.id === activo)?.texto}</p>
          <div aria-hidden="true" className="grid grid-cols-2 gap-3">
            <span className="borde h-20 rounded-control bg-superficie" />
            <span className="borde h-20 rounded-control bg-superficie" />
            <span className="borde col-span-2 h-36 rounded-control bg-superficie" />
          </div>
        </div>
      </Menu>
    </div>
  );
}

const CLASES_DIALOGO = { centrado: DIALOGO_CENTRADO, lateral: DIALOGO_LATERAL, inferior: DIALOGO_INFERIOR };

function DemoDialogo({ diseno, breve }: Demo) {
  const id = diseno as keyof typeof CLASES_DIALOGO;
  const Dialogo = COMPONENTES.dialogo[id] as ComponentType<DialogoProps>;
  const Boton = COMPONENTES.boton[useDiseno("boton")] as ComponentType<BotonProps>;
  const [open, setOpen] = useState(false);
  const cerrar = () => setOpen(false);
  const textos = {
    titulo: "Editar producto",
    descripcion: "Los cambios se verán en la caja y en el inventario.",
    children: (
      <div className="flex flex-col gap-4">
        <CampoTexto etiqueta="Nombre" defaultValue="Vitamina C efervescente" />
        <CampoTexto etiqueta="Cantidad" type="number" defaultValue="96" />
      </div>
    ),
  };
  const acciones = (
    <>
      <Boton variante="terciario" onClick={cerrar}>Cancelar</Boton>
      <Boton onClick={cerrar}>Guardar</Boton>
    </>
  );
  return (
    <div className="flex w-full flex-col items-center gap-4">
      {/* Un dibujo del diálogo abierto: translate-z hace que "toda la pantalla" sea este recuadro. */}
      <div inert className={cx("borde relative w-full translate-z-0 overflow-hidden rounded-[16px]", breve ? "h-[33rem]" : "h-[29rem]")}>
        <div className="grid grid-cols-2 gap-3 p-5 @container">
          <span className="borde h-20 rounded-control bg-superficie" />
          <span className="borde h-20 rounded-control bg-superficie" />
          <span className="borde col-span-2 h-96 rounded-control bg-superficie" />
        </div>
        <div className={CLASES_DIALOGO[id].velo}>
          <div className={CLASES_DIALOGO[id].ventana.md}>
            <ContenidoDialogo {...textos} acciones={acciones} onClose={cerrar} ids={{ titulo: `dibujo-${id}-t`, descripcion: `dibujo-${id}-d` }} asa={"asa" in CLASES_DIALOGO[id] && CLASES_DIALOGO[id].asa} />
          </div>
        </div>
      </div>
      {!breve && <Boton variante="terciario" onClick={() => setOpen(true)}>Probarlo en toda la pantalla</Boton>}
      {!breve && <Dialogo open={open} onClose={cerrar} {...textos} acciones={acciones} />}
    </div>
  );
}

function DemoFormulario({ diseno }: Demo) {
  const Formulario = COMPONENTES.formulario[diseno as keyof typeof COMPONENTES.formulario] as ComponentType<FormularioProps>;
  const [d, setD] = useState({ nombre: "", codigo: "", stock: "", vence: null as string | null });
  const [errores, setErrores] = useState<{ nombre?: string; stock?: string }>({});
  const [guardado, setGuardado] = useState(false);
  const poner = (parte: Partial<typeof d>) => {
    setD({ ...d, ...parte });
    setGuardado(false);
  };
  return (
    <div className="flex w-full max-w-4xl flex-col gap-4">
      <Formulario
        etiqueta={`Nuevo producto, diseño ${diseno}`}
        enviar="Guardar"
        onSubmit={() => setGuardado(true)}
        secciones={[
          {
            id: `${diseno}-producto`,
            titulo: "Producto",
            descripcion: "Como aparecerá en la caja y en los reportes.",
            validar: () => {
              setErrores((x) => ({ ...x, nombre: d.nombre.trim() ? undefined : "Escribe el nombre del producto." }));
              return !!d.nombre.trim();
            },
            campos: (
              <>
                <CampoTexto etiqueta="Nombre" value={d.nombre} onChange={(e) => poner({ nombre: e.target.value })} error={errores.nombre} />
                <CampoTexto etiqueta="Código (opcional)" value={d.codigo} onChange={(e) => poner({ codigo: e.target.value })} />
              </>
            ),
          },
          {
            id: `${diseno}-inventario`,
            titulo: "Inventario",
            validar: () => {
              setErrores((x) => ({ ...x, stock: d.stock ? undefined : "Escribe cuántos hay." }));
              return !!d.stock;
            },
            campos: (
              <>
                <CampoTexto etiqueta="Cantidad" type="number" min={0} inputMode="numeric" value={d.stock} onChange={(e) => poner({ stock: e.target.value })} error={errores.stock} />
                <CampoFecha etiqueta="Vence (opcional)" value={d.vence} onChange={(vence) => poner({ vence })} />
              </>
            ),
          },
        ]}
      />
      <p role="status" className="text-sm font-medium text-exito empty:hidden">{guardado && `Listo: ${d.nombre}, ${d.stock} unidades.`}</p>
    </div>
  );
}

/** Las ventas de ejemplo de los últimos 7 días. */
function useSemana() {
  const hoy = useHoy();
  return useMemo(() => (hoy ? periodoDeEjemplo("restaurante", ultimosDias(hoy.toString(), 7), hoy) : null), [hoy]);
}

function DemoResumen({ diseno }: Demo) {
  const Resumen = COMPONENTES.resumen[diseno as keyof typeof COMPONENTES.resumen] as ComponentType<ResumenProps>;
  const semana = useSemana();
  return semana && <div className="w-full"><Resumen etiqueta={`Resumen, diseño ${diseno}`} contra={semana.contra} datos={semana.datos} /></div>;
}

function DemoGrafico({ diseno }: Demo) {
  const Grafico = COMPONENTES.grafico[diseno as keyof typeof COMPONENTES.grafico] as ComponentType<GraficoProps>;
  const semana = useSemana();
  return semana && <div className="w-full max-w-3xl"><Grafico titulo="Ventas por día" puntos={semana.puntos} formato={dineroEntero} serie={semana.serie} serieAnterior={semana.serieAnterior} /></div>;
}

function DemoCaja({ diseno }: Demo) {
  const Caja = COMPONENTES.caja[diseno as keyof typeof COMPONENTES.caja] as ComponentType<CajaProps>;
  return <div className="w-full"><Caja etiqueta={`Caja, diseño ${diseno}`} productos={EN_VENTA[diseno === "mostrador" ? "botica" : "restaurante"]} medios={MEDIOS} onCobrar={() => {}} /></div>;
}

const EVENTOS = [
  { id: "proximas", titulo: "Próximas", eventos: [{ id: "1", fecha: "2027-03-12", hora: "16:00", titulo: "Niños, nivel 2", icono: <Icono de="calendario" />, extra: <Estado tono="exito">Confirmada</Estado> }] },
  { id: "pasadas", titulo: "Anteriores", eventos: [{ id: "2", fecha: "2027-03-05", hora: "16:00", titulo: "Niños, nivel 2", icono: <Icono de="calendario" />, extra: <Estado tono="exito">Confirmada</Estado> }, { id: "3", fecha: "2027-02-26", hora: "16:00", titulo: "Niños, nivel 1", icono: <Icono de="calendario-cancelar" />, extra: <Estado tono="peligro">Cancelada</Estado> }] },
];

const AJUSTES = [
  { id: "cuenta", texto: "Cuenta", titulo: "Datos de la cuenta", descripcion: "Cambia el nombre, el correo y la foto del negocio." },
  { id: "seguridad", texto: "Seguridad", disabled: true },
  { id: "avisos", texto: "Avisos", titulo: "Avisos", descripcion: "Elige qué mensajes recibes y por dónde te llegan." },
  { id: "pagos", texto: "Pagos", titulo: "Formas de pago", descripcion: "Define cómo te pagan tus clientes." },
];
const REPORTES = ["Resumen", "Ventas", "Asistencia", "Rendimiento", "Clientes nuevos", "Inventario", "Personal"].map((texto) => ({ id: texto.toLowerCase().replaceAll(" ", "-"), texto, descripcion: `Aquí va el reporte de ${texto.toLowerCase()}.` }));
const COBROS = [
  { id: "mensual", texto: "Mensual", titulo: "S/ 120 al mes", descripcion: "Pagas mes a mes y cancelas cuando quieras." },
  { id: "anual", texto: "Anual", titulo: "S/ 1,200 al año", descripcion: "Pagas una vez y te ahorras dos meses." },
];

function DemoPestanas({ diseno, breve }: Demo) {
  const Pestanas = COMPONENTES.pestanas[diseno as keyof typeof COMPONENTES.pestanas] as ComponentType<PestanasProps>;
  const cliente = (
    <Pestanas
      etiqueta={`Pestañas, diseño ${diseno}`}
      pestanas={[
        { id: "reservas", texto: "Reservas", cuantos: 1, contenido: <Historial grupos={breve ? EVENTOS.slice(0, 1) : EVENTOS} /> },
        { id: "cuenta", texto: "Cuenta", contenido: <p>Los cobros y los pagos van aquí.</p> },
        { id: "notas", texto: "Notas", contenido: <AreaTexto etiqueta="Lo que el equipo debe saber" /> },
      ]}
    />
  );
  if (breve) return <div className="w-full max-w-2xl">{cliente}</div>;
  return (
    <div className="grid w-full items-start gap-x-12 gap-y-12 lg:grid-cols-2">
      <Pestanas completo etiqueta={`Cobro, diseño ${diseno}`} pestanas={COBROS} />
      <Pestanas vertical etiqueta={`Ajustes, diseño ${diseno}`} pestanas={AJUSTES} />
      {cliente}
      <Pestanas etiqueta={`Reportes, diseño ${diseno}`} pestanas={REPORTES} className="max-w-md" />
    </div>
  );
}

function DemoPerfil({ diseno }: Demo) {
  const Perfil = COMPONENTES.perfil[diseno as keyof typeof COMPONENTES.perfil] as ComponentType<PerfilProps>;
  const nombre = diseno === "lateral" ? "Lucía Fernández" : "Mateo Quispe";
  return (
    <div className="w-full">
      <Perfil
        nombre={nombre}
        detalle="Mensualidad niños"
        estado={<Estado tono="exito">Al día</Estado>}
        cifras={[{ id: "proximas", titulo: "Reservas próximas", valor: "2" }, { id: "visitas", titulo: "Visitas", valor: "24" }]}
        datos={[
          { id: "telefono", titulo: "Teléfono", valor: "555 0112", href: "tel:5550112", icono: <Icono de="telefono" /> },
          { id: "desde", titulo: "Cliente desde", valor: "marzo de 2025", icono: <Icono de="calendario" /> },
        ]}
        acciones={<><BotonElegido icono={<Icono de="calendario-mas" />}>Nueva reserva</BotonElegido><BotonElegido variante="terciario" icono={<Icono de="editar" />}>Editar</BotonElegido></>}
      >
        <Historial grupos={EVENTOS} />
      </Perfil>
    </div>
  );
}

/* Las secciones públicas: cada diseño con el negocio al que mejor le va. */
function DemoPortada({ diseno }: Demo) {
  const Portada = COMPONENTES.portada[diseno as keyof typeof COMPONENTES.portada] as ComponentType<PortadaProps>;
  const [negocio, Dibujo] = ({ dividida: ["natacion", Piscina], inmersiva: ["restaurante", Mesa], cartel: ["botica", Estante] } as const)[diseno as "dividida"];
  const { portada, reservar, visita } = PUBLICOS[negocio];
  return <div className="w-full"><Portada {...portada} imagen={<Dibujo />} aviso={<AbiertoAhora atencion={visita.atencion} className="text-primario-texto" />} principal={{ texto: reservar, onClick: () => {} }} secundaria={{ texto: "Ver horarios", onClick: () => {} }} /></div>;
}

function DemoServicios({ diseno }: Demo) {
  const Servicios = COMPONENTES.servicios[diseno as keyof typeof COMPONENTES.servicios] as ComponentType<ServiciosProps>;
  const { titulo, texto, items } = PUBLICOS[({ tarjetas: "natacion", carta: "restaurante", vitrina: "botica" } as const)[diseno as "carta"]].servicios;
  return <div className="w-full"><Servicios titulo={titulo} texto={texto} items={items} /></div>;
}

function DemoPrecios({ diseno }: Demo) {
  const Precios = COMPONENTES.precios[diseno as keyof typeof COMPONENTES.precios] as ComponentType<PreciosProps>;
  const { titulo, texto, planes } = PUBLICOS[diseno === "planes" ? "natacion" : "restaurante"].precios!;
  return <div className="w-full"><Precios titulo={titulo} texto={texto} planes={planes.map(({ reserva: _, ...p }) => ({ ...p, accion: { texto: "Reservar", onClick: () => {} } }))} /></div>;
}

function DemoVisita({ diseno }: Demo) {
  const Visita = COMPONENTES.visita[diseno as keyof typeof COMPONENTES.visita] as ComponentType<VisitaProps>;
  const { enlace: _, ...visita } = PUBLICOS[diseno === "ficha" ? "natacion" : "restaurante"].visita;
  return <div className="w-full"><Visita {...visita} /></div>;
}

/* Un QR de verdad: lleva a https://example.com */
const QR = "M0 0h7v1h-7zM11 0h3v1h-3zM16 0h1v1h-1zM18 0h7v1h-7zM0 1h1v1h-1zM6 1h1v1h-1zM10 1h1v1h-1zM13 1h4v1h-4zM18 1h1v1h-1zM24 1h1v1h-1zM0 2h1v1h-1zM2 2h3v1h-3zM6 2h1v1h-1zM8 2h2v1h-2zM11 2h1v1h-1zM14 2h1v1h-1zM18 2h1v1h-1zM20 2h3v1h-3zM24 2h1v1h-1zM0 3h1v1h-1zM2 3h3v1h-3zM6 3h1v1h-1zM8 3h1v1h-1zM13 3h3v1h-3zM18 3h1v1h-1zM20 3h3v1h-3zM24 3h1v1h-1zM0 4h1v1h-1zM2 4h3v1h-3zM6 4h1v1h-1zM8 4h3v1h-3zM13 4h1v1h-1zM16 4h1v1h-1zM18 4h1v1h-1zM20 4h3v1h-3zM24 4h1v1h-1zM0 5h1v1h-1zM6 5h1v1h-1zM8 5h1v1h-1zM11 5h1v1h-1zM14 5h2v1h-2zM18 5h1v1h-1zM24 5h1v1h-1zM0 6h7v1h-7zM8 6h1v1h-1zM10 6h1v1h-1zM12 6h1v1h-1zM14 6h1v1h-1zM16 6h1v1h-1zM18 6h7v1h-7zM8 7h1v1h-1zM14 7h1v1h-1zM16 7h1v1h-1zM0 8h1v1h-1zM2 8h5v1h-5zM12 8h1v1h-1zM18 8h5v1h-5zM1 9h1v1h-1zM4 9h2v1h-2zM8 9h1v1h-1zM10 9h2v1h-2zM13 9h1v1h-1zM17 9h1v1h-1zM19 9h1v1h-1zM23 9h1v1h-1zM0 10h5v1h-5zM6 10h1v1h-1zM8 10h2v1h-2zM13 10h4v1h-4zM19 10h1v1h-1zM21 10h1v1h-1zM23 10h2v1h-2zM0 11h2v1h-2zM3 11h3v1h-3zM8 11h1v1h-1zM10 11h2v1h-2zM13 11h1v1h-1zM15 11h2v1h-2zM18 11h2v1h-2zM24 11h1v1h-1zM1 12h3v1h-3zM6 12h1v1h-1zM11 12h2v1h-2zM14 12h2v1h-2zM17 12h2v1h-2zM20 12h1v1h-1zM22 12h3v1h-3zM0 13h5v1h-5zM8 13h1v1h-1zM10 13h1v1h-1zM16 13h1v1h-1zM19 13h1v1h-1zM21 13h1v1h-1zM23 13h1v1h-1zM0 14h1v1h-1zM6 14h2v1h-2zM10 14h3v1h-3zM15 14h1v1h-1zM18 14h4v1h-4zM23 14h2v1h-2zM0 15h1v1h-1zM3 15h1v1h-1zM7 15h1v1h-1zM11 15h1v1h-1zM14 15h7v1h-7zM24 15h1v1h-1zM0 16h1v1h-1zM2 16h1v1h-1zM5 16h2v1h-2zM8 16h4v1h-4zM16 16h5v1h-5zM22 16h1v1h-1zM8 17h2v1h-2zM12 17h5v1h-5zM20 17h2v1h-2zM0 18h7v1h-7zM13 18h2v1h-2zM16 18h1v1h-1zM18 18h1v1h-1zM20 18h1v1h-1zM22 18h3v1h-3zM0 19h1v1h-1zM6 19h1v1h-1zM8 19h2v1h-2zM12 19h2v1h-2zM16 19h1v1h-1zM20 19h2v1h-2zM23 19h1v1h-1zM0 20h1v1h-1zM2 20h3v1h-3zM6 20h1v1h-1zM8 20h3v1h-3zM12 20h1v1h-1zM14 20h7v1h-7zM22 20h1v1h-1zM24 20h1v1h-1zM0 21h1v1h-1zM2 21h3v1h-3zM6 21h1v1h-1zM8 21h1v1h-1zM15 21h1v1h-1zM17 21h2v1h-2zM20 21h5v1h-5zM0 22h1v1h-1zM2 22h3v1h-3zM6 22h1v1h-1zM8 22h5v1h-5zM15 22h1v1h-1zM21 22h2v1h-2zM24 22h1v1h-1zM0 23h1v1h-1zM6 23h1v1h-1zM11 23h1v1h-1zM14 23h1v1h-1zM16 23h2v1h-2zM19 23h3v1h-3zM24 23h1v1h-1zM0 24h7v1h-7zM8 24h2v1h-2zM11 24h1v1h-1zM17 24h8v1h-8z";

function DemoDisclosure({ diseno, breve }: Demo) {
  const Disclosure = COMPONENTES.disclosure[diseno as keyof typeof COMPONENTES.disclosure] as ComponentType<DisclosureProps>;
  const envio = <p>Despachamos en 2 días hábiles. El envío normal tarda de 3 a 5 días; el rápido se elige al pagar.</p>;
  if (breve) return <Disclosure titulo="Detalles del envío" icono={<Icono de="bolsa" />} className="w-full max-w-72">{envio}</Disclosure>;
  return (
    <div className="flex w-full max-w-lg flex-col gap-4 self-start">
      <Disclosure nivel={2} titulo="Ver la carta en tu celular" icono={<Icono de="qr" />}>
        <div className="flex flex-col items-center gap-4 text-center">
          <p className="max-w-xs text-balance">Escanea este código con la cámara para abrir la carta.</p>
          <svg viewBox="-4 -4 33 33" role="img" aria-label="Código QR de la carta" shapeRendering="crispEdges" className="size-56 max-w-full rounded-[16px] bg-white text-black"><path fill="currentColor" d={QR} /></svg>
          <p>También puedes pedirla en el mostrador.</p>
          <BotonElegido icono={<Icono de="descargar" />}>Descargar la carta</BotonElegido>
        </div>
      </Disclosure>
      <Disclosure nivel={2} titulo="Detalles del envío" icono={<Icono de="bolsa" />}>{envio}</Disclosure>
      <Disclosure nivel={2} titulo="Cambios y devoluciones" icono={<Icono de="deshacer" />} disabled>Próximamente.</Disclosure>
    </div>
  );
}

export const DEMOS: Record<TipoId, ComponentType<Demo>> = { boton: DemoBoton, "campo-fecha": DemoFecha, "campo-rango": DemoRango, calendario: DemoCalendario, "campo-busqueda": DemoBusqueda, casilla: DemoCasilla, "grupo-casillas": DemoGrupoCasillas, "grupo-opciones": DemoGrupoOpciones, tabla: DemoTabla, horario: DemoHorario, menu: DemoMenu, dialogo: DemoDialogo, formulario: DemoFormulario, resumen: DemoResumen, grafico: DemoGrafico, caja: DemoCaja, disclosure: DemoDisclosure, pestanas: DemoPestanas, perfil: DemoPerfil, portada: DemoPortada, servicios: DemoServicios, precios: DemoPrecios, visita: DemoVisita };

/* Los que ocupan todo el ancho de la página. Sus miniaturas se dibujan a
   tamaño de PC y se encogen. */
export const ES_ANCHO: Partial<Record<TipoId, true>> = { tabla: true, horario: true, menu: true, dialogo: true, formulario: true, resumen: true, grafico: true, caja: true, pestanas: true, perfil: true, portada: true, servicios: true, precios: true, visita: true };

export function Miniatura({ tipo, diseno, ancho = 960, escala }: { tipo: TipoId; diseno: string; ancho?: number; escala: number }) {
  const Demo = DEMOS[tipo];
  return <div style={{ width: ancho, zoom: escala }} className="shrink-0 p-4"><Demo diseno={diseno} breve /></div>;
}

function DemoSeleccion() {
  const [value, setValue] = useState("tarde");
  return <Seleccion etiqueta="Turno" value={value} onChange={setValue} opciones={[{ valor: "manana", texto: "Mañana" }, { valor: "tarde", texto: "Tarde" }, { valor: "noche", texto: "Noche" }]} className="w-full max-w-sm" />;
}

export const DEMOS_APOYO: Record<ApoyoId, ComponentType<{ breve?: boolean }>> = {
  "campo-texto": ({ breve }) => (
    <div className={cx("flex w-full max-w-sm flex-col gap-5")}>
      <CampoTexto etiqueta="Buscar producto" type="search" placeholder="Nombre o código" icono={<Icono de="buscar" />} />
      {!breve && <CampoTexto etiqueta="Contraseña" type="password" defaultValue="natacion" icono={<Icono de="candado" />} ayuda="Mínimo 8 caracteres." />}
      {!breve && <CampoTexto etiqueta="Correo" type="email" defaultValue="ana@correo" icono={<Icono de="correo" />} error="Falta la terminación, como .com" />}
    </div>
  ),
  "area-texto": () => <AreaTexto etiqueta="Notas" placeholder="Alergias, lesiones, celebraciones..." className="w-full max-w-sm" />,
  seleccion: DemoSeleccion,
  ranking: function DemoRanking({ breve }) {
    const semana = useSemana();
    return semana && <div className="w-full max-w-md"><Ranking titulo="Lo más vendido" filas={semana.ranking.slice(0, breve ? 3 : 5)} formato={dineroEntero} /></div>;
  },
  filtros: function DemoFiltros() {
    const [valor, setValor] = useState("todos");
    return <Filtros etiqueta="Cuenta" valor={valor} onChange={setValor} opciones={[{ id: "todos", texto: "Todos", cuantos: 11 }, { id: "deben", texto: "Deben", cuantos: 3 }, { id: "al-dia", texto: "Al día", cuantos: 8 }]} className="max-w-full" />;
  },
  historial: ({ breve }) => <div className="w-full max-w-md"><Historial grupos={breve ? EVENTOS.slice(0, 1) : EVENTOS} /></div>,
  estado: () => (
    <div className="flex flex-wrap justify-center gap-2">
      <Estado tono="exito">Pagado</Estado>
      <Estado tono="aviso">Pendiente</Estado>
      <Estado tono="peligro">Agotado</Estado>
      <Estado tono="info">En camino</Estado>
      <Estado>Borrador</Estado>
    </div>
  ),
};
