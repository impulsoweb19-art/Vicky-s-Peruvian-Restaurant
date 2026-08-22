"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { Menu, X } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";
import { ButtonLink } from "@/components/ui/Button";
import { LanguageSwitcher } from "@/components/i18n/LanguageSwitcher";
import { useI18n } from "@/components/i18n/I18nProvider";
import { business } from "@/content/site";
import { cn } from "@/lib/utils";

export function Header() {
  const { t } = useI18n();
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  const navLinks = [
    { href: "#historia", label: t.nav.story },
    { href: "#menu", label: t.nav.menu },
    { href: "#galeria", label: t.nav.gallery },
    { href: "#resenas", label: t.nav.reviews },
    { href: "#ubicacion", label: t.nav.location },
  ];

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header
      className={cn(
        "fixed inset-x-0 top-0 z-50 transition-all duration-500 ease-out",
        scrolled
          ? "bg-cream/80 shadow-[0_4px_30px_-10px_rgba(36,23,18,0.25)] backdrop-blur-md"
          : "bg-transparent"
      )}
    >
      <div className="container-edge flex items-center justify-between gap-4 py-4">
        {/* Zona izquierda: selector de idioma + logo */}
        <div className="flex items-center gap-3 sm:gap-4">
          <LanguageSwitcher scrolled={scrolled} />
          <Link
            href="#inicio"
            className={cn(
              "font-display text-lg font-semibold tracking-wide transition-colors",
              scrolled ? "text-espresso" : "text-cream"
            )}
          >
            {business.shortName}
            <span className={scrolled ? "text-crimson" : "text-gold"}>.</span>
          </Link>
        </div>

        <nav className="hidden items-center gap-8 lg:flex">
          {navLinks.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className={cn(
                "font-sans text-sm font-medium uppercase tracking-[0.08em] transition-colors",
                scrolled
                  ? "text-espresso/80 hover:text-crimson"
                  : "text-cream/90 hover:text-gold"
              )}
            >
              {link.label}
            </a>
          ))}
        </nav>

        <div className="hidden lg:block">
          <ButtonLink href="#reservar" variant={scrolled ? "primary" : "gold"}>
            {t.nav.reserve}
          </ButtonLink>
        </div>

        <button
          type="button"
          aria-label={open ? t.nav.closeMenu : t.nav.openMenu}
          aria-expanded={open}
          onClick={() => setOpen((v) => !v)}
          className={cn("lg:hidden", scrolled ? "text-espresso" : "text-cream")}
        >
          {open ? <X className="h-7 w-7" /> : <Menu className="h-7 w-7" />}
        </button>
      </div>

      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: "auto", opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
            className="overflow-hidden bg-cream lg:hidden"
          >
            <nav className="container-edge flex flex-col gap-1 pb-6">
              {navLinks.map((link) => (
                <a
                  key={link.href}
                  href={link.href}
                  onClick={() => setOpen(false)}
                  className="border-b border-espresso/10 py-3 font-sans text-base font-medium text-espresso"
                >
                  {link.label}
                </a>
              ))}
              <div className="pt-4">
                <ButtonLink
                  href="#reservar"
                  className="w-full"
                  onClick={() => setOpen(false)}
                >
                  {t.nav.reserve}
                </ButtonLink>
              </div>
            </nav>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
