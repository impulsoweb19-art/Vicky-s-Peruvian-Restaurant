# Vicky's Peruvian Restaurant — sitio web

Sitio construido con Next.js 16 (App Router) + TypeScript, Tailwind CSS v4,
Framer Motion, GSAP/ScrollTrigger y Lenis para scroll suave. Incluye una
secuencia de intro cinematográfica, menú filtrable, galería con lightbox,
reseñas de Google, formulario de reservas y datos estructurados schema.org.

## Cómo correrlo

```bash
npm install
npm run dev
```

Abre http://localhost:3000. Para una build de producción:

```bash
npm run build
npm run start
```

## Sitio bilingüe (inglés / español)

El sitio existe en dos idiomas, cada uno con su propia dirección:

- `/en` — inglés, es el idioma por defecto (la raíz `/` redirige aquí)
- `/es` — español

El botón EN/ES está arriba a la izquierda, junto al logo. Como cada idioma
tiene su propia URL, Google puede posicionar las dos versiones por separado;
las etiquetas `hreflang` ya están puestas para que no las tome como
contenido duplicado.

## Los dos archivos que necesitas editar

**`src/content/site.ts`** — todo lo que NO cambia entre idiomas: dirección,
teléfono, horarios, precios, redes sociales y rutas de las imágenes.

**`src/content/dictionaries.ts`** — todos los textos visibles, en inglés y
español. Las dos versiones tienen la misma estructura, así que si agregas
una clave a una TypeScript te obliga a agregarla a la otra: no se queda
ningún texto sin traducir por olvido.

Los nombres y descripciones de los platos viven en `site.ts` junto a su
precio, con una versión `en` y otra `es` para cada plato.

### ⚠️ Placeholders pendientes de reemplazar

Al generar este proyecto, Google Maps, Facebook e Instagram bloquearon el
acceso automático a sus páginas (robots.txt) y la búsqueda web tampoco
estaba disponible en ese momento, así que estos datos son marcadores de
posición y **deben confirmarse con la información real antes de publicar**:

- **Dirección exacta** (`business.address` en `site.ts`) — sácala del link
  de Google Maps del negocio: https://share.google/hkDicNIpjGIWvFZL4
- **Teléfono / WhatsApp** (`business.phone`)
- **Horario día por día** (`business.hours`)
- **Historia real de la familia / el restaurante** (`business.story`)
- **Platos del menú**: nombres, descripciones, precios y fotos reales
  (`menu` en `site.ts`) — hoy usan fotos de stock de Unsplash como
  referencia visual
- **Fotos de la galería** (`gallery` en `site.ts`) — ideal reemplazarlas
  con fotos reales de @vickysutah.official
- **Reseñas de Google y rating promedio** (`testimonials`, `googleRating`)
- **Plataformas de delivery reales** (`business.delivery`)
- **`public/menu.pdf`** es un PDF de marcador de posición — reemplázalo
  por el menú completo diseñado en PDF
- **Revisar las traducciones al inglés** en `dictionaries.ts`: están
  redactadas con cuidado, pero conviene que las lea alguien del negocio
- El **formulario de reservas** (`src/components/sections/Reservation.tsx`)
  hoy solo funciona en el frontend (muestra un mensaje de éxito simulado).
  Antes de publicar, conéctalo a un backend real: un correo, una hoja de
  cálculo, Supabase, o una API route en `src/app/api/reservations/route.ts`.

Busca el texto `🔴 PLACEHOLDER` en el código para encontrar cada punto
exacto.

## Estructura

```
src/
  app/
    [lang]/        layout raíz y página, una versión por idioma (/en y /es)
    sitemap.ts     ambas versiones, con sus alternativas de idioma
    robots.ts
  components/
    i18n/          proveedor de idioma y botón EN/ES
    intro/         secuencia de apertura (IntroProvider + IntroSequence)
    layout/        Header, Footer, scroll suave (Lenis), botón de WhatsApp
    sections/      Hero, Historia, Menú, Galería, Reseñas, Ubicación, Reservas
    ui/            botones, inputs, contador animado
    icons/         sol inca (Inti), patrón andino, íconos sociales
  content/
    site.ts          ⭐ datos del negocio (sin idioma)
    dictionaries.ts  ⭐ todos los textos, en inglés y español
  hooks/           prefers-reduced-motion, scroll reveal (GSAP)
```

## Cómo agregar un tercer idioma

1. Agrega el código en `LANGS` dentro de `src/content/site.ts`.
2. Copia el bloque `es` en `dictionaries.ts`, tradúcelo y regístralo en
   `dictionaries`.
3. Agrega la versión del plato (`pt: { name, description }`) a cada entrada
   del menú.

TypeScript te va marcando lo que falte; no hay que tocar ningún componente.

## Notas de accesibilidad y rendimiento

- Toda animación (intro, scroll reveals, Ken Burns del Hero) respeta
  `prefers-reduced-motion`: si el usuario lo activa, la intro se salta
  automáticamente y las animaciones se simplifican.
- La intro solo se reproduce una vez por sesión de navegador
  (`sessionStorage`), y se puede saltar con clic, tecla o scroll.
- Imágenes optimizadas con `next/image`; para producción reemplaza las
  URLs de Unsplash por fotos propias (usa `next/image` igual, solo cambia
  la ruta) para mejores resultados de Lighthouse.
- Metadatos, Open Graph y JSON-LD (`schema.org/Restaurant`) están listos
  en `src/app/layout.tsx` — actualiza los datos reales antes de publicar.

## Publicar en Vercel

El proyecto está listo para Vercel sin configuración extra. La forma más
simple es conectar el repositorio de GitHub desde el panel de Vercel
(Add New → Project → Import). Vercel detecta Next.js solo: no hay que
elegir framework, ni comando de build, ni carpeta de salida.

### La dirección del sitio se detecta sola

No hay ningún dominio escrito a mano en el código. `src/lib/site-url.ts`
lo resuelve en este orden:

1. `NEXT_PUBLIC_SITE_URL`, si la defines
2. el dominio de producción que Vercel asigna automáticamente
3. `http://localhost:3000` en desarrollo

Así que desde el primer despliegue los enlaces canónicos, las etiquetas
hreflang, el sitemap y las imágenes de Open Graph ya apuntan a la
dirección correcta, sin tocar código.

### Cuando conectes el dominio propio

Al apuntar el dominio real (por ejemplo `vickysutah.com`), agrégalo en
Vercel en **Settings → Environment Variables**:

```
NEXT_PUBLIC_SITE_URL = https://vickysutah.com
```

Vuelve a desplegar y todo el SEO pasa a usar ese dominio. Es el único
valor de configuración que necesitas definir a mano.
