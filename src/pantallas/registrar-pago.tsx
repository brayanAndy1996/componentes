"use client";
import { useState } from "react";
import { CampoTexto } from "@/components/ui/campo-texto";
import { Dialogo } from "@/components/ui/dialogo";
import { Formulario } from "@/components/ui/formulario";
import { GrupoOpciones } from "@/components/ui/grupo-opciones";
import type { MedioPago } from "@/components/ui/tipos";
import { aMonto, dinero, redondear } from "@/lib/dinero";
import type { Cliente } from "@/pantallas/clientes";

export type Pago = { monto: number; medio: string };
type Props = {
  /** Quien paga. Con null, la ventana está cerrada. */
  cliente: Pick<Cliente, "id" | "nombre" | "debe"> | null;
  medios: MedioPago[];
  onClose: () => void;
  alPagar: (clienteId: string, pago: Pago) => void | Promise<void>;
};

export function RegistrarPago({ cliente, medios, onClose, alPagar }: Props) {
  // Mientras se cierra, conserva al último para que no parpadee.
  const [visto, setVisto] = useState(cliente);
  const [vez, setVez] = useState(0);
  if (cliente && cliente !== visto) setVisto(cliente);
  const cerrar = () => {
    onClose();
    setVez(vez + 1);
  };
  return (
    <Dialogo open={!!cliente} onClose={cerrar} tamano="sm" titulo="Registrar pago" descripcion={visto && `${visto.nombre} debe ${dinero(visto.debe)}.`}>
      {visto && <Campos key={`${visto.id}-${vez}`} debe={visto.debe} medios={medios} alCancelar={cerrar} alGuardar={async (pago) => { await alPagar(visto.id, pago); cerrar(); }} />}
    </Dialogo>
  );
}

function Campos({ debe, medios, alCancelar, alGuardar }: { debe: number; medios: MedioPago[]; alCancelar: () => void; alGuardar: (pago: Pago) => Promise<void> }) {
  const [texto, setTexto] = useState(debe.toFixed(2));
  const [medio, setMedio] = useState(medios[0]?.id ?? "");
  const [errorMonto, setErrorMonto] = useState<string>();
  const [error, setError] = useState<string>();
  const monto = aMonto(texto);
  const queda = monto === null ? null : redondear(debe - monto);

  return (
    <Formulario
      etiqueta="Registrar pago"
      enviar="Registrar pago"
      onCancel={alCancelar}
      error={error}
      onSubmit={async () => {
        setError(undefined);
        try {
          await alGuardar({ monto: monto!, medio });
        } catch {
          setError("No se pudo registrar el pago. Intenta de nuevo.");
        }
      }}
      secciones={[
        {
          id: "pago",
          titulo: "Pago",
          validar: () => {
            const problema = !monto ? "Escribe un monto, como 50 o 50.50." : queda! < 0 ? `No puede ser más de lo que debe: ${dinero(debe)}.` : undefined;
            setErrorMonto(problema);
            return !problema;
          },
          campos: (
            <>
              <CampoTexto className="col-span-full" etiqueta="Monto" inputMode="decimal" autoComplete="off" value={texto} onChange={(e) => { setTexto(e.target.value); setErrorMonto(undefined); }} error={errorMonto} ayuda={queda === null || queda < 0 ? undefined : queda === 0 ? "Con este pago queda al día." : `Después de este pago deberá ${dinero(queda)}.`} />
              <GrupoOpciones horizontal className="col-span-full" etiqueta="Medio de pago" value={medio} onChange={setMedio} opciones={medios.map((m) => ({ valor: m.id, texto: m.nombre, icono: m.icono }))} />
            </>
          ),
        },
      ]}
    />
  );
}
