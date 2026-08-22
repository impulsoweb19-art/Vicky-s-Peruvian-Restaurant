"use client";

import { useEffect, useRef } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { usePrefersReducedMotion } from "./usePrefersReducedMotion";

gsap.registerPlugin(ScrollTrigger);

type RevealOptions = {
  y?: number;
  duration?: number;
  stagger?: number;
  start?: string;
};

/**
 * Revela elementos hijos (selector `.reveal-item` dentro del contenedor)
 * con un fade + slide-up escalonado cuando entran en el viewport.
 * Si el usuario prefiere movimiento reducido, los elementos aparecen
 * directamente sin animar.
 */
export function useScrollReveal<T extends HTMLElement>({
  y = 40,
  duration = 0.9,
  stagger = 0.12,
  start = "top 80%",
}: RevealOptions = {}) {
  const ref = useRef<T>(null);
  const prefersReducedMotion = usePrefersReducedMotion();

  useEffect(() => {
    if (!ref.current) return;

    if (prefersReducedMotion) {
      gsap.set(ref.current.querySelectorAll(".reveal-item"), { opacity: 1, y: 0 });
      return;
    }

    const ctx = gsap.context(() => {
      const items = ref.current?.querySelectorAll(".reveal-item");
      if (!items?.length) return;
      gsap.set(items, { opacity: 0, y });
      gsap.to(items, {
        opacity: 1,
        y: 0,
        duration,
        stagger,
        ease: "power3.out",
        scrollTrigger: {
          trigger: ref.current,
          start,
        },
      });
    }, ref);

    return () => ctx.revert();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [prefersReducedMotion]);

  return ref;
}
