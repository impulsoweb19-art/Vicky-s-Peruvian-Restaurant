import type { MetadataRoute } from "next";
import { LANGS } from "@/content/site";
import { SITE_URL } from "@/lib/site-url";

export default function sitemap(): MetadataRoute.Sitemap {
  const lastModified = new Date();

  // Cada idioma se lista como su propia URL, y cada entrada declara sus
  // alternativas para que Google entienda que son traducciones entre sí.
  return LANGS.map((lang) => ({
    url: `${SITE_URL}/${lang}`,
    lastModified,
    changeFrequency: "weekly" as const,
    priority: lang === "en" ? 1 : 0.9,
    alternates: {
      languages: Object.fromEntries(
        LANGS.map((other) => [other, `${SITE_URL}/${other}`])
      ),
    },
  }));
}
