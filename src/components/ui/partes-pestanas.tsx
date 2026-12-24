"use client";
import { Tab, TabList, TabPanel, Tabs } from "react-aria-components";
import type { PestanasProps } from "@/components/ui/tipos";
import { cx } from "@/lib/cx";

export type ClasesPestanas = { lista: string; pestana: string; cuantos: string; panel: string };

/* Lo que hacen todas las pestañas: flechas del teclado, y deslizarse si no entran. */
export function BasePestanas({ etiqueta, pestanas, activa, onChange, clases }: PestanasProps & { clases: ClasesPestanas }) {
  return (
    <Tabs selectedKey={activa} onSelectionChange={(k) => onChange?.(String(k))} className="flex min-w-0 flex-col font-texto text-texto">
      <TabList aria-label={etiqueta} className={cx("flex overflow-x-auto [scrollbar-width:none]", clases.lista)}>
        {pestanas.map((p) => (
          <Tab key={p.id} id={p.id} className={cx("flex h-11 shrink-0 cursor-pointer items-center gap-2 font-semibold whitespace-nowrap outline-none data-focus-visible:outline-2 data-focus-visible:-outline-offset-2 data-focus-visible:outline-primario-texto", clases.pestana)}>
            {p.icono}
            {p.texto}
            {!!p.cuantos && <span className={cx("grid h-5 min-w-5 place-items-center rounded-full px-1.5 text-xs font-bold tabular-nums", clases.cuantos)}>{p.cuantos}</span>}
          </Tab>
        ))}
      </TabList>
      {pestanas.map((p) => (
        <TabPanel key={p.id} id={p.id} className={cx("min-w-0 rounded-[min(var(--radio),8px)] outline-none data-focus-visible:outline-2 data-focus-visible:outline-offset-4 data-focus-visible:outline-primario-texto", clases.panel)}>{p.contenido}</TabPanel>
      ))}
    </Tabs>
  );
}
