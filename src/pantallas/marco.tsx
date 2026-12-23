"use client";
import type { ReactNode } from "react";
import { Icono } from "@/components/ui/iconos";
import { Menu } from "@/components/ui/menu";
import type { ItemMenu } from "@/components/ui/tipos";

/* El menú que rodea a todas las pantallas del sistema. En tu proyecto va en el
   layout.tsx de esa sección; cambia aquí los nombres y las direcciones. */
const icono = "size-5.5";
export const SECCIONES: ItemMenu[] = [
  { id: "inicio", texto: "Inicio", href: "/inicio", icono: <Icono de="inicio" className={icono} /> },
  { id: "lista", texto: "Reservas", href: "/reservas", icono: <Icono de="lista" className={icono} />, avisos: 3 },
  { id: "horario", texto: "Horario", href: "/horario", icono: <Icono de="reloj" className={icono} /> },
  { id: "clientes", texto: "Clientes", href: "/clientes", icono: <Icono de="personas" className={icono} /> },
  { id: "pagos", texto: "Pagos", href: "/pagos", icono: <Icono de="tarjeta" className={icono} /> },
];

export function Marco({ marca, activo, usuario, alSalir, children }: { marca: string; activo: string; usuario: string; alSalir?: () => void; children: ReactNode }) {
  return (
    <Menu marca={marca} items={SECCIONES} activo={activo} usuario={usuario} alSalir={alSalir}>
      {children}
    </Menu>
  );
}
