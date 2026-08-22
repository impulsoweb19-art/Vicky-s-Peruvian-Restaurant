"use client";

import Image from "next/image";
import { useRef } from "react";
import { motion, useMotionValue, useSpring, useTransform } from "framer-motion";
import type { MenuItem } from "@/content/site";
import { useI18n } from "@/components/i18n/I18nProvider";

export function MenuCard({ item }: { item: MenuItem }) {
  const { lang } = useI18n();
  const copy = item[lang];

  const cardRef = useRef<HTMLDivElement>(null);
  const mouseX = useMotionValue(0.5);
  const mouseY = useMotionValue(0.5);

  const rotateX = useSpring(useTransform(mouseY, [0, 1], [8, -8]), {
    stiffness: 200,
    damping: 20,
  });
  const rotateY = useSpring(useTransform(mouseX, [0, 1], [-8, 8]), {
    stiffness: 200,
    damping: 20,
  });

  function handleMouseMove(e: React.MouseEvent<HTMLDivElement>) {
    const rect = cardRef.current?.getBoundingClientRect();
    if (!rect) return;
    mouseX.set((e.clientX - rect.left) / rect.width);
    mouseY.set((e.clientY - rect.top) / rect.height);
  }

  function handleMouseLeave() {
    mouseX.set(0.5);
    mouseY.set(0.5);
  }

  return (
    <motion.div
      layout
      initial={{ opacity: 0, y: 24 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -16 }}
      transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
      style={{ perspective: 1000 }}
      className="group"
    >
      <motion.div
        ref={cardRef}
        onMouseMove={handleMouseMove}
        onMouseLeave={handleMouseLeave}
        style={{ rotateX, rotateY, transformStyle: "preserve-3d" }}
        className="relative overflow-hidden rounded-3xl bg-espresso shadow-[0_20px_50px_-25px_rgba(36,23,18,0.5)]"
      >
        <div className="relative aspect-[4/3] overflow-hidden">
          <Image
            src={item.image}
            alt={copy.name}
            fill
            sizes="(min-width: 1024px) 30vw, 90vw"
            className="object-cover transition-transform duration-700 ease-out group-hover:scale-110"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-espresso via-espresso/10 to-transparent" />
          <span className="absolute right-4 top-4 rounded-full bg-cream/95 px-3 py-1 font-display text-sm font-semibold text-crimson">
            {item.price}
          </span>
        </div>
        <div className="p-6" style={{ transform: "translateZ(30px)" }}>
          <h3 className="font-display text-xl text-cream">{copy.name}</h3>
          <p className="mt-2 text-sm leading-relaxed text-cream/70">
            {copy.description}
          </p>
        </div>
      </motion.div>
    </motion.div>
  );
}
