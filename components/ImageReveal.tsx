"use client";

import { useEffect } from "react";

/**
 * Apparition progressive des photos au défilement, pour tout le site (monté une fois dans le layout).
 *
 * Utilisation : mettre `data-reveal-img="" suppressHydrationWarning` sur le conteneur d'une photo
 * (et éventuellement `style={{ "--delai": "100ms" }}` pour la décaler).
 * - photo déjà visible au chargement → affichée directement, sans animation ;
 * - sinon elle est cachée puis apparaît (fondu + glissement de 20 px) quand elle entre dans l'écran ;
 * - une seule fois par photo ; les photos ajoutées plus tard (changement de page) sont prises en compte ;
 * - sans JavaScript ou avec la réduction des animations, les photos restent simplement visibles.
 */
export default function ImageReveal() {
  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    const io = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (!entry.isIntersecting) continue;
          (entry.target as HTMLElement).dataset.revealImg = "shown";
          io.unobserve(entry.target);
        }
      },
      { threshold: 0.15 },
    );

    const isOnScreen = (el: Element) => {
      const r = el.getBoundingClientRect();
      return r.bottom > 0 && r.top < window.innerHeight && r.right > 0 && r.left < window.innerWidth;
    };

    // Traite les photos pas encore affichées (attribut vide, ou « pending » si l'effet est relancé)
    const scan = () => {
      document.querySelectorAll<HTMLElement>('[data-reveal-img=""], [data-reveal-img="pending"]').forEach((el) => {
        if (el.dataset.revealImg === "" && isOnScreen(el)) {
          el.dataset.revealImg = "shown";
        } else {
          el.dataset.revealImg = "pending";
          io.observe(el);
        }
      });
    };

    scan();
    const mo = new MutationObserver(scan);
    mo.observe(document.body, { childList: true, subtree: true });

    return () => {
      mo.disconnect();
      io.disconnect();
    };
  }, []);

  return null;
}
