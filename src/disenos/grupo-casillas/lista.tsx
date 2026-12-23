"use client";
import { Casilla } from "@/components/ui/casilla";
import { MarcoGrupo, useGrupoCasillas } from "@/components/ui/partes-grupo-casillas";
import type { GrupoCasillasProps } from "@/components/ui/tipos";
import { cx } from "@/lib/cx";

/* Lista: una casilla debajo de otra, con el diseño de casilla del estilo. */
export function GrupoCasillas(props: GrupoCasillasProps) {
  const { opciones, todas, name, disabled, required, error } = props;
  const grupo = useGrupoCasillas(props);
  return (
    <MarcoGrupo {...props} marco={grupo.marco}>
      {todas && (
        <Casilla checked={grupo.todas.checked} parcial={grupo.todas.parcial} disabled={grupo.todas.disabled} onChange={grupo.todas.alternar}>{todas}</Casilla>
      )}
      <div className={cx("flex flex-col gap-1", todas && "-mt-1 pl-9")}>
        {opciones.map((o) => (
          <Casilla
            key={o.valor}
            name={name}
            value={o.valor}
            checked={grupo.marcada(o.valor)}
            disabled={disabled || o.disabled}
            required={required && grupo.vacio}
            aria-invalid={error ? true : undefined}
            ayuda={o.ayuda}
            onChange={(e) => grupo.alternar(o.valor, e.target.checked)}
          >
            {o.texto}
          </Casilla>
        ))}
      </div>
    </MarcoGrupo>
  );
}
