"use client";

import Image from "next/image";
import { motion, type Variants } from "framer-motion";
import { ChevronDown } from "lucide-react";
import { ButtonLink } from "@/components/ui/Button";
import { useIntroReady } from "@/components/intro/IntroProvider";
import { useT } from "@/components/i18n/I18nProvider";

const PREMIUM_EASE: [number, number, number, number] = [0.22, 1, 0.36, 1];

const container: Variants = {
  hidden: {},
  visible: { transition: { staggerChildren: 0.12, delayChildren: 0.1 } },
};

const item: Variants = {
  hidden: { opacity: 0, y: 26, filter: "blur(6px)" },
  visible: {
    opacity: 1,
    y: 0,
    filter: "blur(0px)",
    transition: { duration: 0.8, ease: PREMIUM_EASE },
  },
};

export function Hero() {
  const introReady = useIntroReady();
  const t = useT();

  return (
    <section
      id="inicio"
      className="relative flex h-[100svh] min-h-[640px] w-full items-end overflow-hidden bg-espresso"
    >
      <div className="absolute inset-0 motion-safe:animate-[kenburns_16s_ease-out_forwards]">
        <Image
          src="/images/hero.jpg"
          alt={t.hero.imageAlt}
          fill
          priority
          sizes="100vw"
          className="object-cover"
        />
      </div>
      <div className="absolute inset-0 bg-gradient-to-t from-espresso via-espresso/50 to-espresso/20" />
      <div className="absolute inset-0 bg-gradient-to-r from-espresso/70 via-transparent to-transparent" />

      <motion.div
        variants={container}
        initial="hidden"
        animate={introReady ? "visible" : "hidden"}
        className="container-edge relative z-10 flex flex-col gap-6 pb-24 pt-40 sm:pb-32"
      >
        <motion.span
          variants={item}
          className="font-sans text-xs font-semibold uppercase tracking-[0.35em] text-gold-light"
        >
          {t.hero.kicker}
        </motion.span>
        <motion.h1
          variants={item}
          className="max-w-3xl text-balance font-display text-5xl leading-[1.05] text-cream sm:text-6xl md:text-7xl"
        >
          {t.hero.title}
        </motion.h1>
        <motion.p
          variants={item}
          className="max-w-xl text-balance font-sans text-lg text-cream/80"
        >
          {t.hero.subtitle}
        </motion.p>
        <motion.div variants={item} className="mt-2 flex flex-wrap gap-4">
          <ButtonLink href="#reservar" variant="primary">
            {t.hero.ctaReserve}
          </ButtonLink>
          <ButtonLink href="#menu" variant="outline">
            {t.hero.ctaMenu}
          </ButtonLink>
        </motion.div>
      </motion.div>

      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: introReady ? 1 : 0 }}
        transition={{ delay: 1.1, duration: 0.6 }}
        className="absolute bottom-6 left-1/2 z-10 -translate-x-1/2 text-cream/70"
        aria-hidden
      >
        <motion.div
          animate={{ y: [0, 8, 0] }}
          transition={{ duration: 1.8, repeat: Infinity, ease: "easeInOut" }}
        >
          <ChevronDown className="h-6 w-6" />
        </motion.div>
      </motion.div>
    </section>
  );
}
