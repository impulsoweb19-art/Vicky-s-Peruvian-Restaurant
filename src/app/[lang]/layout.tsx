import type { Metadata } from "next";
import { notFound } from "next/navigation";
import "../globals.css";
import {
  business,
  isLang,
  LANGS,
  SCHEMA_DAY,
  type Lang,
} from "@/content/site";
import { getDictionary } from "@/content/dictionaries";
import { I18nProvider } from "@/components/i18n/I18nProvider";
import { IntroProvider } from "@/components/intro/IntroProvider";
import { SmoothScroll } from "@/components/layout/SmoothScroll";
import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";
import { WhatsAppButton } from "@/components/layout/WhatsAppButton";
import { SITE_URL } from "@/lib/site-url";

/** Genera una versión estática por idioma: /en y /es */
export function generateStaticParams() {
  return LANGS.map((lang) => ({ lang }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ lang: string }>;
}): Promise<Metadata> {
  const { lang } = await params;
  if (!isLang(lang)) notFound();
  const t = getDictionary(lang);

  return {
    metadataBase: new URL(SITE_URL),
    title: { default: t.meta.title, template: `%s | ${business.name}` },
    description: t.meta.description,
    keywords: [...t.meta.keywords],
    authors: [{ name: business.name }],
    // hreflang: le dice a Google que son la misma página en dos idiomas,
    // para que no las trate como contenido duplicado.
    alternates: {
      canonical: `/${lang}`,
      languages: {
        en: "/en",
        es: "/es",
        "x-default": "/en",
      },
    },
    openGraph: {
      type: "website",
      locale: lang === "es" ? "es_US" : "en_US",
      url: `${SITE_URL}/${lang}`,
      siteName: business.name,
      title: t.meta.title,
      description: t.meta.ogDescription,
      images: [
        { url: "/images/og.jpg", width: 1200, height: 630, alt: business.name },
      ],
    },
    twitter: {
      card: "summary_large_image",
      title: business.name,
      description: t.meta.ogDescription,
    },
    robots: { index: true, follow: true },
  };
}

function buildJsonLd(lang: Lang) {
  return {
    "@context": "https://schema.org",
    "@type": "Restaurant",
    name: business.name,
    servesCuisine: "Peruvian",
    priceRange: "$$",
    telephone: business.phone.tel,
    email: business.email,
    // schema.org exige URLs absolutas (a diferencia de Open Graph, que Next
    // resuelve solo contra metadataBase).
    image: [`${SITE_URL}/images/og.jpg`],
    address: {
      "@type": "PostalAddress",
      streetAddress: business.address.street,
      addressLocality: business.address.city,
      addressRegion: business.address.state,
      postalCode: business.address.zip,
      addressCountry: "US",
    },
    url: `${SITE_URL}/${lang}`,
    sameAs: [business.social.facebook, business.social.instagram],
    openingHoursSpecification: business.hours
      .filter((h) => !h.closed)
      .map((h) => ({
        "@type": "OpeningHoursSpecification",
        dayOfWeek: SCHEMA_DAY[h.day],
        opens: "opens" in h ? h.opens : undefined,
        closes: "closes" in h ? h.closes : undefined,
      })),
  };
}

export default async function RootLayout({
  children,
  params,
}: {
  children: React.ReactNode;
  params: Promise<{ lang: string }>;
}) {
  const { lang } = await params;
  if (!isLang(lang)) notFound();

  const dictionary = getDictionary(lang);

  return (
    <html lang={lang} className="h-full">
      <body className="flex min-h-full flex-col bg-cream font-sans text-espresso antialiased">
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(buildJsonLd(lang)) }}
        />
        {/* Sin JavaScript, Framer Motion deja su estado inicial (opacity:0)
            en el HTML del servidor y el Hero/menú quedarían invisibles.
            Esto fuerza el estado final visible y retira el telón de intro,
            de modo que el sitio siga siendo legible y rastreable. */}
        <noscript>
          <style>{`
            .intro-shield { display: none !important; }
            [style*="opacity:0"], [style*="opacity: 0"] {
              opacity: 1 !important;
              transform: none !important;
              filter: none !important;
            }
          `}</style>
        </noscript>
        <I18nProvider lang={lang} dictionary={dictionary}>
          <IntroProvider>
            <SmoothScroll>
              <Header />
              <main className="flex-1">{children}</main>
              <Footer />
              <WhatsAppButton />
            </SmoothScroll>
          </IntroProvider>
        </I18nProvider>
      </body>
    </html>
  );
}
