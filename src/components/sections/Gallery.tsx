"use client";

import { useState } from "react";
import Image from "next/image";
import { AnimatePresence, motion } from "framer-motion";
import { X, ChevronLeft, ChevronRight } from "lucide-react";
import { InstagramIcon } from "@/components/icons/SocialIcons";
import { gallery, business } from "@/content/site";
import { useT } from "@/components/i18n/I18nProvider";
import { useScrollReveal } from "@/hooks/useScrollReveal";

export function Gallery() {
  const t = useT();
  const [activeIndex, setActiveIndex] = useState<number | null>(null);
  const ref = useScrollReveal<HTMLDivElement>({ y: 28, stagger: 0.08 });

  const close = () => setActiveIndex(null);
  const next = () =>
    setActiveIndex((i) => (i === null ? null : (i + 1) % gallery.length));
  const prev = () =>
    setActiveIndex((i) =>
      i === null ? null : (i - 1 + gallery.length) % gallery.length
    );

  return (
    <section id="galeria" className="bg-cream py-24 sm:py-32">
      <div className="container-edge">
        <div className="mx-auto mb-12 flex max-w-3xl flex-col items-center text-center">
          <span className="mb-4 font-sans text-xs font-semibold uppercase tracking-[0.35em] text-crimson">
            {t.gallery.kicker}
          </span>
          <h2 className="text-balance font-display text-4xl text-espresso sm:text-5xl">
            {t.gallery.heading}
          </h2>
          <a
            href={business.social.instagram}
            target="_blank"
            rel="noreferrer noopener"
            className="mt-5 inline-flex items-center gap-2 font-sans text-sm font-medium text-espresso/70 hover:text-crimson"
          >
            <InstagramIcon className="h-4 w-4" />
            {business.social.instagramHandle}
          </a>
        </div>

        <div
          ref={ref}
          className="columns-2 gap-4 sm:columns-3 [&>*]:mb-4 [&>*]:break-inside-avoid"
        >
          {gallery.map((image, i) => {
            const alt = t.gallery.alts[image.altKey];
            return (
              <button
                key={image.src}
                onClick={() => setActiveIndex(i)}
                className="reveal-item block w-full overflow-hidden rounded-2xl"
                aria-label={`${t.gallery.view}: ${alt}`}
              >
                <motion.div whileHover={{ scale: 1.03 }} transition={{ duration: 0.4 }}>
                  <Image
                    src={image.src}
                    alt={alt}
                    width={600}
                    height={i % 3 === 0 ? 750 : 600}
                    sizes="(min-width: 640px) 33vw, 50vw"
                    className="w-full object-cover"
                  />
                </motion.div>
              </button>
            );
          })}
        </div>
      </div>

      <AnimatePresence>
        {activeIndex !== null && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-[90] flex items-center justify-center bg-espresso/95 p-4 backdrop-blur-sm"
            onClick={close}
            role="dialog"
            aria-modal="true"
            aria-label={t.gallery.viewer}
          >
            <button
              onClick={close}
              aria-label={t.gallery.close}
              className="absolute right-5 top-5 text-cream/80 hover:text-gold"
            >
              <X className="h-8 w-8" />
            </button>
            <button
              onClick={(e) => {
                e.stopPropagation();
                prev();
              }}
              aria-label={t.gallery.previous}
              className="absolute left-3 text-cream/70 hover:text-gold sm:left-8"
            >
              <ChevronLeft className="h-9 w-9" />
            </button>
            <motion.div
              key={activeIndex}
              initial={{ opacity: 0, scale: 0.96 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.3 }}
              className="relative aspect-[4/3] w-full max-w-3xl"
              onClick={(e) => e.stopPropagation()}
            >
              <Image
                src={gallery[activeIndex].src}
                alt={t.gallery.alts[gallery[activeIndex].altKey]}
                fill
                sizes="90vw"
                className="rounded-2xl object-contain"
              />
            </motion.div>
            <button
              onClick={(e) => {
                e.stopPropagation();
                next();
              }}
              aria-label={t.gallery.next}
              className="absolute right-3 text-cream/70 hover:text-gold sm:right-8"
            >
              <ChevronRight className="h-9 w-9" />
            </button>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
