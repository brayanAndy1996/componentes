"use client";
import { type FormEvent, type ReactNode, useState } from "react";
import { Boton } from "@/components/ui/boton";
import { CampoTexto } from "@/components/ui/campo-texto";
import { Casilla } from "@/components/ui/casilla";
import { Icono } from "@/components/ui/iconos";

type Props = {
  marca: string;
  /** Imagen o dibujo del lado; en celular queda arriba. */
  imagen?: ReactNode;
  /** Comprueba los datos. Devuelve un mensaje si no se pudo entrar. */
  alEntrar: (datos: { correo: string; clave: string; recordar: boolean }) => Promise<string | void>;
};

export function PantallaAcceso({ marca, imagen, alEntrar }: Props) {
  const [errores, setErrores] = useState<{ correo?: string; clave?: string; general?: string }>({});
  const [entrando, setEntrando] = useState(false);

  async function enviar(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const datos = new FormData(e.currentTarget);
    const correo = String(datos.get("correo")).trim();
    const clave = String(datos.get("clave"));
    const faltan = {
      correo: /^\S+@\S+\.\S+$/.test(correo) ? undefined : "Escribe un correo válido, como ana@correo.com.",
      clave: clave ? undefined : "Escribe tu contraseña.",
    };
    setErrores(faltan);
    if (faltan.correo || faltan.clave) return;
    setEntrando(true);
    const problema = await alEntrar({ correo, clave, recordar: datos.has("recordar") });
    setEntrando(false);
    if (problema) setErrores({ general: problema });
  }

  return (
    <main className="grid min-h-dvh bg-fondo font-texto text-texto max-md:grid-rows-[13rem_1fr] md:grid-cols-2">
      <div className="relative overflow-hidden bg-primario *:absolute *:inset-0 *:size-full">{imagen}</div>
      <div className="flex items-start justify-center px-5 py-10 md:items-center md:px-10">
        <form noValidate onSubmit={enviar} className="flex w-full max-w-sm flex-col gap-5">
          <p className="titulo text-xl text-primario-texto">{marca}</p>
          <div className="mb-2 flex flex-col gap-2">
            <h1 className="titulo text-[calc(2.25rem*var(--escala-titulo))]">Entra a tu cuenta</h1>
            <p className="text-texto-suave">Usa el correo con el que te registraste.</p>
          </div>
          {errores.general && <p role="alert" className="rounded-control bg-peligro-suave px-4 py-3 text-sm font-medium text-peligro">{errores.general}</p>}
          <CampoTexto etiqueta="Correo" name="correo" type="email" autoComplete="email" placeholder="ana@correo.com" icono={<Icono de="correo" />} error={errores.correo} />
          <CampoTexto etiqueta="Contraseña" name="clave" type="password" autoComplete="current-password" icono={<Icono de="candado" />} error={errores.clave} />
          <div className="flex flex-wrap items-center justify-between gap-x-4">
            <Casilla name="recordar" defaultChecked>Recordarme</Casilla>
            <a href="#recuperar" className="foco rounded-sm py-2 text-sm font-semibold text-primario-texto underline-offset-4 hover:underline">Olvidé mi contraseña</a>
          </div>
          <Boton type="submit" tamano="lg" completo cargando={entrando}>{entrando ? "Entrando" : "Entrar"}</Boton>
        </form>
      </div>
    </main>
  );
}
