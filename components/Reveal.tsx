"use client";

import { useEffect, useRef, type ReactNode } from "react";

/**
 * Fait apparaître son contenu en douceur (léger fondu + glissement vers le haut)
 * quand il entre dans l'écran au défilement.
 * - le contenu déjà visible au chargement n'est pas animé (pas de clignotement) ;
 * - désactivé si le visiteur a demandé moins d'animations (voir app/globals.css) ;
 * - sans JavaScript, le contenu reste simplement visible.
 */
export default function Reveal({ children, className = "" }: { children: ReactNode; className?: string }) {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el || el.dataset.reveal === "shown") return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    // Déjà à l'écran au chargement : on ne cache rien
    if (el.getBoundingClientRect().top < window.innerHeight * 0.9) return;

    el.dataset.reveal = "pending";
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          el.dataset.reveal = "shown";
          observer.disconnect();
        }
      },
      { threshold: 0.12, rootMargin: "0px 0px -40px 0px" },
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  return (
    <div ref={ref} className={className}>
      {children}
    </div>
  );
}
