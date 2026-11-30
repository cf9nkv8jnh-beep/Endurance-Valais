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
    const frame = requestAnimationFrame(() => target.scrollIntoView({ behavior: "smooth" }));
    return () => cancelAnimationFrame(frame);
  }, []);

  return null;
}
