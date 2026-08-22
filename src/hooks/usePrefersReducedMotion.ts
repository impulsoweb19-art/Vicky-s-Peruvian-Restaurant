"use client";

import { useSyncExternalStore } from "react";

const QUERY = "(prefers-reduced-motion: reduce)";

function subscribe(callback: () => void) {
  const mql = window.matchMedia(QUERY);
  mql.addEventListener("change", callback);
  return () => mql.removeEventListener("change", callback);
}

function getSnapshot() {
  return window.matchMedia(QUERY).matches;
}

function getServerSnapshot() {
  return false;
}

/**
 * Detecta si el usuario activó "reducir movimiento" en su sistema operativo.
 * Se implementa con useSyncExternalStore (en vez de useState + useEffect)
 * para suscribirse correctamente a la media query sin renders en cascada
 * y sin desajustes de hidratación entre servidor y cliente.
 */
export function usePrefersReducedMotion() {
  return useSyncExternalStore(subscribe, getSnapshot, getServerSnapshot);
}
