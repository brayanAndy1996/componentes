"use client";
import Link from "next/link";
import { useState } from "react";
import { Button, Dialog, Heading, Modal, ModalOverlay } from "react-aria-components";
import { Icono } from "@/components/ui/iconos";
import type { ItemMenu, MenuProps } from "@/components/ui/tipos";
import { cx } from "@/lib/cx";

export const iniciales = (nombre: string) => nombre.split(/\s+/).slice(0, 2).map((p) => p[0]).join("").toUpperCase();

export function Avisos({ cuantos, className }: { cuantos?: number; className?: string }) {
  if (!cuantos) return null;
  return (
    <span className={cx("grid h-5 min-w-5 place-items-center rounded-full bg-acento px-1.5 text-xs font-bold text-sobre-acento", className)}>
      {cuantos}
      <span className="sr-only"> por revisar</span>
    </span>
  );
}

/* Enlaces uno debajo del otro, con ícono: barra lateral y cajón. */
export function EnlacesVerticales({ items, activo, alIr }: { items: ItemMenu[]; activo: string; alIr?: () => void }) {
  return (
    <ul className="flex flex-col gap-1">
      {items.map((i) => (
        <li key={i.id}>
          <Link href={i.href} onClick={alIr} aria-current={i.id === activo ? "page" : undefined} className="foco flex min-h-11 items-center gap-3 rounded-control px-3 text-[0.9375rem] font-medium text-texto-suave hover:bg-superficie-2 hover:text-texto aria-[current=page]:bg-primario-suave aria-[current=page]:font-semibold aria-[current=page]:text-primario-texto">
            {i.icono}
            <span className="min-w-0 flex-1 truncate">{i.texto}</span>
            <Avisos cuantos={i.avisos} />
          </Link>
        </li>
      ))}
    </ul>
  );
}

export function Usuario({ nombre, alSalir, conNombre }: { nombre: string; alSalir?: () => void; conNombre?: boolean }) {
  return (
    <div className="flex min-w-0 items-center gap-2.5">
      <span aria-hidden="true" className="grid size-9 shrink-0 place-items-center rounded-full bg-acento text-sm font-bold text-sobre-acento">{iniciales(nombre)}</span>
      <span className={conNombre ? "min-w-0 flex-1 truncate text-sm font-semibold" : "sr-only"}>{nombre}</span>
      {alSalir && (
        <button type="button" onClick={alSalir} aria-label="Cerrar sesión" className="foco grid size-10 shrink-0 cursor-pointer place-items-center rounded-control text-texto-suave hover:bg-superficie-2 hover:text-texto">
          <Icono de="salir" />
        </button>
      )}
    </div>
  );
}

/* Botón de tres líneas que abre el menú desde la izquierda. Para celular. */
export function Cajon({ marca, items, activo, usuario, alSalir, className }: Omit<MenuProps, "children"> & { className?: string }) {
  const [abierto, setAbierto] = useState(false);
  return (
    <>
      <Button aria-label="Abrir menú" onPress={() => setAbierto(true)} className={cx("foco -ml-2 grid size-11 cursor-pointer place-items-center rounded-control text-texto hover:bg-superficie-2", className)}>
        <Icono de="menu" className="size-6" />
      </Button>
      <ModalOverlay isOpen={abierto} onOpenChange={setAbierto} isDismissable className="fixed inset-0 z-50 flex bg-black/50 transition-opacity duration-200 data-entering:opacity-0 data-exiting:opacity-0 motion-reduce:transition-none">
        <Modal className="h-full w-[min(19rem,85vw)] transition-transform duration-200 data-entering:-translate-x-full data-exiting:-translate-x-full motion-reduce:transition-none">
          <Dialog className="flex h-full flex-col gap-5 overflow-y-auto bg-superficie p-4 font-texto text-texto outline-none">
            <div className="flex items-center justify-between gap-3 pl-3">
              <Heading slot="title" className="titulo truncate text-xl">{marca}</Heading>
              <Button slot="close" aria-label="Cerrar menú" className="foco grid size-11 cursor-pointer place-items-center rounded-control text-texto-suave hover:bg-superficie-2"><Icono de="cerrar" /></Button>
            </div>
            <nav aria-label="Principal" className="flex-1"><EnlacesVerticales items={items} activo={activo} alIr={() => setAbierto(false)} /></nav>
            <Usuario nombre={usuario} alSalir={alSalir} conNombre />
          </Dialog>
        </Modal>
      </ModalOverlay>
    </>
  );
}
