"use client";
import { guardadoIgual, useBorrador } from "@/catalogo/borrador";
import { Icono } from "@/components/ui/iconos";
import { Seleccion } from "@/components/ui/seleccion";

export function CambiarModo() {
  const { modo, cambiarModo } = useBorrador();
  const oscuro = modo === "oscuro";
  return (
    <button type="button" onClick={() => cambiarModo(oscuro ? "claro" : "oscuro")} aria-label={oscuro ? "Cambiar a modo claro" : "Cambiar a modo oscuro"} className="borde foco grid size-11 shrink-0 cursor-pointer place-items-center rounded-control bg-campo text-texto-suave shadow-control hover:text-texto">
      <Icono de={oscuro ? "sol" : "luna"} />
    </button>
  );
}

const SIN_GUARDAR = "·sin-guardar";

/* Elige con qué estilo guardado se ve todo. */
export function ElegirEstilo({ className, etiquetaOculta = true }: { className?: string; etiquetaOculta?: boolean }) {
  const { guardados, estilo, cambiar } = useBorrador();
  const igual = guardadoIgual(guardados, estilo);
  return (
    <Seleccion
      etiqueta="Estilo"
      etiquetaOculta={etiquetaOculta}
      className={className}
      value={igual?.id ?? SIN_GUARDAR}
      onChange={(id) => {
        const g = guardados.find((x) => x.id === id);
        if (g) cambiar({ marca: undefined, ...g.estilo });
      }}
      opciones={[
        ...guardados.map((g) => ({ valor: g.id, texto: g.estilo.nombre })),
        ...(igual ? [] : [{ valor: SIN_GUARDAR, texto: "Sin guardar" }]),
      ]}
    />
  );
}
