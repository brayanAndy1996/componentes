"use client";
import { type ReactNode, useId } from "react";
import { Dialog, Modal, ModalOverlay } from "react-aria-components";
import { Icono } from "@/components/ui/iconos";
import type { DialogoProps } from "@/components/ui/tipos";
import { cx } from "@/lib/cx";

/** Lo que cambia de un diseño a otro: el velo de fondo y la ventana. */
export type ClasesDialogo = { velo: string; ventana: Record<NonNullable<DialogoProps["tamano"]>, string>; asa?: boolean };

/* El velo es el contenedor de medidas: la ventana se adapta a su ancho. */
export const claseVelo = "@container fixed inset-0 z-50 bg-black/55 transition-opacity duration-200 data-entering:opacity-0 data-exiting:opacity-0 motion-reduce:transition-none";
export const claseVentana = "flex min-h-0 flex-col bg-superficie font-texto text-texto shadow-flotante transition-[translate,scale,opacity] duration-200 ease-out motion-reduce:transition-none";

const centrada = `${claseVentana} borde max-h-full w-full overflow-hidden rounded-[min(var(--radio-tarjeta),28px)] data-entering:scale-95 data-entering:opacity-0 data-exiting:scale-95 data-exiting:opacity-0`;
export const CLASES_CENTRADO: ClasesDialogo = {
  velo: `${claseVelo} grid grid-cols-[minmax(0,1fr)] grid-rows-[minmax(0,1fr)] place-items-center p-4`,
  ventana: { sm: `${centrada} max-w-sm`, md: `${centrada} max-w-lg`, lg: `${centrada} max-w-3xl` },
};

/* Lo que un formulario necesita saber para acomodarse dentro del diálogo. */
const claseCuerpo = "min-h-0 flex-1 overflow-y-auto px-6 pt-5 [--pie-alto:1rem] [--pie-fondo:var(--superficie)] [--pie-lado:1.5rem] [--pie-margen:-1.5rem] [--pie-posicion:sticky] [--seccion-borde:0px] [--seccion-espacio:2rem] [--seccion-relleno:0px]";

/* Título, contenido y pie: igual en todos los diseños. */
export function ContenidoDialogo({ ids, titulo, descripcion, children, acciones, onClose, alerta, asa }: Pick<DialogoProps, "titulo" | "descripcion" | "children" | "acciones" | "onClose" | "alerta"> & { ids: { titulo: string; descripcion: string }; asa?: boolean }): ReactNode {
  return (
    <>
      {asa && <span aria-hidden="true" className="mx-auto mt-2.5 -mb-2 h-1.5 w-11 shrink-0 rounded-full bg-[color-mix(in_oklab,var(--texto)_22%,transparent)]" />}
      <header className="flex items-start justify-between gap-4 px-6 pt-6">
        <div className="min-w-0">
          <h2 id={ids.titulo} className="titulo text-2xl">{titulo}</h2>
          {descripcion && <div id={ids.descripcion} className="mt-2 text-[0.9375rem] text-texto-suave">{descripcion}</div>}
        </div>
        {!alerta && (
          <button type="button" onClick={onClose} aria-label="Cerrar" className="foco -mt-1.5 -mr-2.5 grid size-11 shrink-0 cursor-pointer place-items-center rounded-control text-texto-suave hover:bg-superficie-2 hover:text-texto">
            <Icono de="cerrar" />
          </button>
        )}
      </header>
      {children && <div className={cx(claseCuerpo, acciones ? "pb-1" : "pb-6")}>{children}</div>}
      {acciones ? <footer className="flex flex-col-reverse gap-2.5 p-6 @sm:flex-row @sm:justify-end">{acciones}</footer> : !children && <div className="h-6 shrink-0" />}
    </>
  );
}

/* Foco atrapado, Escape, clic afuera y devolver el foco al cerrar. */
export function VentanaDialogo({ clases, open, onClose, alerta, tamano = "md", ...contenido }: DialogoProps & { clases: ClasesDialogo }) {
  const id = useId();
  const ids = { titulo: `${id}-t`, descripcion: `${id}-d` };
  return (
    <ModalOverlay isOpen={open} onOpenChange={(abierto) => !abierto && onClose()} isDismissable={!alerta} className={clases.velo}>
      <Modal className={clases.ventana[tamano]}>
        <Dialog role={alerta ? "alertdialog" : "dialog"} aria-labelledby={ids.titulo} aria-describedby={contenido.descripcion ? ids.descripcion : undefined} className="flex min-h-0 flex-1 flex-col outline-none">
          <ContenidoDialogo {...contenido} ids={ids} onClose={onClose} alerta={alerta} asa={clases.asa} />
        </Dialog>
      </Modal>
    </ModalOverlay>
  );
}
