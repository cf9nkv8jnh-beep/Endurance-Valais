"use client";

import Image from "next/image";
import Link from "next/link";
import { useEffect, useRef, useState, useSyncExternalStore } from "react";
import { ChevronLeft, ChevronRight } from "lucide-react";
import Logo from "@/components/Logo";
import { SITE } from "@/data/site";
import { t } from "@/i18n/config";
import type { CourseSummary } from "@/data/courses";
import type { Dictionary } from "@/i18n/dictionaries";

/** Durée d'affichage de chaque diapositive. */
const AUTOPLAY_MS = 8000;
/** Distance minimale (px) d'un glissement au doigt pour changer de diapositive. */
const SWIPE_PX = 50;
/**
 * Quand afficher l'image « poster » au lieu de la vidéo :
 * petits écrans (économie de données) et visiteurs qui préfèrent moins d'animations.
 */
const POSTER_ONLY_QUERY = "(max-width: 767px), (prefers-reduced-motion: reduce)";

/** true si la requête média correspond (false côté serveur → le serveur rend les posters). */
function useMediaQuery(query: string) {
  return useSyncExternalStore(
    (onChange) => {
      const mql = window.matchMedia(query);
      mql.addEventListener("change", onChange);
      return () => mql.removeEventListener("change", onChange);
    },
    () => window.matchMedia(query).matches,
    () => true,
  );
}

/**
 * Grand carrousel de la page d'accueil : une vidéo par course (les plus dures du catalogue).
 * - changement de diapositive toutes les 8 secondes, en fondu ; pause au survol
 * - flèches, points de navigation, glissement tactile
 * - seules la vidéo affichée et la suivante sont chargées
 * - poster à la place de la vidéo sur mobile, ou si la vidéo ne se charge pas
 */
export default function HeroCarousel({
  slides,
  labels,
  detailsLabel,
}: {
  slides: CourseSummary[];
  labels: Dictionary["hero"];
  detailsLabel: string;
}) {
  const count = slides.length;
  // Diapositive affichée + celle affichée juste avant (gardée le temps du fondu de sortie)
  const [{ index, previous }, setPosition] = useState<{ index: number; previous: number | null }>({
    index: 0,
    previous: null,
  });
  const [paused, setPaused] = useState(false);
  // Vidéos qui n'ont pas pu être lues → on affiche leur poster
  const [failed, setFailed] = useState<Set<string>>(() => new Set());
  const posterOnly = useMediaQuery(POSTER_ONLY_QUERY);
  const touchStartX = useRef<number | null>(null);

  const goTo = (i: number) =>
    setPosition((p) => ({ index: ((i % count) + count) % count, previous: p.index }));

  // Défilement automatique
  useEffect(() => {
    if (paused || count < 2) return;
    const id = setTimeout(
      () => setPosition((p) => ({ index: (p.index + 1) % count, previous: p.index })),
      AUTOPLAY_MS,
    );
    return () => clearTimeout(id);
  }, [index, paused, count]);

  if (count === 0) return null;
  const current = slides[index];
  // Vidéos chargées : l'affichée et la suivante (+ celle qui est en train de disparaître en fondu)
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
      {/* Vidéos / posters (fondu enchaîné) */}
      {slides.map((s, i) => (
        <div
          key={s.slug}
          aria-hidden={i !== index}
          className={`absolute inset-0 transition-opacity duration-1000 ease-in-out ${i === index ? "opacity-100" : "opacity-0"}`}
        >
          {mounted.has(i) &&
            (s.video && !posterOnly && !failed.has(s.slug) ? (
              <video
                src={s.video}
                poster={s.poster}
                autoPlay
                muted
                loop
                playsInline
                preload="auto"
                onError={() => setFailed((f) => new Set(f).add(s.slug))}
                className="h-full w-full object-cover"
              />
            ) : (
              <Image src={s.poster} alt="" fill sizes="100vw" preload={i === 0} className="object-cover" />
            ))}
        </div>
      ))}

      {/* Voile sombre pour la lisibilité du texte */}
      <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/35 to-black/30 md:bg-gradient-to-r md:from-black/55 md:via-black/20 md:to-black/55" />
      {/* Dégradé sombre en haut : la barre de navigation transparente reste lisible sur toute vidéo */}
      <div className="pointer-events-none absolute inset-x-0 top-0 h-44 bg-gradient-to-b from-black/70 via-black/30 to-transparent" />

      <div className="relative z-10 mx-auto flex w-full max-w-7xl flex-col justify-between gap-10 px-6 pb-28 pt-36 md:flex-row md:items-center md:px-10 md:pb-24 md:pt-20">
        {/* Gauche : titre du site, avec le logo */}
        <div className="my-auto text-center md:my-0 md:max-w-md md:text-left">
          <h1 className="flex items-center justify-center gap-4 text-3xl uppercase md:justify-start md:text-5xl">
            <Logo className="h-9 w-9 shrink-0 md:h-12 md:w-12" />
            {SITE.name}
          </h1>
          <p className="mt-4 text-base text-white/90 md:text-lg">
            {labels.tagline1} {labels.tagline2}
          </p>
        </div>

        {/* Droite (en bas sur mobile) : la course de la diapositive */}
        <div key={current.slug} aria-live={paused ? "polite" : "off"} className="animate-fade-in md:max-w-sm md:text-right">
          <p>
            <span className="rounded-sm bg-white px-2 py-0.5 text-xs font-semibold text-black">{current.dateLabel}</span>
          </p>
          <h2 className="mt-3 text-3xl uppercase md:text-5xl">{current.name}</h2>
          <p className="mt-2 text-sm text-white/80">{current.place}</p>
          <Link
            href={current.href}
            className="btn btn-rouge mt-6 pr-5"
          >
            {detailsLabel}
            <ChevronRight aria-hidden className="h-4 w-4" />
          </Link>
        </div>
      </div>

      {/* Navigation : flèches + points */}
      {count > 1 && (
        <div className="absolute inset-x-0 bottom-6 z-10 flex items-center justify-center gap-4">
          <button
            type="button"
            aria-label={labels.previous}
            onClick={() => goTo(index - 1)}
            className="flex h-9 w-9 items-center justify-center rounded-md bg-rouge transition-colors duration-200 hover:bg-rouge-fonce"
          >
            <ChevronLeft aria-hidden className="h-5 w-5" />
          </button>
          <div className="flex gap-1.5">
            {slides.map((s, i) => (
              <button
                key={s.slug}
                type="button"
                aria-label={t(labels.goTo, { name: s.name })}
                aria-current={i === index}
                onClick={() => goTo(i)}
                className="flex h-6 items-center"
              >
                <span
                  className={`block h-1 transition-all ${i === index ? "w-8 bg-rouge md:w-12" : "w-4 bg-white/70 hover:bg-white md:w-8"}`}
                />
              </button>
            ))}
          </div>
          <button
            type="button"
            aria-label={labels.next}
            onClick={() => goTo(index + 1)}
            className="flex h-9 w-9 items-center justify-center rounded-md bg-black/80 transition-colors duration-200 hover:bg-black"
          >
            <ChevronRight aria-hidden className="h-5 w-5" />
          </button>
        </div>
      )}
    </section>
  );
}
