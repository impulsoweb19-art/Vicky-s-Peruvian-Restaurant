"use client";

import { createContext, useContext, type ReactNode } from "react";
import type { Lang } from "@/content/site";
import type { Dictionary } from "@/content/dictionaries";

type I18nValue = { lang: Lang; t: Dictionary };

const I18nContext = createContext<I18nValue | null>(null);

/**
 * Pone el idioma activo y sus textos a disposición de toda la interfaz,
 * para no tener que ir pasándolos manualmente de componente en componente.
 * El diccionario se resuelve en el servidor (a partir de la ruta /en o /es)
 * y se entrega ya listo a los componentes de cliente.
 */
export function I18nProvider({
  lang,
  dictionary,
  children,
}: {
  lang: Lang;
  dictionary: Dictionary;
  children: ReactNode;
}) {
  return (
    <I18nContext.Provider value={{ lang, t: dictionary }}>
      {children}
    </I18nContext.Provider>
  );
}

export function useI18n(): I18nValue {
  const value = useContext(I18nContext);
  if (!value) {
    throw new Error("useI18n debe usarse dentro de <I18nProvider>");
  }
  return value;
}

/** Atajo cuando solo se necesitan los textos. */
export function useT(): Dictionary {
  return useI18n().t;
}
