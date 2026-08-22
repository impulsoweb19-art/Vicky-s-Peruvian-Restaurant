/**
 * Dirección pública del sitio, resuelta automáticamente.
 *
 * Se usa para los enlaces canónicos, las etiquetas hreflang, las imágenes de
 * Open Graph, el sitemap y los datos estructurados de schema.org — todos
 * necesitan la URL absoluta y real del sitio.
 *
 * El orden de prioridad es:
 *
 * 1. NEXT_PUBLIC_SITE_URL — pon aquí tu dominio propio cuando lo tengas
 *    (por ejemplo https://vickysutah.com). Se configura en Vercel, en
 *    Settings → Environment Variables. Es la única que hay que tocar a mano.
 *
 * 2. El dominio de producción que Vercel asigna solo (algo como
 *    vickys-peruvian.vercel.app). Así el sitio queda bien desde el primer
 *    despliegue, sin editar ni una línea de código.
 *
 * 3. localhost, para cuando trabajas en tu computadora.
 */
function resolveSiteUrl(): string {
  const explicit = process.env.NEXT_PUBLIC_SITE_URL;
  if (explicit) {
    return explicit.replace(/\/$/, "");
  }

  // Dominio estable de producción en Vercel (el preferido para canonicals).
  const production = process.env.VERCEL_PROJECT_PRODUCTION_URL;
  if (production) {
    return `https://${production}`;
  }

  // Alternativa: la URL de este despliegue en concreto (cambia en cada deploy).
  const deployment = process.env.VERCEL_URL;
  if (deployment) {
    return `https://${deployment}`;
  }

  return "http://localhost:3000";
}

export const SITE_URL = resolveSiteUrl();
