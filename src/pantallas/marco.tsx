"use client";
import { Icono } from "@/components/ui/iconos";
import { Menu } from "@/components/ui/menu";
import type { ItemMenu, MenuProps } from "@/components/ui/tipos";

/* El menú que rodea a todas las pantallas del sistema. En tu proyecto va en el
   layout.tsx de esa sección; cambia aquí los nombres y las direcciones. */
const icono = "size-5.5";
export const SECCIONES: ItemMenu[] = [
  { id: "panel", texto: "Inicio", href: "/inicio", icono: <Icono de="inicio" className={icono} /> },
  { id: "lista", texto: "Reservas", href: "/reservas", icono: <Icono de="lista" className={icono} /> },
  { id: "horario", texto: "Horario", href: "/horario", icono: <Icono de="reloj" className={icono} /> },
  { id: "clientes", texto: "Clientes", href: "/clientes", icono: <Icono de="personas" className={icono} /> },
  { id: "caja", texto: "Caja", href: "/caja", icono: <Icono de="caja" className={icono} /> },
];

/** `avisos`: cuántas cosas hay por revisar en cada sección, por su id. */
export function Marco({ avisos = {}, ...menu }: Omit<MenuProps, "items"> & { avisos?: Record<string, number> }) {
  return <Menu {...menu} items={SECCIONES.map((s) => ({ ...s, avisos: avisos[s.id] }))} />;
}
