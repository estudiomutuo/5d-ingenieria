# Inventario del diseño (Figma Make)

Fuente: Figma Make `2qKsFI8yuxOIfguHozykYk` (Vite + React, un solo `App.tsx` de ~900 líneas y `index.css` de ~1200).
Assets copiados a `public/images/`.

## Vistas

| Vista | Ruta Next.js | Secciones |
|---|---|---|
| Home | `/[locale]` | Hero (+ 4 contadores animados), About, Technology (BIM), Specialties (4 áreas), FeaturedProjects (3, expanden en hover), Clients (27 logos, grilla 8 col) |
| Servicio | `/[locale]/services/[slug]` | Breadcrumb + título, imagen sticky, lista de ítems, pager anterior/siguiente (8 servicios) |
| Proyectos | `/[locale]/projects` | Tabs: "Proyectos realizados" (12 tarjetas con detalle en hover/click) y "Otros trabajos" (5 categorías con listas) |

Compartido en todas las vistas: Header sticky (se compacta al scrollear, menú desplegable de servicios, panel mobile), Footer = sección de contacto (datos, brochure, idiomas, formulario), botón flotante de WhatsApp (solo mobile).

No hay página de detalle de proyecto: el detalle es un overlay en la tarjeta.

## Idiomas

El footer ofrece **ESP, ENG, IT y 中文** → 4 locales: `es`, `en`, `it`, `zh`. Un brochure PDF por idioma.

## Formulario de contacto

Campos: nombre, email, teléfono, empresa, servicio de interés (select con los 8 servicios), mensaje.
Se suman: honeypot + Turnstile.

## Tokens

| Token | Valor |
|---|---|
| aqua | `#14bbab` |
| aqua-text | `#0a776d` |
| aqua-dark | `#0e9b8d` |
| night | `#0e2531` |
| night-2 | `#14313f` |
| ink | `#1d2b33` |
| muted | `#44535b` |
| line | `#e3e8eb` |
| pale | `#f4f7f8` |

- Fuentes: **Schibsted Grotesk** 600/700/800 (títulos, botones) e **IBM Plex Sans** 400/500/600 (texto). Con `next/font/google`.
- Ancho de página: `min(1240px, 100% - 80px)`; proyectos `min(1400px, 100% - 40px)`.
- Breakpoint mobile: 760px (y 1100px para la grilla de proyectos).
- Radios: 10px botones/inputs, 14–22px tarjetas.

## Animaciones

- Hero: entrada del título.
- Contadores que suben al entrar en pantalla.
- Scroll reveal (fade + blur + translate) en bloques; respeta `prefers-reduced-motion`.

## Datos

Contenido en `App.tsx` → pasa a `src/content/` (servicios, proyectos, otros trabajos, áreas, clientes) y los textos a `messages/*.json`.

## Faltantes

- `favicon.png` no existe en el archivo de Figma.
- Brochures PDF: los provee el cliente.
- Traducciones EN / IT / ZH: no están en el diseño.
