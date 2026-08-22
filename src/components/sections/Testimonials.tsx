"use client";

import { Star } from "lucide-react";
import { motion } from "framer-motion";
import { testimonials, googleRating, business } from "@/content/site";
import { useT } from "@/components/i18n/I18nProvider";
import { fill } from "@/content/dictionaries";

function Stars({ rating, size = 16 }: { rating: number; size?: number }) {
  return (
    <div className="flex gap-1">
      {Array.from({ length: 5 }).map((_, i) => (
        <motion.span
          key={i}
          initial={{ opacity: 0, scale: 0.4, rotate: -20 }}
          whileInView={{ opacity: 1, scale: 1, rotate: 0 }}
          viewport={{ once: true }}
          transition={{ delay: i * 0.06, type: "spring", stiffness: 300, damping: 15 }}
        >
          <Star
            width={size}
            height={size}
            className={i < rating ? "fill-gold text-gold" : "text-espresso/20"}
          />
        </motion.span>
      ))}
    </div>
  );
}

export function Testimonials() {
  const t = useT();

  return (
    <section id="resenas" className="bg-cream-dim py-24 sm:py-32">
      <div className="container-edge">
        <div className="mx-auto mb-16 flex max-w-2xl flex-col items-center text-center">
          <span className="mb-4 font-sans text-xs font-semibold uppercase tracking-[0.35em] text-crimson">
            {t.reviews.kicker}
          </span>
          <h2 className="text-balance font-display text-4xl text-espresso sm:text-5xl">
            {t.reviews.heading}
          </h2>
          <div className="mt-6 flex flex-col items-center gap-2">
            <span className="font-display text-6xl text-espresso">
              {googleRating.average.toFixed(1)}
            </span>
            <Stars rating={Math.round(googleRating.average)} size={20} />
            <p className="font-sans text-sm text-espresso/60">
              {fill(t.reviews.basedOn, { count: googleRating.count })}
            </p>
            <a
              href={business.social.googleMaps}
              target="_blank"
              rel="noreferrer noopener"
              className="mt-2 font-sans text-sm font-semibold text-crimson underline underline-offset-4"
            >
              {t.reviews.seeAll}
            </a>
          </div>
        </div>

        <div className="grid gap-6 sm:grid-cols-2">
          {testimonials.map((review, i) => (
            <motion.figure
              key={i}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-10%" }}
              transition={{ duration: 0.6, delay: i * 0.08, ease: [0.22, 1, 0.36, 1] }}
              className="rounded-3xl bg-cream p-8 shadow-[0_20px_50px_-30px_rgba(36,23,18,0.4)]"
            >
              <Stars rating={review.rating} />
              <blockquote className="mt-4 text-lg leading-relaxed text-espresso/80">
                &ldquo;{review.text}&rdquo;
              </blockquote>
              <figcaption className="mt-4 font-sans text-sm font-semibold text-espresso/60">
                {review.name}
              </figcaption>
            </motion.figure>
          ))}
        </div>
      </div>
    </section>
  );
}
