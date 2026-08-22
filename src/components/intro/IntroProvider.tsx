"use client";

import {
  createContext,
  useContext,
  useEffect,
  useState,
  type ReactNode,
} from "react";
import { IntroSequence } from "./IntroSequence";
import { usePrefersReducedMotion } from "@/hooks/usePrefersReducedMotion";

const SESSION_KEY = "vickys-intro-seen";

type IntroPhase = "pending" | "playing" | "done";

const IntroContext = createContext<boolean>(true);

/** Componentes como el Hero lo usan para saber cuándo arrancar su propia
 * coreografía de entrada (justo cuando el wipe de la intro termina). */
export function useIntroReady() {
  return useContext(IntroContext);
}

export function IntroProvider({ children }: { children: ReactNode }) {
  const [phase, setPhase] = useState<IntroPhase>("pending");
  const prefersReducedMotion = usePrefersReducedMotion();

  useEffect(() => {
    let alreadySeen = false;
    try {
      alreadySeen = sessionStorage.getItem(SESSION_KEY) === "1";
    } catch {
      // sessionStorage puede fallar en navegación privada; degradamos con gracia.
      alreadySeen = false;
    }

    if (alreadySeen || prefersReducedMotion) {
      // Lectura de sessionStorage/matchMedia: solo puede resolverse en el
      // cliente después del montaje, por eso el setState vive en el efecto
      // (no hay forma de calcularlo de forma segura durante el render/SSR).
      // eslint-disable-next-line react-hooks/set-state-in-effect
      setPhase("done");
      return;
    }

    try {
      sessionStorage.setItem(SESSION_KEY, "1");
    } catch {
      /* no-op */
    }
    // Pequeño respiro para evitar un parpadeo de contenido sin estilo.
    const id = requestAnimationFrame(() => setPhase("playing"));
    return () => cancelAnimationFrame(id);
  }, [prefersReducedMotion]);

  return (
    <IntroContext.Provider value={phase === "done"}>
      {phase === "pending" && (
        // Telón que evita ver el Hero antes de que arranque la intro.
        // `intro-shield` incluye un failsafe en CSS: si el JS nunca llega a
        // ejecutarse (chunk fallido, conexión mala, JS desactivado), el
        // telón se desvanece solo y el contenido — que ya viene renderizado
        // desde el servidor — queda visible igual.
        <div aria-hidden className="intro-shield fixed inset-0 z-[100] bg-espresso" />
      )}
      {phase === "playing" && (
        <IntroSequence onComplete={() => setPhase("done")} />
      )}
      {children}
    </IntroContext.Provider>
  );
}
