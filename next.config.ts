import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  images: {
    // Todas las imágenes viven en /public/images, así que no hace falta
    // autorizar dominios externos. Si más adelante sirves las fotos desde
    // un CDN (Cloudinary, Uploadcare, etc.), agrégalo aquí:
    // remotePatterns: [{ protocol: "https", hostname: "tu-cdn.com" }],
    remotePatterns: [],
  },

  // La raíz "/" no tiene contenido propio: cada idioma vive en su propia
  // dirección (/en y /es). Se redirige de forma permanente al idioma por
  // defecto, que es el mejor comportamiento para SEO.
  async redirects() {
    return [{ source: "/", destination: "/en", permanent: true }];
  },
};

export default nextConfig;
