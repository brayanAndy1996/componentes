"use client";
import { Button, Label, ListBox, ListBoxItem, Popover, Select, SelectValue } from "react-aria-components";
import { claseCaja, claseEtiqueta, MensajeCampo } from "@/components/ui/campo";
import { Icono } from "@/components/ui/iconos";
import type { SeleccionProps } from "@/components/ui/tipos";
import { cx } from "@/lib/cx";

export function Seleccion({ etiqueta, etiquetaOculta, opciones, placeholder = "Elige una opción", value, onChange, ayuda, error, name, disabled, className }: SeleccionProps) {
  return (
    <Select value={value || null} onChange={(v) => v !== null && onChange(String(v))} isDisabled={disabled} isInvalid={!!error} name={name} className={cx("flex min-w-0 flex-col gap-1.5 data-disabled:opacity-50", className)}>
      <Label className={etiquetaOculta ? "sr-only" : claseEtiqueta}>{etiqueta}</Label>
      <Button className={cx(claseCaja, "foco cursor-pointer justify-between gap-2 px-3.5 text-left", error && "border-peligro")}>
        <SelectValue className="truncate">{({ selectedText }) => selectedText || <span className="text-texto-suave">{placeholder}</span>}</SelectValue>
        <Icono de="abajo" className="size-4 text-texto-suave" />
      </Button>
      <MensajeCampo ayuda={ayuda} error={error} />
      <Popover offset={6} className="borde min-w-(--trigger-width) rounded-[min(var(--radio),16px)] bg-superficie p-1.5 font-texto text-texto shadow-flotante outline-none">
        <ListBox items={opciones} className="flex max-h-72 flex-col gap-0.5 overflow-auto outline-none">
          {(o: SeleccionProps["opciones"][number]) => (
            <ListBoxItem id={o.valor} textValue={o.texto} className="group flex min-h-10 cursor-pointer items-center justify-between gap-6 rounded-[min(calc(var(--radio)-4px),12px)] px-3 text-[0.9375rem] outline-none data-focused:bg-superficie-2 data-selected:font-semibold">
              {o.texto}
              <Icono de="check" className="size-4 text-primario-texto opacity-0 group-data-selected:opacity-100" />
            </ListBoxItem>
          )}
        </ListBox>
      </Popover>
    </Select>
  );
}
