"use client";

import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { menu, MENU_CATEGORIES, type MenuCategory } from "@/content/site";
import { useT } from "@/components/i18n/I18nProvider";
import { MenuCard } from "./MenuCard";
import { ButtonLink } from "@/components/ui/Button";
import { cn } from "@/lib/utils";

const ALL = "all" as const;
type Filter = MenuCategory | typeof ALL;

export function Menu() {
  const t = useT();
  const [active, setActive] = useState<Filter>(ALL);

  const filtered =
    active === ALL ? menu : menu.filter((m) => m.category === active);

  const filters: { key: Filter; label: string }[] = [
    { key: ALL, label: t.menu.all },
    ...MENU_CATEGORIES.map((c) => ({
      key: c as Filter,
      label: t.menu.categories[c],
    })),
  ];

  return (
    <section id="menu" className="bg-espresso py-24 sm:py-32">
      <div className="container-edge">
        <div className="mx-auto max-w-2xl text-center">
          <span className="mb-4 block font-sans text-xs font-semibold uppercase tracking-[0.35em] text-gold">
            {t.menu.kicker}
          </span>
          <h2 className="text-balance font-display text-4xl text-cream sm:text-5xl">
            {t.menu.heading}
          </h2>
          <p className="mt-5 text-lg text-cream/70">{t.menu.subheading}</p>
        </div>

        <div className="mt-12 flex flex-wrap items-center justify-center gap-3">
          {filters.map((f) => (
            <button
              key={f.key}
              onClick={() => setActive(f.key)}
              aria-pressed={active === f.key}
              className={cn(
                "rounded-full border px-5 py-2 font-sans text-sm font-medium uppercase tracking-wide transition-colors duration-300",
                active === f.key
                  ? "border-gold bg-gold text-espresso"
                  : "border-cream/25 text-cream/70 hover:border-gold hover:text-gold"
              )}
            >
              {f.label}
            </button>
          ))}
        </div>

        <motion.div layout className="mt-12 grid gap-8 sm:grid-cols-2 lg:grid-cols-3">
          <AnimatePresence mode="popLayout">
            {filtered.map((item) => (
              <MenuCard key={item.id} item={item} />
            ))}
          </AnimatePresence>
        </motion.div>

        <div className="mt-14 text-center">
          {/* 🔴 PLACEHOLDER: reemplaza public/menu.pdf por el menú real */}
          <ButtonLink href="/menu.pdf" variant="gold" target="_blank">
            {t.menu.fullMenu}
          </ButtonLink>
        </div>
      </div>
    </section>
  );
}
