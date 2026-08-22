"use client";

import Link from "next/link";
import { business } from "@/content/site";
import { useT } from "@/components/i18n/I18nProvider";
import { AndeanPattern } from "@/components/icons/AndeanPattern";
import { FacebookIcon, InstagramIcon } from "@/components/icons/SocialIcons";

export function Footer() {
  const t = useT();

  const siteLinks = [
    { href: "#historia", label: t.nav.story },
    { href: "#menu", label: t.nav.menu },
    { href: "#galeria", label: t.nav.gallery },
    { href: "#resenas", label: t.nav.reviews },
    { href: "#ubicacion", label: t.nav.location },
    { href: "#reservar", label: t.footer.reservations },
  ];

  return (
    <footer className="bg-espresso pt-20 text-cream">
      <div className="container-edge grid gap-12 pb-16 sm:grid-cols-3">
        <div>
          <Link href="#inicio" className="font-display text-2xl">
            {business.shortName}
            <span className="text-gold">.</span>
          </Link>
          <p className="mt-4 max-w-xs text-sm text-cream/60">
            {t.footer.tagline}
          </p>
          <div className="mt-6 flex gap-4">
            <a
              href={business.social.facebook}
              target="_blank"
              rel="noreferrer noopener"
              aria-label={t.footer.facebook}
              className="flex h-10 w-10 items-center justify-center rounded-full border border-cream/20 transition-colors hover:border-gold hover:text-gold"
            >
              <FacebookIcon className="h-4 w-4" />
            </a>
            <a
              href={business.social.instagram}
              target="_blank"
              rel="noreferrer noopener"
              aria-label={t.footer.instagram}
              className="flex h-10 w-10 items-center justify-center rounded-full border border-cream/20 transition-colors hover:border-gold hover:text-gold"
            >
              <InstagramIcon className="h-4 w-4" />
            </a>
          </div>
        </div>

        <div>
          <p className="mb-4 font-sans text-xs font-semibold uppercase tracking-[0.2em] text-cream/50">
            {t.footer.sitemap}
          </p>
          <ul className="flex flex-col gap-2">
            {siteLinks.map((link) => (
              <li key={link.href}>
                <a
                  href={link.href}
                  className="text-sm text-cream/70 hover:text-gold"
                >
                  {link.label}
                </a>
              </li>
            ))}
          </ul>
        </div>

        <div>
          <p className="mb-4 font-sans text-xs font-semibold uppercase tracking-[0.2em] text-cream/50">
            {t.footer.contact}
          </p>
          <ul className="flex flex-col gap-2 text-sm text-cream/70">
            <li>{business.address.full}</li>
            <li>{business.phone.display}</li>
            <li>{business.email}</li>
          </ul>
        </div>
      </div>

      <AndeanPattern className="h-4 w-full text-gold/40" />

      <div className="container-edge flex flex-col items-center justify-between gap-3 py-6 text-xs text-cream/40 sm:flex-row">
        <p>
          © {new Date().getFullYear()} {business.name}. {t.footer.rights}
        </p>
        <p>{t.footer.madeWith}</p>
      </div>
    </footer>
  );
}
