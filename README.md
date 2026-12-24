# Componentes

Catálogo personal de componentes y estilos de página para proyectos de Next.js.

- **Catálogo:** cada tipo de componente muestra todos sus diseños lado a lado, funcionando, para comparar y elegir.
- **Íconos:** 162 con nombre en español, en dos juegos (Línea y Sharp), con buscador.
- **Armar estilo de página:** combina colores, tipografía, bordes, sombra, íconos y el diseño de cada componente, y muestra pantallas completas en PC y celular.
- **Llevar a un proyecto:** un comando copia el estilo guardado y sus componentes a tu proyecto.

## Abrir el catálogo

Necesitas Node 22.18 o superior.

```bash
npm install
```

```bash
npm run dev
```

Abre http://localhost:3000. Guardar estilos solo funciona así, en tu computadora: cada uno queda como un archivo en `estilos/`.

## Usar un estilo en un proyecto

El proyecto debe usar Next.js con TypeScript, Tailwind CSS 4 y el alias `@/`, que es lo que crea `create-next-app`.

```bash
npm run llevar -- mercado ../mi-proyecto
```

Copia el tema (`estilo/tema.css`), las fuentes que usa y los componentes (`components/ui/`). Al final dice si falta instalar algo.

- `--con-pantallas` copia también la página pública y las pantallas de acceso, panel de ventas, caja, lista con filtros, clientes, ficha de cliente, horario y formulario, con el menú que las rodea (`pantallas/marco.tsx`).
- `--reemplazar` pisa los archivos que ya existen. Sin esta opción, lo que cambiaste en el proyecto no se toca.

Los archivos copiados son tuyos: puedes adaptarlos a cada cliente. Si mejoras algo en el catálogo, vuelve a ejecutar el comando.

El menú rodea a las páginas, así que va en un `layout.tsx`:

```tsx
// src/app/(sistema)/layout.tsx
"use client";
import { usePathname } from "next/navigation";
import { Marco, SECCIONES } from "@/pantallas/marco";

export default function Layout({ children }: { children: React.ReactNode }) {
  const ruta = usePathname();
  const activo = SECCIONES.find((s) => ruta.startsWith(s.href))?.id ?? "";
  return <Marco marca="Mi negocio" activo={activo} usuario="Rosa Medina">{children}</Marco>;
}
```

La moneda se cambia en un solo lugar, `src/lib/dinero.ts`. Viene en soles (S/).

La página pública (`pantallas/publica.tsx`) dice si el negocio está abierto en ese momento. La zona horaria se cambia en `src/lib/atencion.ts`; viene la de Lima. Los textos, precios y horarios de muestra están en `pantallas/ejemplos-publicos.tsx`.

El panel de ventas recibe el `rango` que se está viendo y avisa con `onRango` cuando cambia: pide ahí los datos y pásalos en `periodo`. Las cuentas (días anteriores, agrupar por semana o por mes) están en `src/lib/periodo.ts`.

La lista de clientes enlaza a `/clientes/<id>`: ahí va `PantallaCliente`. El código del país para WhatsApp se cambia en `src/lib/contacto.ts`; viene el 51.

El modo claro u oscuro sigue al sistema. Para fijarlo: `<html data-modo="claro">`.

## Dónde está cada cosa

| Carpeta | Qué hay |
|---|---|
| `estilos/` | Los estilos guardados |
| `src/temas/` | Paletas, tipografías, bordes y sombras |
| `src/disenos/<tipo>/` | Los diseños de cada componente |
| `src/iconos/` | La lista de íconos y los dos juegos |
| `src/components/ui/` | Piezas de apoyo y `tipos.ts`, con lo que recibe cada componente |
| `src/pantallas/` | Pantallas completas |
| `src/catalogo/` y `src/app/` | El sitio del catálogo; esto no se copia a los proyectos |

## Agregar cosas

**Un diseño nuevo** (por ejemplo, otra fecha):

1. Crea `src/disenos/campo-fecha/mi-diseno.tsx` y exporta `CampoFecha` con los mismos datos que los demás (`CampoFechaProps`).
2. Agrega `"mi-diseno"` a `DISENOS` en `src/temas/estilo.ts`.
3. Regístralo en `src/catalogo/registro.ts`, con una frase que diga cuándo conviene.

**Un ícono:** búscalo en [Iconoir](https://iconoir.com) y en [Material Symbols](https://fonts.google.com/icons?icon.style=Sharp), agrégalo con su nombre en español en `src/iconos/lista.ts` y ejecuta:

```bash
npm run iconos
```

**Una paleta:** copia un bloque en `src/temas/paletas.ts`. Las pruebas revisan que los textos se lean en claro y oscuro.

**Una tipografía:** instala su paquete de Fontsource, declárala en `src/temas/fuentes.css` y agrégala en `src/temas/tipografias.ts`.

## Pruebas

```bash
npx playwright install chromium
```

```bash
npm test
```

Revisan el funcionamiento de cada diseño, la accesibilidad, el contraste de los colores, que nada se desborde en celular y el comando `llevar`.
