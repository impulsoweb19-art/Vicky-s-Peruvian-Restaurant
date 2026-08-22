"use client";

import { MapPin, Phone, Clock } from "lucide-react";
import { business } from "@/content/site";
import { useT } from "@/components/i18n/I18nProvider";
import { ButtonLink } from "@/components/ui/Button";
import { useScrollReveal } from "@/hooks/useScrollReveal";

const mapQuery = encodeURIComponent(
  `${business.name}, ${business.address.city}, ${business.address.state}`
);

export function Location() {
  const ref = useScrollReveal<HTMLDivElement>();
  const t = useT();

  return (
    <section id="ubicacion" className="bg-cream py-24 sm:py-32">
      <div
        ref={ref}
        className="container-edge grid gap-12 lg:grid-cols-2 lg:items-stretch"
      >
        <div className="reveal-item overflow-hidden rounded-[2rem] shadow-[0_20px_60px_-30px_rgba(36,23,18,0.4)]">
          {/* 🔴 PLACEHOLDER: con la dirección exacta, reemplaza mapQuery por el
              enlace directo de Google Maps del negocio. */}
          <iframe
            title={t.location.mapTitle}
            src={`https://www.google.com/maps?q=${mapQuery}&output=embed`}
            className="h-full min-h-[420px] w-full grayscale-[15%]"
            loading="lazy"
            referrerPolicy="no-referrer-when-downgrade"
          />
        </div>

        <div className="reveal-item flex flex-col justify-center rounded-[2rem] bg-espresso p-10 text-cream sm:p-14">
          <span className="mb-4 font-sans text-xs font-semibold uppercase tracking-[0.35em] text-gold">
            {t.location.kicker}
          </span>
          <h2 className="mb-8 text-balance font-display text-4xl">
            {t.location.heading}
          </h2>

          <div className="flex items-start gap-4">
            <MapPin className="mt-1 h-5 w-5 shrink-0 text-gold" />
            <div>
              <p className="font-sans font-semibold text-cream">
                {t.location.address}
              </p>
              <p className="text-cream/70">{business.address.full}</p>
            </div>
          </div>

          <div className="mt-6 flex items-start gap-4">
            <Phone className="mt-1 h-5 w-5 shrink-0 text-gold" />
            <div>
              <p className="font-sans font-semibold text-cream">
                {t.location.phone}
              </p>
              <p className="text-cream/70">{business.phone.display}</p>
            </div>
          </div>

          <div className="mt-6 flex items-start gap-4">
            <Clock className="mt-1 h-5 w-5 shrink-0 text-gold" />
            <div className="w-full">
              <p className="mb-2 font-sans font-semibold text-cream">
                {t.location.hours}
              </p>
              <ul className="grid grid-cols-1 gap-1 text-sm text-cream/70 sm:grid-cols-2">
                {business.hours.map((h) => (
                  <li
                    key={h.day}
                    className="flex justify-between gap-4 border-b border-cream/10 py-1.5"
                  >
                    <span>{t.location.days[h.day]}</span>
                    <span>
                      {h.closed
                        ? t.location.closed
                        : `${h.opens} – ${h.closes}`}
                    </span>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          <div className="mt-10 flex flex-wrap gap-4">
            <ButtonLink
              href={business.social.googleMaps}
              variant="gold"
              target="_blank"
            >
              {t.location.directions}
            </ButtonLink>
            <ButtonLink href={`tel:${business.phone.tel}`} variant="outline">
              {t.location.call}
            </ButtonLink>
          </div>
        </div>
      </div>
    </section>
  );
}
