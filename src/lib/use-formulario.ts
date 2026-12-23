"use client";
import { type FormEvent, useRef, useState } from "react";
import { flushSync } from "react-dom";
import type { FormularioProps, SeccionFormulario } from "@/components/ui/tipos";

/* Revisar, enviar y llevar el foco al primer error: igual en todos los diseños. */
export function useFormulario({ secciones, onSubmit }: Pick<FormularioProps, "secciones" | "onSubmit">) {
  const formulario = useRef<HTMLFormElement>(null);
  const [enviando, setEnviando] = useState(false);

  /** Revisa las secciones y devuelve la posición de la primera con errores, o -1. */
  function revisar(cuales: SeccionFormulario[] = secciones) {
    let conError = -1;
    // Dibuja los errores de inmediato, para poder llevar el foco al primero.
    flushSync(() => {
      const bien = cuales.map((s) => s.validar?.() ?? true); // todas, para mostrar todos los errores
      conError = bien.indexOf(false);
    });
    return conError;
  }

  function enfocarError() {
    const campo = formulario.current?.querySelector<HTMLElement>('[aria-invalid="true"]:not([role="group"]), [data-invalid] :is(button, input, [tabindex="0"])');
    campo?.focus();
  }

  async function enviar(e: FormEvent, alFallar?: (posicion: number) => void) {
    e.preventDefault();
    e.stopPropagation(); // un formulario dentro de un diálogo no debe enviar al de afuera
    if (enviando) return;
    const conError = revisar();
    if (conError >= 0) {
      if (alFallar) flushSync(() => alFallar(conError));
      return enfocarError();
    }
    setEnviando(true);
    try {
      await onSubmit();
    } finally {
      setEnviando(false);
    }
  }

  return { formulario, enviando, revisar, enfocarError, enviar };
}
