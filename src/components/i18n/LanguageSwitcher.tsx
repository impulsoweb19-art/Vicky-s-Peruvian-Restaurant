"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useI18n } from "./I18nProvider";
import { LANGS, type Lang } from "@/content/site";
import { cn } from "@/lib/utils";

/**
 * Cambia entre /en y /es conservando el resto de la ruta.
 * Se usan enlaces reales (no un botón con estado) para que cada idioma tenga
 * su propia dirección: así Google puede indexar ambas versiones y el visitante
 * puede compartir el enlace en su idioma.
 */
export function LanguageSwitcher({
  scrolled,
  className,
}: {
  scrolled?: boolean;
  className?: string;
}) {
  const { lang, t } = useI18n();
  const pathname = usePathname();

  function hrefFor(target: Lang) {
    if (!pathname) return `/${target}`;
    const segments = pathname.split("/");
    // pathname siempre empieza con "/", así que segments[1] es el idioma.
    segments[1] = target;
    return segments.join("/") || `/${target}`;
  }

  return (
    <div
      className={cn(
        "flex items-center overflow-hidden rounded-full border text-[11px] font-semibold uppercase tracking-[0.1em] transition-colors duration-300",
        scrolled ? "border-espresso/25" : "border-cream/35",
        className
      )}
      role="group"
      aria-label={t.language.label}
    >
      {LANGS.map((code) => {
        const isActive = code === lang;
        return (
          <Link
            key={code}
            href={hrefFor(code)}
            hrefLang={code}
            aria-current={isActive ? "true" : undefined}
            className={cn(
              "px-2.5 py-1.5 transition-colors duration-300",
              isActive
                ? "bg-gold text-espresso"
                : scrolled
                  ? "text-espresso/60 hover:text-crimson"
                  : "text-cream/70 hover:text-gold"
            )}
          >
            {code.toUpperCase()}
            <span className="sr-only">
              {isActive ? "" : ` — ${t.language.switchTo}`}
            </span>
          </Link>
        );
      })}
    </div>
  );
}
