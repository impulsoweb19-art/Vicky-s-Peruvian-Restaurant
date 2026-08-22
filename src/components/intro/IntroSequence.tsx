"use client";

import { useEffect, useRef } from "react";
import { gsap } from "gsap";
import { InkaSun } from "@/components/icons/InkaSun";
import { business } from "@/content/site";
import { useT } from "@/components/i18n/I18nProvider";

function splitToChars(text: string) {
  return text.split("");
}

/**
 * Secuencia de apertura (≈3s, saltable con click/tecla/scroll):
 * 1) El sol inca se dibuja con stroke-dashoffset.
 * 2) El nombre del restaurante aparece letra por letra (blur + fade + slide).
 * 3) Un wipe rojo carmesí + dorado cruza la pantalla y revela el Hero real.
 * Todo corre una sola vez por sesión (ver IntroProvider) y respeta
 * prefers-reduced-motion (el provider ni siquiera monta este componente
 * en ese caso).
 */
export function IntroSequence({ onComplete }: { onComplete: () => void }) {
  const t = useT();
  const rootRef = useRef<HTMLDivElement>(null);
  const sunWrapRef = useRef<HTMLDivElement>(null);
  const contentRef = useRef<HTMLDivElement>(null);
  const nameRef = useRef<HTMLHeadingElement>(null);
  const crimsonRef = useRef<HTMLDivElement>(null);
  const goldRef = useRef<HTMLDivElement>(null);
  const progressBarRef = useRef<HTMLDivElement>(null);
  const progressLabelRef = useRef<HTMLSpanElement>(null);
  const timelineRef = useRef<gsap.core.Timeline | null>(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      const sunPaths =
        sunWrapRef.current?.querySelectorAll<SVGGeometryElement>(
          ".inka-sun-path"
        ) ?? [];
      sunPaths.forEach((path) => {
        const length = path.getTotalLength();
        path.style.strokeDasharray = `${length}`;
        path.style.strokeDashoffset = `${length}`;
      });

      const letters =
        nameRef.current?.querySelectorAll<HTMLSpanElement>(".intro-letter") ??
        [];

      gsap.set(letters, { opacity: 0, y: 14, filter: "blur(8px)" });
      gsap.set([crimsonRef.current, goldRef.current], { xPercent: -101 });

      const tl = gsap.timeline({
        onComplete: () => onComplete(),
      });
      timelineRef.current = tl;

      tl.to(
        sunPaths,
        {
          strokeDashoffset: 0,
          duration: 1,
          ease: "power2.inOut",
          stagger: 0.02,
        },
        0
      )
        .call(
          () => sunWrapRef.current?.classList.add("animate-glow"),
          [],
          0.85
        )
        .to(
          letters,
          {
            opacity: 1,
            y: 0,
            filter: "blur(0px)",
            duration: 0.55,
            stagger: 0.025,
            ease: "power2.out",
          },
          0.75
        )
        .to({}, { duration: 0.45 })
        .to(
          [crimsonRef.current, goldRef.current],
          { xPercent: 0, duration: 0.45, ease: "power4.inOut", stagger: 0.08 }
        )
        .to(
          contentRef.current,
          { opacity: 0, duration: 0.15 },
          "<0.2"
        )
        .to(
          [crimsonRef.current, goldRef.current],
          {
            xPercent: 101,
            duration: 0.5,
            ease: "power4.inOut",
            stagger: 0.08,
          },
          "+=0.05"
        );

      const progress = { value: 0 };
      gsap.to(progress, {
        value: 100,
        duration: tl.duration(),
        ease: "none",
        onUpdate: () => {
          const pct = Math.round(progress.value);
          if (progressBarRef.current) {
            progressBarRef.current.style.width = `${pct}%`;
          }
          if (progressLabelRef.current) {
            progressLabelRef.current.textContent = `${pct}%`.padStart(4, " ");
          }
        },
      });

      const skip = () => {
        tl.timeScale(10);
      };

      window.addEventListener("wheel", skip, { passive: true, once: true });
      window.addEventListener("touchmove", skip, { passive: true, once: true });
      window.addEventListener("keydown", skip, { once: true });
      rootRef.current?.addEventListener("click", skip, { once: true });

      return () => {
        window.removeEventListener("wheel", skip);
        window.removeEventListener("touchmove", skip);
        window.removeEventListener("keydown", skip);
      };
    }, rootRef);

    return () => ctx.revert();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  return (
    <div
      ref={rootRef}
      role="button"
      tabIndex={0}
      aria-label={t.intro.skip}
      className="fixed inset-0 z-[100] cursor-pointer overflow-hidden bg-espresso"
    >
      <div
        ref={contentRef}
        className="flex h-full w-full flex-col items-center justify-center gap-8 px-6"
      >
        <div
          ref={sunWrapRef}
          className="h-24 w-24 text-gold sm:h-28 sm:w-28"
        >
          <InkaSun className="h-full w-full" />
        </div>
        <h1
          ref={nameRef}
          className="text-balance text-center font-display text-2xl tracking-[0.02em] text-cream sm:text-4xl"
        >
          {splitToChars(business.name).map((char, i) => (
            <span
              key={i}
              className="intro-letter inline-block"
              style={{ whiteSpace: char === " " ? "pre" : "normal" }}
            >
              {char}
            </span>
          ))}
        </h1>
      </div>

      {/* Wipe: dorado detrás, carmesí delante */}
      <div
        ref={goldRef}
        className="pointer-events-none absolute inset-0 z-10 bg-gold"
      />
      <div
        ref={crimsonRef}
        className="pointer-events-none absolute inset-0 z-20 bg-crimson"
      />

      {/* Barra de progreso + contador, esquina inferior */}
      <div className="pointer-events-none absolute bottom-6 left-0 right-0 z-30 flex items-center justify-between px-6 sm:bottom-10 sm:px-10">
        <span className="font-sans text-[10px] uppercase tracking-[0.3em] text-cream/60">
          {t.intro.loading}
        </span>
        <span
          ref={progressLabelRef}
          className="font-sans text-[10px] uppercase tracking-[0.3em] text-gold-light"
        >
          0%
        </span>
      </div>
      <div className="pointer-events-none absolute bottom-3 left-6 right-6 z-30 h-px bg-cream/15 sm:bottom-6 sm:left-10 sm:right-10">
        <div ref={progressBarRef} className="h-full w-0 bg-gold" />
      </div>
    </div>
  );
}
