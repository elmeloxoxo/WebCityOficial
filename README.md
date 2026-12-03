# WebCity — Sitio web oficial

Sitio de una página (landing premium) para **WebCity**, construido con Next.js (App Router), React, Tailwind CSS, Framer Motion y Lucide React.

## Ejecutar en local

```bash
npm install
npm run dev
```

Abre [http://localhost:3000](http://localhost:3000).

Para producción:

```bash
npm run build
npm start
```

## Configuración importante

El número de WhatsApp de los CTA y del cotizador está en `lib/site.ts` como valor de respaldo (`51900000000`). Cámbialo por el número real de WebCity.

Puedes hacerlo sin tocar el código con un archivo `.env.local`:

```env
NEXT_PUBLIC_WHATSAPP_NUMBER=51987654321
```

También puedes actualizar el correo y la ubicación en `siteConfig` dentro de `lib/site.ts`.

## Estructura

- `app/` — layout, página principal, estilos globales e icono.
- `components/sections/` — Hero, Nosotros, Servicios (bento), Soluciones (tabs + mockups), Proyectos, Tecnologías, Blog y CTA final.
- `components/quote/` — contexto, botones y modal de cotización de 4 pasos + confirmación con resumen y WhatsApp.
- `components/ui/` — logo, reveal on scroll, botones magnéticos, tarjetas con spotlight, progreso de scroll.
- `lib/site.ts` — contenido editable: navegación, servicios, soluciones, tecnologías, proyectos, artículos y datos de contacto.

## Interacciones incluidas

- Mega-menú con las 8 secciones y subtítulos, menú móvil y navegación activa por sección.
- Hover magnético y spotlight en tarjetas.
- Scroll reveal con Framer Motion y soporte para `prefers-reduced-motion`.
- Soluciones interactivas con pestañas y vista previa por rubro.
- Cotizador en 4 pasos con validación, barra de progreso, resumen final y enlace prellenado a WhatsApp.
- Marquesina infinita de tecnologías.
- Blog con artículos expandibles.

## Nota sobre los proyectos

Los nombres, capturas simuladas y textos de los tres casos (Nova Beauty, Vetia y Mesa 12) son contenido demostrativo editable desde `lib/site.ts`. Reemplázalos por casos reales y sus resultados antes de publicar.
