"use client";
import { useMemo, useState } from "react";
import type { CajaProps, Producto, Venta } from "@/components/ui/tipos";
import { redondear } from "@/lib/dinero";

const simple = (t: string) => t.normalize("NFD").replace(/[\u0300-\u036f]/g, "").toLowerCase().trim();

/* La venta en curso: la comparten todos los diseños de caja. */
export function useCaja({ productos, medios, onCobrar }: CajaProps) {
  const [cantidades, setCantidades] = useState<{ id: string; cantidad: number }[]>([]);
  const [texto, setTexto] = useState("");
  const [categoria, setCategoria] = useState<string | null>(null);
  const [paso, setPaso] = useState<"cuenta" | "cobro" | "listo" | null>(null);
  const [ultima, setUltima] = useState<Venta | null>(null);

  const lineas = cantidades.flatMap(({ id, cantidad }) => {
    const producto = productos.find((p) => p.id === id);
    return producto ? [{ producto, cantidad, importe: redondear(producto.precio * cantidad) }] : [];
  });
  const total = redondear(lineas.reduce((s, l) => s + l.importe, 0));
  const cantidadDe = (id: string) => cantidades.find((c) => c.id === id)?.cantidad ?? 0;

  /** Deja una cantidad exacta, sin pasar de lo que hay. Con 0 quita el producto. */
  function poner(p: Producto, cantidad: number) {
    const n = Math.min(Math.max(0, cantidad), p.stock ?? Infinity);
    setCantidades((c) => (n === 0 ? c.filter((x) => x.id !== p.id) : c.some((x) => x.id === p.id) ? c.map((x) => (x.id === p.id ? { ...x, cantidad: n } : x)) : [...c, { id: p.id, cantidad: n }]));
  }

  const encontrados = useMemo(() => {
    const buscado = simple(texto);
    return productos.filter((p) => (!categoria || p.categoria === categoria) && simple(`${p.nombre} ${p.codigo ?? ""}`).includes(buscado));
  }, [productos, texto, categoria]);

  return {
    medios,
    lineas,
    total,
    piezas: lineas.reduce((s, l) => s + l.cantidad, 0),
    cantidadDe,
    quedan: (p: Producto) => (p.stock ?? Infinity) - cantidadDe(p.id),
    poner,
    agregar: (p: Producto) => poner(p, cantidadDe(p.id) + 1),
    vaciar: () => setCantidades([]),

    texto,
    setTexto,
    categoria,
    setCategoria,
    categorias: [...new Set(productos.map((p) => p.categoria))],
    encontrados,
    /** Enter en el buscador. Un lector de código de barras escribe el código y da Enter. */
    agregarBuscado() {
      const p = productos.find((x) => x.codigo && simple(x.codigo) === simple(texto)) ?? (texto.trim() ? encontrados[0] : undefined);
      if (!p || (p.stock ?? Infinity) - cantidadDe(p.id) <= 0) return;
      poner(p, cantidadDe(p.id) + 1);
      setTexto("");
    },

    paso,
    setPaso,
    ultima,
    async cobrar(pago: Pick<Venta, "medio" | "recibido">) {
      const venta: Venta = { lineas: lineas.map(({ producto, cantidad }) => ({ producto, cantidad })), total, ...pago };
      await onCobrar(venta);
      setUltima(venta);
      setCantidades([]);
      setTexto("");
      setPaso("listo");
    },
  };
}
export type EstadoCaja = ReturnType<typeof useCaja>;
