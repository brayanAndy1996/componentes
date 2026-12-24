"use client";
import { useDeferredValue, useMemo, useRef, useState } from "react";
import { useBorrador } from "@/catalogo/borrador";
import { ConEstilo } from "@/catalogo/con-estilo";
import { Conmutador } from "@/catalogo/grilla";
import { Boton } from "@/components/ui/boton";
import { CampoTexto } from "@/components/ui/campo-texto";
import { Icono, type IconoId, JUEGOS_DIBUJADOS } from "@/components/ui/iconos";
import { buscarIconos } from "@/iconos/buscar";
import type { Icono as Linea } from "@/iconos/linea";
import { type JuegoId, JUEGOS, TEMAS } from "@/iconos/lista";

const TAMANOS = { "16": "size-4", "20": "size-5", "24": "size-6", "32": "size-8" } as const;
type Tamano = keyof typeof TAMANOS;
const codigo = (nombre: string) => `<Icono de="${nombre}" />`;

export function PaginaIconos() {
  const [texto, setTexto] = useState("");
  // Cambiar de juego aquí lo cambia en el estilo que se está armando.
  const { estilo: { iconos: juego }, cambiar } = useBorrador();
  const [tamano, setTamano] = useState<Tamano>("24");
  const [elegido, setElegido] = useState<IconoId>("piscina");
  const [aviso, setAviso] = useState<{ nombre: string; listo: boolean } | null>(null);
  const reloj = useRef<ReturnType<typeof setTimeout>>(undefined);
  const buscado = useDeferredValue(texto);
  const temas = useMemo(() => {
    const encontrados = buscarIconos(buscado);
    return Object.entries(TEMAS)
      .map(([id, t]) => ({ id, nombre: t.nombre, iconos: (Object.keys(t.iconos) as IconoId[]).filter((n) => encontrados.has(n)) }))
      .filter((t) => t.iconos.length);
  }, [buscado]);
  const cuantos = temas.reduce((n, t) => n + t.iconos.length, 0);
  const Dibujo = JUEGOS_DIBUJADOS[juego].Icono;

  const copiar = async (nombre: IconoId) => {
    setElegido(nombre);
    const listo = await navigator.clipboard.writeText(codigo(nombre)).then(() => true, () => false);
    setAviso({ nombre, listo });
    clearTimeout(reloj.current);
    reloj.current = setTimeout(() => setAviso(null), 2000);
  };

  return (
    <div className="flex flex-col gap-6">
      <div className="flex flex-wrap items-end gap-x-5 gap-y-4">
        <CampoTexto etiqueta="Buscar ícono" type="search" placeholder="Por ejemplo: pastilla, delivery, reserva" icono={<Icono de="buscar" />} value={texto} onChange={(e) => setTexto(e.target.value)} className="flex-[1_1_18rem]" />
        <div><Conmutador etiqueta="Juego de íconos" valor={juego} alCambiar={(iconos) => cambiar({ iconos })} opciones={Object.entries(JUEGOS).map(([id, j]) => [id as JuegoId, j.nombre] as const)} /></div>
        <div><Conmutador etiqueta="Tamaño en píxeles" valor={tamano} alCambiar={setTamano} opciones={Object.keys(TAMANOS).map((t) => [t as Tamano, t] as const)} /></div>
      </div>

      <Muestra nombre={elegido} Dibujo={Dibujo} />

      <p aria-live="polite" className="text-sm text-texto-suave">
        {aviso ? (aviso.listo ? `Copiado: ${codigo(aviso.nombre)}` : "No se pudo copiar. Revisa el permiso del navegador.") : cuantos === 1 ? "1 ícono" : `${cuantos} íconos`}
      </p>

      {cuantos ? (
        <ConEstilo className="borde flex flex-col gap-9 rounded-tarjeta p-4 sm:p-6">
          {temas.map((t) => (
            <section key={t.id} aria-labelledby={`tema-${t.id}`}>
              <h2 id={`tema-${t.id}`} className="titulo mb-4 text-2xl">{t.nombre}</h2>
              <ul className="grid grid-cols-[repeat(auto-fill,minmax(6.75rem,1fr))] gap-2">
                {t.iconos.map((n) => {
                  const copiado = aviso?.nombre === n && aviso.listo;
                  return (
                    <li key={n}>
                      <button type="button" aria-label={`Copiar ${n}`} title={codigo(n)} onClick={() => copiar(n)} className="borde foco flex h-26 w-full cursor-pointer flex-col items-center justify-between rounded-control bg-superficie px-1.5 pb-3 pt-2 hover:border-primario-texto hover:text-primario-texto">
                        <span className="grid flex-1 place-items-center"><Dibujo de={n} className={TAMANOS[tamano]} /></span>
                        <span className={`text-center text-[0.8125rem] leading-tight ${copiado ? "font-semibold text-primario-texto" : "text-texto-suave"}`}>{copiado ? "Copiado" : n}</span>
                      </button>
                    </li>
                  );
                })}
              </ul>
            </section>
          ))}
        </ConEstilo>
      ) : (
        <p className="borde rounded-tarjeta bg-superficie p-8 text-center text-texto-suave">Ningún ícono coincide con “{buscado}”. Prueba con otra palabra.</p>
      )}
    </div>
  );
}

/* El último ícono tocado, en todos los tamaños y dentro de otros componentes. */
function Muestra({ nombre, Dibujo }: { nombre: IconoId; Dibujo: typeof Linea }) {
  return (
    <ConEstilo className="borde flex flex-wrap items-end gap-x-10 gap-y-6 rounded-tarjeta p-5 sm:p-6">
      <div role="group" aria-label={`${nombre} en varios tamaños`} className="flex items-end gap-5">
        {([["16", "size-4"], ["20", "size-5"], ["24", "size-6"], ["32", "size-8"], ["48", "size-12"]] as const).map(([px, clase]) => (
          <span key={px} className="flex flex-col items-center gap-2 text-[0.8125rem] text-texto-suave">
            <Dibujo de={nombre} className={`${clase} text-texto`} />
            {px}
          </span>
        ))}
      </div>
      <div className="flex flex-[1_1_20rem] flex-wrap items-end gap-4">
        <Boton icono={<Dibujo de={nombre} />}>Botón</Boton>
        <Boton variante="secundario" icono={<Dibujo de={nombre} />}>Botón</Boton>
        <CampoTexto etiqueta="Campo" placeholder="Con ícono" icono={<Dibujo de={nombre} />} className="flex-[1_1_12rem]" />
      </div>
    </ConEstilo>
  );
}
