"use client";

import { useCallback, useEffect, useRef, useState, useSyncExternalStore } from "react";
import { ChevronLeft, ChevronRight } from "lucide-react";
import CourseCard, { type CourseCardLabels } from "@/components/CourseCard";
import SlideIndicator from "@/components/SlideIndicator";
import type { CourseSummary } from "@/data/courses";
import { t } from "@/i18n/config";
import type { Dictionary } from "@/i18n/dictionaries";

// Cartes visibles : 3 sur ordinateur, 2 sur tablette, 1 sur mobile (mêmes seuils que les classes lg: et sm: plus bas)
const DESKTOP = "(min-width: 64rem)";
const TABLET = "(min-width: 40rem)";
const subscribePerPage = (onChange: () => void) => {
  const queries = [DESKTOP, TABLET].map((q) => window.matchMedia(q));
  queries.forEach((q) => q.addEventListener("change", onChange));
  return () => queries.forEach((q) => q.removeEventListener("change", onChange));
};
const getPerPage = () => (window.matchMedia(DESKTOP).matches ? 3 : window.matchMedia(TABLET).matches ? 2 : 1);
const getServerPerPage = () => 3;

/** Délai (ms) sans mouvement après lequel le défilement est considéré comme terminé. */
const SETTLE_MS = 200;
/** Durée (ms) du défilement d'une position à l'autre. */
const SLIDE_MS = 400;
const easeInOut = (x: number) => (x < 0.5 ? 2 * x * x : 1 - (-2 * x + 2) ** 2 / 2);

/**
 * Carrousel horizontal des courses, une carte à la fois et en boucle.
 * - 3 cartes visibles (ordinateur), 2 (tablette) ou 1 (mobile)
 * - positions possibles : nombre de courses - cartes visibles + 1 (la dernière n'a pas d'espace vide à droite)
 * - défilement tactile / molette natif, aligné sur les cartes ; l'indicateur suit la position affichée
 */
export default function CourseCarousel({
  courses,
  labels,
  cardLabels,
}: {
  courses: CourseSummary[];
  labels: Dictionary["carousel"];
  cardLabels: CourseCardLabels;
}) {
  const trackRef = useRef<HTMLUListElement>(null);
  const perPage = useSyncExternalStore(subscribePerPage, getPerPage, getServerPerPage);
  const count = Math.max(1, courses.length - perPage + 1);
  const [position, setPosition] = useState(0);
  // Animation en cours (flèche ou trait) : l'indicateur montre déjà la position d'arrivée
  const frame = useRef<number | null>(null);
  const settleTimer = useRef<ReturnType<typeof setTimeout>>(undefined);

  /** Défilement (px) de chaque position : celui de sa première carte, au plus loin la fin du contenu. */
  const offsets = useCallback(() => {
    const track = trackRef.current;
    if (!track) return [];
    const cards = [...track.children] as HTMLElement[];
    const end = track.scrollWidth - track.clientWidth;
    return Array.from({ length: count }, (_, i) =>
      i === count - 1 ? end : Math.min(cards[i].offsetLeft - cards[0].offsetLeft, end),
    );
  }, [count]);

  /** Met l'indicateur sur la position la plus proche du défilement actuel. */
  const sync = useCallback(() => {
    const track = trackRef.current;
    if (!track || frame.current !== null) return;
    const gaps = offsets().map((left) => Math.abs(left - track.scrollLeft));
    setPosition(Math.max(0, gaps.indexOf(Math.min(...gaps))));
  }, [offsets]);

  /** Arrête l'animation et rend l'alignement natif (doigt, molette). */
  const stop = useCallback(() => {
    if (frame.current !== null) cancelAnimationFrame(frame.current);
    frame.current = null;
    if (trackRef.current) trackRef.current.style.scrollSnapType = "";
  }, []);

  useEffect(() => {
    const onResize = () => {
      stop();
      clearTimeout(settleTimer.current);
      settleTimer.current = setTimeout(sync, SETTLE_MS);
    };
    onResize();
    window.addEventListener("resize", onResize);
    return () => {
      window.removeEventListener("resize", onResize);
      clearTimeout(settleTimer.current);
      stop();
    };
  }, [stop, sync]);

  /** Va à la position n° i, en boucle (après la dernière : la première, et inversement). */
  const goTo = (i: number) => {
    const track = trackRef.current;
    if (!track) return;
    const next = ((i % count) + count) % count;
    const from = track.scrollLeft;
    const to = offsets()[next];
    stop();
    setPosition(next);
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      track.scrollLeft = to;
      return;
    }
    // Animation maison (durée fixe) ; l'alignement natif est suspendu pendant ce temps
    track.style.scrollSnapType = "none";
    let start: number | null = null;
    const step = (time: number) => {
      start ??= time;
      const progress = Math.min(1, (time - start) / SLIDE_MS);
      track.scrollLeft = from + (to - from) * easeInOut(progress);
      if (progress < 1) frame.current = requestAnimationFrame(step);
      else stop();
    };
    frame.current = requestAnimationFrame(step);
  };

  // Après un changement de largeur, la position mémorisée peut dépasser la dernière (le temps d'un rendu)
  const current = Math.min(position, count - 1);
  // Un trait par position, nommé d'après sa première carte visible
  const indicatorLabels = courses.slice(0, count).map((c) => t(labels.goTo, { name: c.name }));

  const arrowClass =
    "flex h-10 w-10 items-center justify-center rounded-md bg-black text-white transition-colors duration-200 hover:bg-gray-700";

  return (
    <div>
      <ul
        ref={trackRef}
        onScroll={sync}
        onWheel={stop}
        onTouchStart={stop}
        aria-label={labels.label}
        // Marge intérieure = espace entre les cartes : la carte voisine ne dépasse pas sur les bords
        className="relative -mx-6 -my-3 flex snap-x snap-mandatory scroll-px-6 gap-6 overflow-x-auto px-6 pb-6 pt-3 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden"
      >
        {courses.map((course, i) => (
          <li
            key={course.slug}
            className="flex w-full shrink-0 snap-start sm:w-[calc((100%-1.5rem)/2)] lg:w-[calc((100%-3rem)/3)]"
          >
            <CourseCard course={course} labels={cardLabels} revealIndex={i} className="w-full" />
          </li>
        ))}
      </ul>

      {count > 1 && (
        <div className="mt-4 flex flex-col items-center gap-3">
          <div className="flex gap-2">
            <button type="button" aria-label={labels.previous} onClick={() => goTo(current - 1)} className={arrowClass}>
              <ChevronLeft aria-hidden className="h-5 w-5" />
            </button>
            <button type="button" aria-label={labels.next} onClick={() => goTo(current + 1)} className={arrowClass}>
              <ChevronRight aria-hidden className="h-5 w-5" />
            </button>
          </div>
          <SlideIndicator labels={indicatorLabels} active={current} onSelect={goTo} />
        </div>
      )}
    </div>
  );
}
