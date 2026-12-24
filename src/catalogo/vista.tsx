"use client";
import { type MouseEvent, useEffect, useMemo, useState } from "react";
import { ConElecciones } from "@/catalogo/elecciones";
import { useHoy } from "@/lib/fechas";
import { PantallaAcceso } from "@/pantallas/acceso";
import type { Rango, Venta } from "@/components/ui/tipos";
import { Icono } from "@/components/ui/iconos";
import { dinero, redondear } from "@/lib/dinero";
import { mismoTelefono } from "@/lib/contacto";
import { ultimosDias } from "@/lib/periodo";
import { PantallaCaja } from "@/pantallas/caja";
import { type Movimiento, PantallaCliente } from "@/pantallas/cliente";
import { type Cliente, PantallaClientes } from "@/pantallas/clientes";
import { EJEMPLOS, reservasDeEjemplo, turnosDeEjemplo } from "@/pantallas/datos-ejemplo";
import { clientesDeEjemplo, MUESTRAS } from "@/pantallas/ejemplos-clientes";
import type { DatosReserva } from "@/pantallas/formulario-reserva";
import { MEDIOS, periodoDeEjemplo, PRODUCTOS, ultimasDeEjemplo } from "@/pantallas/ejemplos-ventas";
import { PantallaFormulario } from "@/pantallas/formulario";
import { PantallaHorario, type TurnoDeGrupo } from "@/pantallas/horario";
import { Estante, Mesa, Piscina } from "@/pantallas/ilustraciones";
import { PantallaLista, type Reserva } from "@/pantallas/lista";
import { Marco, SECCIONES } from "@/pantallas/marco";
import { PUBLICOS } from "@/pantallas/ejemplos-publicos";
import { PantallaPublica } from "@/pantallas/publica";
import { PantallaPanel, type VentaReciente } from "@/pantallas/panel";
import { type Estilo, validarEstilo, variablesDe } from "@/temas/estilo";

export type Modo = "claro" | "oscuro";
export const PANTALLAS = { publica: "Página pública", acceso: "Acceso", panel: "Panel", caja: "Caja", lista: "Lista con filtros", clientes: "Clientes", cliente: "Ficha de cliente", horario: "Horario", formulario: "Formulario" } as const;
export type PantallaId = keyof typeof PANTALLAS;
export type Pedido = { pantalla: PantallaId; estilo: Estilo; modo: Modo };

/** La vista avisa con esto al armador que ya puede recibir el estilo. */
export const LISTA = "vista-lista";
/** Y con esto, que se eligió otra pantalla desde su propio menú. */
export type IrA = { irA: PantallaId };

/** Para abrir una vista suelta: /vista#... */
export const enHash = (p: Pedido) => `#${encodeURIComponent(JSON.stringify(p))}`;

function leer(dato: unknown): Pedido | null {
  const d = dato as Partial<Pedido> | null;
  const estilo = validarEstilo(d?.estilo);
  if (!estilo) return null;
  return { estilo, pantalla: d?.pantalla && Object.hasOwn(PANTALLAS, d.pantalla) ? d.pantalla : "acceso", modo: d?.modo === "oscuro" ? "oscuro" : "claro" };
}

/* Una pantalla completa con un estilo. Vive en un iframe del armador, que le
   manda cada cambio por mensaje; así se ve igual que en un proyecto real. */
