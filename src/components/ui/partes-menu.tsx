"use client";
import Link from "next/link";
import { type ReactNode, useId, useState } from "react";
import { Button, Dialog, DialogTrigger, Heading, Modal, ModalOverlay, Popover } from "react-aria-components";
import { Avatar, iniciales } from "@/components/ui/avatar";
import { Boton } from "@/components/ui/boton";
import { CampoBusqueda } from "@/components/ui/campo-busqueda";
import { Icono } from "@/components/ui/iconos";
import type { ItemMenu, MenuProps } from "@/components/ui/tipos";
import { cx } from "@/lib/cx";
import { useRecordado } from "@/lib/use-recordado";

export function Avisos({ cuantos, className }: { cuantos?: number; className?: string }) {
  if (!cuantos) return null;
  return (
    <span className={cx("grid h-5 min-w-5 place-items-center rounded-full bg-acento px-1.5 text-xs font-bold text-sobre-acento", className)}>
      {cuantos}
      <span className="sr-only"> por revisar</span>
    </span>
  );
}

/** Si el menú está oculto (solo íconos). Se recuerda para la próxima visita. */
export function usePlegado(clave = "menu") {
  const [valor, cambiar] = useRecordado(`${clave}:oculto`, "no");
  return [valor === "si", (plegado: boolean) => cambiar(plegado ? "si" : "no")] as const;
}

export function BotonPlegar({ plegado, alCambiar, className }: { plegado: boolean; alCambiar: (plegado: boolean) => void; className?: string }) {
  const texto = plegado ? "Mostrar menú" : "Ocultar menú";
  return (
    <button type="button" aria-label={texto} title={texto} onClick={() => alCambiar(!plegado)} className={cx("foco grid size-11 shrink-0 cursor-pointer place-items-center rounded-control text-texto-suave hover:bg-superficie-2 hover:text-texto", className)}>
      <Icono de={plegado ? "menu-mostrar" : "menu-ocultar"} className="size-5.5" />
    </button>
  );
}

type Enlaces = {
  items: ItemMenu[];
  activo: string;
  alIr?: () => void;
  /** Solo los íconos. */
  plegado?: boolean;
  /** Para volver a mostrar el menú al tocar una sección con páginas adentro. */
  alDesplegar?: () => void;
  /** La elegida, llena con el color de la marca. */
  lleno?: boolean;
};

/* Enlaces uno debajo del otro, con ícono: barra lateral y cajón. Las secciones
   con páginas adentro se abren y se cierran con un clic. */
