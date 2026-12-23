"use client";
import { useState } from "react";
import { Icono } from "@/components/ui/iconos";
import { cx } from "@/lib/cx";

export function Copiar({ texto, className }: { texto: string; className?: string }) {
  const [estado, setEstado] = useState<"" | "Copiado" | "No se pudo copiar">("");
  return (
    <button
      type="button"
      onClick={async () => {
        const listo = await navigator.clipboard.writeText(texto).then(() => true, () => false);
        setEstado(listo ? "Copiado" : "No se pudo copiar");
        setTimeout(() => setEstado(""), 2000);
      }}
      className={cx("borde foco inline-flex h-9 shrink-0 cursor-pointer items-center gap-1.5 rounded-control bg-superficie px-3 text-sm font-semibold text-texto hover:bg-superficie-2", className)}
    >
      <Icono de={estado === "Copiado" ? "check" : "copiar"} className="size-4" />
      <span aria-live="polite">{estado || "Copiar"}</span>
    </button>
  );
}

export function Codigo({ texto, titulo }: { texto: string; titulo: string }) {
  return (
    <figure className="borde overflow-hidden rounded-[16px] bg-superficie">
      <figcaption className="borde-b flex items-center justify-between gap-3 py-2 pl-4 pr-2 text-sm font-medium text-texto-suave">
        <span className="truncate">{titulo}</span>
        <Copiar texto={texto} />
      </figcaption>
      <pre tabIndex={0} className="foco max-h-96 overflow-auto p-4 font-mono text-[0.8125rem] leading-relaxed"><code>{texto}</code></pre>
    </figure>
  );
}
