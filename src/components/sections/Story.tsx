"use client";

import Image from "next/image";
import { business } from "@/content/site";
import { useT } from "@/components/i18n/I18nProvider";
import { AnimatedCounter } from "@/components/ui/AnimatedCounter";
import { useScrollReveal } from "@/hooks/useScrollReveal";
import { menu } from "@/content/site";

export function Story() {
  const ref = useScrollReveal<HTMLDivElement>();
  const t = useT();

  const stats = [
    { value: 100, suffix: "%", label: t.story.stats.recipes },
    { value: business.yearsOfTradition, suffix: "+", label: t.story.stats.years },
    { value: menu.length, suffix: "", label: t.story.stats.signature },
  ];

  return (
    <section id="historia" className="texture-paper bg-cream py-24 sm:py-32">
      <div
        ref={ref}
        className="container-edge grid gap-14 lg:grid-cols-2 lg:items-center lg:gap-20"
      >
        <div className="reveal-item relative aspect-[4/5] w-full overflow-hidden rounded-[2rem]">
          <Image
            src="/images/historia.jpg"
            alt={t.story.imageAlt}
            fill
            sizes="(min-width: 1024px) 44vw, 90vw"
            className="object-cover"
          />
          <div className="absolute inset-0 ring-1 ring-inset ring-espresso/10" />
        </div>

        <div>
          <span className="reveal-item mb-4 block font-sans text-xs font-semibold uppercase tracking-[0.35em] text-crimson">
            {t.story.kicker}
          </span>
          <h2 className="reveal-item mb-6 max-w-xl text-balance font-display text-4xl leading-tight text-espresso sm:text-5xl">
            {t.story.heading}
          </h2>
          <div className="reveal-item flex flex-col gap-4 text-lg leading-relaxed text-espresso/75">
            {t.story.paragraphs.map((p, i) => (
              <p key={i}>{p}</p>
            ))}
          </div>

          <div className="reveal-item mt-10 grid grid-cols-3 gap-6 border-t border-espresso/10 pt-8">
            {stats.map((stat) => (
              <div key={stat.label}>
                <p className="font-display text-3xl text-crimson sm:text-4xl">
                  <AnimatedCounter value={stat.value} suffix={stat.suffix} />
                </p>
                <p className="mt-1 font-sans text-xs uppercase tracking-wide text-espresso/60">
                  {stat.label}
                </p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
