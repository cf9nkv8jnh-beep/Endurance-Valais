"use client";

import { useEffect } from "react";

/** À l'arrivée sur une page avec une ancre (#communaute…), défile en douceur depuis le haut jusqu'à elle. */
export default function HashScroll() {
  useEffect(() => {
    const id = decodeURIComponent(window.location.hash.slice(1));
    if (!id || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    // Next garde les pages visitées en mémoire (cachées) : on prend l'ancre réellement visible
    const target = [...document.querySelectorAll<HTMLElement>(`[id="${CSS.escape(id)}"]`)].find((el) => el.offsetParent);
    if (!target) return;
    window.scrollTo({ top: 0, behavior: "instant" });
    // Au chargement direct, le navigateur peut interrompre un défilement lancé trop tôt : on attend un peu,
    // puis on vérifie l'arrivée (sauf si le visiteur a lui-même défilé entre-temps)
    let interrupted = false;
    const stop = () => (interrupted = true);
    const events = ["wheel", "touchmove", "keydown", "pointerdown"] as const;
    events.forEach((e) => window.addEventListener(e, stop, { passive: true, once: true }));
    const go = (behavior: ScrollBehavior) => !interrupted && target.scrollIntoView({ behavior });
    const start = setTimeout(() => go("smooth"), 200);
    const check = setTimeout(() => {
      const gap = target.getBoundingClientRect().top - parseFloat(getComputedStyle(target).scrollMarginTop);
      if (Math.abs(gap) > 8) go("instant");
    }, 1800);
    return () => {
      clearTimeout(start);
      clearTimeout(check);
      events.forEach((e) => window.removeEventListener(e, stop));
    };
  }, []);

  return null;
}