export function EnlacesVerticales({ items, activo, alIr, plegado = false, alDesplegar, lleno }: Enlaces) {
  const id = useId();
  const [cambiadas, setCambiadas] = useState<Record<string, boolean>>({});
  const elegida = lleno
    ? "text-texto aria-[current=page]:bg-primario aria-[current=page]:text-sobre-primario"
    : "text-texto-suave hover:text-texto aria-[current=page]:bg-primario-suave aria-[current=page]:text-primario-texto";
  const fila = cx("foco relative flex min-h-11 w-full cursor-pointer items-center gap-3 rounded-control text-left text-[0.9375rem] font-medium hover:bg-superficie-2 aria-[current=page]:font-semibold", elegida, plegado ? "justify-center" : "px-3");

  return (
    <ul className="flex flex-col gap-1">
      {items.map((i, n) => {
        const contenido = (
          <>
            <span className="grid shrink-0 place-items-center [&_svg]:size-5.5">{i.icono}</span>
            <span className={plegado ? "sr-only" : "min-w-0 flex-1 truncate"}>{i.texto}</span>
            <Avisos cuantos={i.avisos} className={plegado ? "absolute top-0.5 right-1.5" : undefined} />
          </>
        );
        const titulo = plegado ? i.texto : undefined;
        if (!i.hijos) {
          return <li key={i.id}><Link href={i.href} title={titulo} onClick={alIr} aria-current={i.id === activo ? "page" : undefined} className={fila}>{contenido}</Link></li>;
        }
        const contiene = i.hijos.some((h) => h.id === activo);
        const abierta = !plegado && (cambiadas[i.id] ?? contiene);
        return (
          <li key={i.id}>
            <button
              type="button"
              title={titulo}
              aria-expanded={abierta}
              aria-controls={`${id}-${n}`}
              onClick={() => {
                setCambiadas((c) => ({ ...c, [i.id]: !abierta }));
                if (plegado) alDesplegar?.();
              }}
              className={cx(fila, contiene && "font-semibold text-primario-texto!", contiene && plegado && "bg-primario-suave")}
            >
              {contenido}
              {!plegado && <Icono de="abajo" className={cx("size-4.5 transition-transform duration-200 motion-reduce:transition-none", abierta && "rotate-180")} />}
            </button>
            <div id={`${id}-${n}`} className={cx("grid transition-[grid-template-rows,visibility] duration-200 motion-reduce:transition-none", abierta ? "grid-rows-[1fr]" : "invisible grid-rows-[0fr]")}>
              <ul className="ml-5.5 flex min-h-0 flex-col gap-0.5 overflow-hidden border-l-2 border-superficie-2 pl-2">
                {i.hijos.map((h) => (
                  <li key={h.id} className="first:pt-1 last:pb-1">
                    <Link href={h.href} onClick={alIr} aria-current={h.id === activo ? "page" : undefined} className={cx("foco flex min-h-9.5 items-center justify-between gap-3 rounded-control px-3 text-[0.9375rem] hover:bg-superficie-2 focus-visible:-outline-offset-2 aria-[current=page]:font-semibold", elegida)}>
                      <span className="min-w-0 truncate">{h.texto}</span>
                      {h.extra}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          </li>
        );
      })}
    </ul>
  );
}

/* El logo en un círculo y el nombre, con la última palabra del color de la marca. */
export function Marca({ marca, lema, logo, plegado }: Pick<MenuProps, "marca" | "lema" | "logo"> & { plegado?: boolean }) {
  const palabras = marca.split(" ");
  const ultima = palabras.length > 1 ? palabras.pop() : null;
  return (
    <span className="flex min-w-0 items-center gap-3 font-texto">
      <span aria-hidden="true" className="grid size-11 shrink-0 place-items-center rounded-full bg-primario font-bold text-sobre-primario [&_svg]:size-6">{logo ?? iniciales(marca)}</span>
      <span className={plegado ? "sr-only" : "min-w-0"}>
        <span className="titulo block truncate text-lg text-texto">{palabras.join(" ")}{ultima && <span className="text-primario-texto"> {ultima}</span>}</span>
        {lema && <span className="block truncate text-[0.8125rem] font-normal text-texto-suave">{lema}</span>}
      </span>
    </span>
  );
}

/* La tarjeta al pie del menú. La imagen solo aparece si sobra alto. */
export function Destacado({ titulo, texto, imagen, accion, alIr }: NonNullable<MenuProps["destacado"]> & { alIr?: () => void }) {
  return (
    <div className="shrink-0 rounded-[min(var(--radio-tarjeta),20px)] bg-primario-suave p-4 whitespace-normal" onClick={(e) => (e.target as Element).closest("a, button") && alIr?.()}>
      {imagen && <div aria-hidden="true" className="mx-auto mb-3 hidden size-24 overflow-hidden rounded-full border-4 border-superficie *:size-full *:object-cover [@container_lado_(min-height:46rem)]:block">{imagen}</div>}
      <p className="font-bold">{titulo}</p>
      <p className="mt-1 mb-3.5 text-sm text-pretty">{texto}</p>
      <Boton tamano="sm" href={accion.href} onClick={accion.onClick}>{accion.texto}</Boton>
    </div>
  );
}

export function Usuario({ nombre, alSalir, conNombre }: { nombre: string; alSalir?: () => void; conNombre?: boolean }) {
  return (
    <div className="flex min-w-0 items-center gap-2.5">
      <Avatar nombre={nombre} className="size-9 bg-acento text-sm text-sobre-acento" />
      <span className={conNombre ? "min-w-0 flex-1 truncate text-sm font-semibold" : "sr-only"}>{nombre}</span>
      {alSalir && (
        <button type="button" onClick={alSalir} aria-label="Cerrar sesión" className="foco grid size-10 shrink-0 cursor-pointer place-items-center rounded-control text-texto-suave hover:bg-superficie-2 hover:text-texto">
          <Icono de="salir" />
        </button>
      )}
    </div>
  );
}

/* Un botón que abre una lista corta debajo de él. */
export function Desplegable({ boton, etiqueta, className, children }: { boton: ReactNode; etiqueta: string; className?: string; children: (cerrar: () => void) => ReactNode }) {
  return (
    <DialogTrigger>
      <Button className={cx("foco cursor-pointer rounded-control", className)}>{boton}</Button>
      <Popover placement="bottom end" offset={6} className="borde max-w-[calc(100vw-2rem)] min-w-48 rounded-[min(var(--radio),16px)] bg-superficie p-1.5 font-texto text-texto shadow-flotante outline-none">
        <Dialog aria-label={etiqueta} className="outline-none">{({ close }) => children(close)}</Dialog>
      </Popover>
    </DialogTrigger>
  );
}
export const claseDesplegable = "foco flex min-h-11 w-full cursor-pointer items-center gap-3 rounded-[min(calc(var(--radio)-4px),12px)] px-3 py-2 text-left text-[0.9375rem] font-medium hover:bg-superficie-2 [&_svg]:size-5 [&_svg]:shrink-0";

export function Notificaciones({ lista }: { lista: NonNullable<MenuProps["notificaciones"]> }) {
  return (
    <Desplegable
      etiqueta="Notificaciones"
      className="relative grid size-11 shrink-0 place-items-center text-texto hover:bg-superficie-2"
      boton={
        <>
          <Icono de="campana" className="size-6" />
          <span className="sr-only">Notificaciones</span>
          <Avisos cuantos={lista.length} className="absolute -top-0.5 -right-0.5 bg-primario! text-sobre-primario!" />
        </>
      }
    >
      {(cerrar) =>
        lista.length ? (
          <ul className="w-72 max-w-full">
            {lista.map((n) => <li key={n.id}><Link href={n.href} onClick={cerrar} className={claseDesplegable}>{n.icono && <span className="text-primario-texto">{n.icono}</span>}<span className="min-w-0">{n.texto}</span></Link></li>)}
          </ul>
        ) : (
          <p className="px-4 py-6 text-center text-texto-suave">No hay nada por revisar.</p>
        )
      }
    </Desplegable>
  );
}

export function Cuenta({ usuario, cargo, alSalir }: Pick<MenuProps, "usuario" | "cargo" | "alSalir">) {
  const quien = (
    <span className="flex items-center gap-3 text-left">
      <Avatar nombre={usuario} className="size-10 bg-primario-suave text-sm text-primario-texto" />
      <span className="sr-only leading-tight @5xl:not-sr-only">
        <span className="block text-[0.9375rem] font-semibold whitespace-nowrap">{usuario}</span>
        {cargo && <span className="block text-[0.8125rem] whitespace-nowrap text-texto-suave">{cargo}</span>}
      </span>
    </span>
  );
  if (!alSalir) return quien;
  return (
    <Desplegable etiqueta="Tu cuenta" className="flex min-h-11 shrink-0 items-center gap-2 px-1.5 hover:bg-superficie-2" boton={<>{quien}<Icono de="abajo" className="size-4.5 text-texto-suave" /></>}>
      {(cerrar) => <button type="button" onClick={() => { cerrar(); alSalir(); }} className={claseDesplegable}><Icono de="salir" /> Cerrar sesión</button>}
    </Desplegable>
  );
}

export function BuscarEnTodo({ placeholder, alBuscar, alIr, className }: NonNullable<MenuProps["busqueda"]> & { alIr?: () => void; className?: string }) {
  const [texto, setTexto] = useState("");
  return (
    <CampoBusqueda
      etiqueta={placeholder}
      etiquetaOculta
      placeholder={placeholder}
      value={texto}
      onChange={setTexto}
      alBuscar={(buscado) => {
        if (!buscado) return;
        alBuscar(buscado);
        setTexto("");
        alIr?.();
      }}
      className={className}
    />
  );
}

/* Botón de tres líneas que abre un panel desde la izquierda. Para celular. */
export function PanelLateral({ titulo, className, children }: { titulo: ReactNode; className?: string; children: (cerrar: () => void) => ReactNode }) {
  const [abierto, setAbierto] = useState(false);
  return (
    <>
      <Button aria-label="Abrir menú" onPress={() => setAbierto(true)} className={cx("foco -ml-2 grid size-11 shrink-0 cursor-pointer place-items-center rounded-control text-texto hover:bg-superficie-2", className)}>
        <Icono de="menu" className="size-6" />
      </Button>
      <ModalOverlay isOpen={abierto} onOpenChange={setAbierto} isDismissable className="fixed inset-0 z-50 flex bg-black/50 transition-opacity duration-200 data-entering:opacity-0 data-exiting:opacity-0 motion-reduce:transition-none">
        <Modal className="h-full w-[min(19rem,85vw)] transition-transform duration-200 data-entering:-translate-x-full data-exiting:-translate-x-full motion-reduce:transition-none">
          <Dialog className="flex h-full flex-col gap-5 overflow-y-auto bg-superficie p-4 font-texto text-texto outline-none">
            <div className="flex items-center justify-between gap-3 pl-1">
              <Heading slot="title" className="titulo min-w-0 truncate text-xl">{titulo}</Heading>
              <Button slot="close" aria-label="Cerrar menú" className="foco grid size-11 shrink-0 cursor-pointer place-items-center rounded-control text-texto-suave hover:bg-superficie-2"><Icono de="cerrar" /></Button>
            </div>
            {children(() => setAbierto(false))}
          </Dialog>
        </Modal>
      </ModalOverlay>
    </>
  );
}

export function Cajon({ marca, items, activo, usuario, alSalir, className }: Omit<MenuProps, "children"> & { className?: string }) {
  return (
    <PanelLateral titulo={<span className="pl-2">{marca}</span>} className={className}>
      {(cerrar) => (
        <>
          <nav aria-label="Principal" className="flex-1"><EnlacesVerticales items={items} activo={activo} alIr={cerrar} /></nav>
          <Usuario nombre={usuario} alSalir={alSalir} conNombre />
        </>
      )}
    </PanelLateral>
  );
}