export function Vista() {
  const [pedido, setPedido] = useState<Pedido | null>(null);

  useEffect(() => {
    try {
      setPedido(leer(JSON.parse(decodeURIComponent(location.hash.slice(1)))));
    } catch {
      /* sin estilo en la dirección: espera el mensaje del armador */
    }
    const oir = (e: MessageEvent) => {
      if (e.source !== window.parent) return;
      const nuevo = leer(e.data);
      if (nuevo) setPedido(nuevo);
    };
    addEventListener("message", oir);
    if (window.parent !== window) window.parent.postMessage(LISTA, location.origin);
    return () => removeEventListener("message", oir);
  }, []);

  useEffect(() => {
    if (!pedido) return;
    const raiz = document.documentElement;
    raiz.dataset.modo = pedido.modo;
    for (const [k, v] of Object.entries(variablesDe(pedido.estilo))) raiz.style.setProperty(k, v);
  }, [pedido]);

  if (!pedido) return null;
  const { pantalla, estilo } = pedido;
  const irA = (destino: PantallaId) => {
    setPedido({ ...pedido, pantalla: destino });
    scrollTo(0, 0);
    if (window.parent !== window) window.parent.postMessage({ irA: destino } satisfies IrA, location.origin);
  };
  return (
    <ConElecciones estilo={estilo}>
      <Sistema key={estilo.negocio} estilo={estilo} pantalla={pantalla} irA={irA} />
    </ConElecciones>
  );
}

const INGRESO = "/ingresar";
const DIBUJOS = { natacion: Piscina, restaurante: Mesa, botica: Estante };

