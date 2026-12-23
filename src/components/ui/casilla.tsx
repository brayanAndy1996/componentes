import type { ComponentProps, ReactNode } from "react";
import { cx } from "@/lib/cx";

export function Casilla({ children, className, ...resto }: Omit<ComponentProps<"input">, "type"> & { children: ReactNode }) {
  return (
    <label className={cx("inline-flex min-h-9 cursor-pointer items-center gap-2.5 font-texto text-[0.9375rem] text-texto has-disabled:cursor-default has-disabled:opacity-50", className)}>
      <span className="relative grid size-5 shrink-0 place-items-center">
        <input type="checkbox" className="foco peer absolute inset-0 cursor-pointer appearance-none rounded-[min(var(--radio),6px)] border-[1.5px] border-texto-suave bg-campo transition-colors checked:border-primario checked:bg-primario" {...resto} />
        <svg viewBox="0 0 12 12" aria-hidden="true" className="pointer-events-none relative size-3 text-sobre-primario opacity-0 peer-checked:opacity-100">
          <path d="m2 6.5 2.6 2.5L10 3.2" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
      </span>
      {children}
    </label>
  );
}
