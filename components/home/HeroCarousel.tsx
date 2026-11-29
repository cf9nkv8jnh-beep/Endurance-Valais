"use client";

import Image from "next/image";
import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import { ChevronLeft, ChevronRight } from "lucide-react";
import { t } from "@/i18n/config";
import type { Dictionary } from "@/i18n/dictionaries";

/** Durée d'affichage de chaque diapositive. */
const AUTOPLAY_MS = 7000;
/** Distance minimale (px) d'un glissement au doigt pour changer de diapositive. */
const SWIPE_PX = 50;

/** Une diapositive, déjà préparée par la page d'accueil (textes traduits, liens). */
export type HeroSlide = {
  id: string;
  photo: string;
  alt: string;
  kicker: string;
  title: string;
  /** Ligne sous le titre (ex. date et lieu de la prochaine course). */
  details?: string;
  button: string;
  href: string;
};

/**
 * Grand carrousel de photos de la page d'accueil.
 * - texte aligné à gauche (surtitre rouge, grand titre, bouton rouge), partie droite de la photo libre
 * - fondu toutes les 7 secondes, pause au survol, flèches, points, glissement tactile
 * - la 1re photo est chargée en priorité ; les autres seulement quand elles vont s'afficher
 */
export default function HeroCarousel({ slides, labels }: { slides: HeroSlide[]; labels: Dictionary["hero"] }) {
  const count = slides.length;
  // Diapositive affichée + celle d'avant (gardée le temps du fondu de sortie)
  const [{ index, previous }, setPosition] = useState<{ index: number; previous: number | null }>({
    index: 0,
    previous: null,
  });
  const [paused, setPaused] = useState(false);
  const touchStartX = useRef<number | null>(null);

  const goTo = (i: number) => setPosition((p) => ({ index: ((i % count) + count) % count, previous: p.index }));

  // Défilement automatique
  useEffect(() => {
    if (paused || count < 2) return;
    const id = setTimeout(() => setPosition((p) => ({ index: (p.index + 1) % count, previous: p.index })), AUTOPLAY_MS);
    return () => clearTimeout(id);
  }, [index, paused, count]);

  if (count === 0) return null;
  const current = slides[index];
  // Photos montées : l'affichée, la suivante (préchargée) et celle qui disparaît en fondu
  const mounted = new Set([index, (index + 1) % count]);
  if (previous !== null) mounted.add(previous);

  return (
    <section
      aria-roledescription="carousel"
      aria-label={labels.slides}
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
      onTouchStart={(e) => (touchStartX.current = e.touches[0].clientX)}
      onTouchEnd={(e) => {
        if (touchStartX.current === null) return;
        const dx = e.changedTouches[0].clientX - touchStartX.current;
        if (Math.abs(dx) > SWIPE_PX) goTo(index + (dx < 0 ? 1 : -1));
        touchStartX.current = null;
      }}
      className="relative flex min-h-svh overflow-hidden bg-black text-white"
    >
      {/* Photos (fondu enchaîné) */}
      {slides.map((s, i) => (
        <div
          key={s.id}
          aria-hidden={i !== index}
          className={`absolute inset-0 transition-opacity duration-1000 ease-in-out ${i === index ? "opacity-100" : "opacity-0"}`}
        >
          {mounted.has(i) && (
            <Image src={s.photo} alt={s.alt} fill sizes="100vw" preload={i === 0} className="object-cover" />
          )}
        </div>
      ))}

      {/* Ombre sombre à gauche (lisibilité du texte) et en haut (barre de navigation transparente) */}
      <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/75 via-black/30 to-transparent md:bg-gradient-to-r md:from-black/70 md:via-black/25 md:to-transparent" />
      <div className="pointer-events-none absolute inset-x-0 top-0 h-44 bg-gradient-to-b from-black/70 via-black/30 to-transparent" />

      {/* Texte de la diapositive : à gauche, en bas sur mobile, centré verticalement sur ordinateur */}
      <div className="relative z-10 mx-auto flex w-full max-w-7xl items-end px-6 pb-28 pt-36 md:items-center md:px-10 md:pb-24">
        <div key={current.id} aria-live={paused ? "polite" : "off"} className="animate-fade-in max-w-xl">
          <p className="text-sm font-bold uppercase tracking-[0.2em] text-rouge md:text-base">{current.kicker}</p>
          <h2 className="mt-3 text-5xl uppercase md:text-7xl">{current.title}</h2>
          {current.details && <p className="mt-4 text-base text-white/85 md:text-lg">{current.details}</p>}
          <Link href={current.href} className="btn btn-rouge mt-8">
            {current.button}
            <ChevronRight aria-hidden className="h-4 w-4" />
          </Link>
        </div>
      </div>

      {/* Navigation : flèches + points (point actif en rouge) */}
      {count > 1 && (
        <div className="absolute inset-x-0 bottom-6 z-10 flex items-center justify-center gap-4">
          <button
            type="button"
            aria-label={labels.previous}
            onClick={() => goTo(index - 1)}
            className="flex h-9 w-9 items-center justify-center bg-black/70 transition-colors duration-200 hover:bg-black"
          >
            <ChevronLeft aria-hidden className="h-5 w-5" />
          </button>
          <div className="flex gap-2">
            {slides.map((s, i) => (
              <button
                key={s.id}
                type="button"
                aria-label={t(labels.goTo, { name: s.kicker })}
                aria-current={i === index}
                onClick={() => goTo(i)}
                className="flex h-6 w-6 items-center justify-center"
              >
                <span
                  className={`block h-2.5 w-2.5 rounded-full transition-colors duration-300 ${i === index ? "bg-rouge" : "bg-white/60 hover:bg-white"}`}
                />
              </button>
            ))}
          </div>
          <button
            type="button"
            aria-label={labels.next}
            onClick={() => goTo(index + 1)}
            className="flex h-9 w-9 items-center justify-center bg-rouge transition-colors duration-200 hover:bg-rouge-fonce"
          >
            <ChevronRight aria-hidden className="h-5 w-5" />
          </button>
        </div>
      )}
    </section>
  );
}