/* El sistema de muestra: su menú y sus datos, que duran mientras no se recargue. */
function Sistema({ estilo, pantalla, irA }: { estilo: Estilo; pantalla: PantallaId; irA: (p: PantallaId) => void }) {
  const hoy = useHoy();
  const { marca, lema, logo, usuario, nombres, servicios, textos, filas, clases } = EJEMPLOS[estilo.negocio];
  const reservas = useGuardados<Reserva>(useMemo(() => (hoy ? reservasDeEjemplo(filas, hoy) : []), [filas, hoy]));
  const turnos = useGuardados<TurnoDeGrupo>(useMemo(() => (hoy ? turnosDeEjemplo(clases, hoy) : []), [clases, hoy]));


  const muestra = useMemo(() => (hoy ? clientesDeEjemplo(estilo.negocio, hoy) : { clientes: [], movimientos: [], visitas: [] }), [estilo.negocio, hoy]);
  const registrados = useGuardados<Omit<Cliente, "debe">>(muestra.clientes);
  const [pagos, setPagos] = useState<(Movimiento & { cliente: string })[]>([]);
  const movimientos = [...muestra.movimientos, ...pagos];
  const [clienteId, setClienteId] = useState("cliente-3");
  const clientes: Cliente[] = registrados.lista.map((c) => ({ ...c, debe: redondear(movimientos.reduce((s, m) => s + (m.cliente === c.id ? m.monto : 0), 0)) }));
  const cliente = clientes.find((c) => c.id === clienteId) ?? clientes[0];
  // Si le cambian el número, sus reservas de antes siguen siendo suyas.
  const telefonos = [cliente?.telefono, muestra.clientes.find((c) => c.id === cliente?.id)?.telefono].filter((t) => t !== undefined);
  const pagar = (id: string, { monto, medio }: { monto: number; medio: string }) =>
    setPagos((p) => [...p, { id: `pago-${p.length + 1}`, cliente: id, fecha: hoy!.toString(), concepto: `Pago con ${MEDIOS.find((m) => m.id === medio)?.nombre.toLowerCase()}`, monto: -monto }]);
  /** Quien reserva por la página pública queda registrado como cliente. */
  const reservarEnLinea = (d: DatosReserva) => {
    reservas.guardar(d);
    if (!clientes.some((c) => mismoTelefono(c.telefono, d.telefono ?? ""))) registrados.guardar({ nombre: d.cliente, telefono: d.telefono ?? "", correo: d.correo, desde: hoy!.toString() });
  };

  const [ventas, setVentas] = useState<(Venta & VentaReciente)[]>([]);
  const cobrar = (v: Venta) => {
    const detalle = v.lineas.map((l) => l.producto.nombre + (l.cantidad > 1 ? ` × ${l.cantidad}` : "")).join(", ");
    const hora = new Date().toLocaleTimeString("es", { hour: "2-digit", minute: "2-digit" });
    const medio = MEDIOS.find((m) => m.id === v.medio)?.nombre ?? "";
    setVentas((x) => [{ ...v, id: `caja-${x.length + 1}`, hora, detalle, medio }, ...x]);
  };
  const vendidas = (id: string) => ventas.flatMap((v) => v.lineas).reduce((s, l) => s + (l.producto.id === id ? l.cantidad : 0), 0);

  const [elegido, setElegido] = useState<Rango | null>(null);
  const rango = elegido ?? (hoy && ultimosDias(hoy.toString(), 7));

  const [busqueda, setBusqueda] = useState("");
  const porConfirmar = reservas.lista.filter((r) => r.estado === "pendiente").length;
  const deudores = clientes.filter((c) => c.debe > 0);
  const agotados = PRODUCTOS[estilo.negocio].filter((p) => p.stock === 0);
  const notificaciones = [
    ...(porConfirmar ? [{ id: "reservas", texto: porConfirmar === 1 ? "1 reserva por confirmar" : `${porConfirmar} reservas por confirmar`, href: "/reservas", icono: <Icono de="calendario" /> }] : []),
    ...(deudores.length ? [{ id: "deudas", texto: `${deudores.length === 1 ? "1 cliente debe" : `${deudores.length} clientes deben`} ${dinero(redondear(deudores.reduce((s, c) => s + c.debe, 0)))}`, href: "/clientes", icono: <Icono de="efectivo" /> }] : []),
    ...agotados.map((p) => ({ id: p.id, texto: `Agotado: ${p.nombre}`, href: "/caja", icono: <Icono de="paquete" /> })),
  ];

  // Los enlaces solo llevan a las pantallas que ya existen.
  const alTocar = (e: MouseEvent) => {
    const direccion = (e.target as Element).closest("a")?.getAttribute("href");
    const ancla = direccion?.match(/^#([\w-]+)$/)?.[1];
    if (ancla) {
      // Lo que va después del # es el estilo de esta vista: baja sin cambiarlo.
      e.preventDefault();
      const destino = document.getElementById(ancla);
      if (destino) scrollTo({ top: destino.getBoundingClientRect().top + scrollY - 64 });
      return;
    }
    if (direccion === "/") {
      e.preventDefault();
      return irA("publica");
    }
    if (direccion === INGRESO) {
      e.preventDefault();
      return irA("acceso");
    }
    const ficha = direccion?.match(/\/clientes\/([\w-]+)$/)?.[1];
    if (ficha) {
      e.preventDefault();
      setClienteId(ficha);
      return irA("cliente");
    }
    const seccion = SECCIONES.find((s) => direccion?.endsWith(s.href));
    if (!seccion) return;
    e.preventDefault();
    setBusqueda("");
    if (Object.hasOwn(PANTALLAS, seccion.id)) irA(seccion.id as PantallaId);
  };

  const Dibujo = DIBUJOS[estilo.negocio];
  if (pantalla === "acceso") return <Acceso estilo={estilo} />;
  if (pantalla === "publica") {
    return (
      <div onClickCapture={alTocar}>
        <PantallaPublica marca={marca} imagen={<Dibujo />} negocio={PUBLICOS[estilo.negocio]} nombres={nombres} opciones={servicios} ingreso={INGRESO} alReservar={reservarEnLinea} />
      </div>
    );
  }
  return (
    <div onClickCapture={alTocar}>
      <Marco marca={marca} activo={{ formulario: "lista", cliente: "clientes" }[pantalla as "cliente"] ?? pantalla} usuario={usuario} alSalir={() => irA("acceso")}
        lema={lema}
        logo={<Icono de={logo} />}
        cargo="Administración"
        avisos={{ lista: porConfirmar }}
        notificaciones={notificaciones}
        busqueda={{ placeholder: "Buscar un cliente", alBuscar: (texto) => { setBusqueda(texto); irA("clientes"); } }}
        destacado={{ titulo: "Tu página pública", texto: "Mírala como la ven tus clientes.", accion: { texto: "Ver página", href: "/" }, imagen: <Dibujo /> }}
      >
        {pantalla === "panel" && hoy && rango && (
          <PantallaPanel rango={rango} onRango={setElegido} periodo={periodoDeEjemplo(estilo.negocio, rango, hoy, ventas.map((v) => v.total))} hoy={hoy.toString()} min={hoy.subtract({ years: 1 }).toString()} ultimas={[...ventas, ...ultimasDeEjemplo(estilo.negocio)]} alAbrirCaja={() => irA("caja")} />
        )}
        {pantalla === "caja" && (
          <PantallaCaja
            productos={PRODUCTOS[estilo.negocio].map((p) => (p.stock === undefined ? p : { ...p, stock: p.stock - vendidas(p.id) }))}
            medios={MEDIOS}
            turno={{ ventas: ventas.length, total: redondear(ventas.reduce((s, v) => s + v.total, 0)) }}
            onCobrar={cobrar}
          />
        )}
        {pantalla === "lista" && (
          <PantallaLista nombres={nombres} servicios={servicios} reservas={reservas.lista} alGuardar={reservas.guardar} alCambiarEstado={(ids, estado) => ids.forEach((id) => reservas.guardar({ estado }, id))} />
        )}
        {pantalla === "clientes" && (
          <PantallaClientes key={busqueda} busqueda={busqueda} marca={marca} clientes={clientes} grupo={MUESTRAS[estilo.negocio].grupo} medios={MEDIOS} alPagar={pagar} alGuardar={(datos) => registrados.guardar({ ...datos, desde: hoy!.toString() })} />
        )}
        {pantalla === "cliente" && cliente && (
          <PantallaCliente
            key={cliente.id}
            marca={marca}
            cliente={cliente}
            reservas={[...reservas.lista, ...muestra.visitas].filter((r) => telefonos.some((t) => mismoTelefono(r.telefono ?? "", t)))}
            movimientos={movimientos.filter((m) => m.cliente === cliente.id)}
            grupo={MUESTRAS[estilo.negocio].grupo}
            existentes={clientes}
            medios={MEDIOS}
            nombres={nombres}
            servicios={servicios}
            alGuardar={(datos) => registrados.guardar(datos, cliente.id)}
            alReservar={(datos) => reservas.guardar(datos)}
            alPagar={pagar}
          />
        )}
        {pantalla === "horario" && (
          <PantallaHorario textos={textos} turnos={turnos.lista} alGuardar={(datos, id) => turnos.guardar({ ...datos, color: turnos.lista.find((t) => t.grupo === datos.grupo)?.color }, id)} />
        )}
        {pantalla === "formulario" && (
          <PantallaFormulario
            descripcion="Al guardar, la verás en la lista de reservas."
            nombres={nombres}
            servicios={servicios}
            alCancelar={() => irA("lista")}
            alGuardar={(datos) => {
              reservas.guardar(datos);
              irA("lista");
            }}
          />
        )}
      </Marco>
    </div>
  );
}

/* Una lista en memoria que hace las veces de base de datos. */
function useGuardados<T extends { id: string }>(iniciales: T[]) {
  const [cambios, setCambios] = useState<Record<string, Partial<T>>>({});
  const [nuevos, setNuevos] = useState<T[]>([]);
  const lista = useMemo(() => [...nuevos, ...iniciales].map((x) => ({ ...x, ...cambios[x.id] })), [iniciales, nuevos, cambios]);
  const guardar = (datos: Partial<T>, id?: string) => {
    if (id) setCambios((c) => ({ ...c, [id]: { ...c[id], ...datos } }));
    else setNuevos((n) => [{ ...datos, id: `nuevo-${n.length + 1}` } as T, ...n]);
  };
  return { lista, guardar };
}

function Acceso({ estilo }: { estilo: Estilo }) {
  const Dibujo = DIBUJOS[estilo.negocio];
  return (
    <PantallaAcceso
      marca={EJEMPLOS[estilo.negocio].marca}
      imagen={<Dibujo />}
      alEntrar={async () => {
        await new Promise((r) => setTimeout(r, 900));
        return "Esta es una pantalla de muestra: aquí conectarás tu inicio de sesión.";
      }}
    />
  );
}
