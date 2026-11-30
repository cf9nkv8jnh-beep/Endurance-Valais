"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { ChevronLeft, ChevronRight } from "lucide-react";
import CourseCard, { type CourseCardLabels } from "@/components/CourseCard";
import type { CourseSummary } from "@/data/courses";
import { t } from "@/i18n/config";
import type { Dictionary } from "@/i18n/dictionaries";

/** Tolérance (px) pour considérer qu'on est au début / à la fin. */
const EDGE_PX = 2;

/**
 * Carrousel horizontal des courses.
 * - flèches : avancent d'une carte (largeur + espace), sans dépasser la fin du contenu
 * - flèche gauche désactivée au début, flèche droite à la fin
 * - défilement tactile / molette natif, avec alignement sur les cartes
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
  const [active, setActive] = useState(0);
  const [atStart, setAtStart] = useState(true);
  const [atEnd, setAtEnd] = useState(false);

  /** Largeur d'une carte + espace entre les cartes. */
  const stepWidth = (track: HTMLUListElement) => {
    const first = track.children[0] as HTMLElement | undefined;
    const gap = parseFloat(getComputedStyle(track).columnGap) || 0;
    return first ? first.offsetWidth + gap : track.clientWidth;
  };

  /** Défilement maximal : largeur totale du contenu moins la largeur visible. */
  const maxScroll = (track: HTMLUListElement) => track.scrollWidth - track.clientWidth;

  const update = useCallback(() => {
    const track = trackRef.current;
    if (!track) return;
    const end = track.scrollLeft >= maxScroll(track) - EDGE_PX;
    setAtStart(track.scrollLeft <= EDGE_PX);
    setAtEnd(end);
    setActive(end ? courses.length - 1 : Math.round(track.scrollLeft / stepWidth(track)));
  }, [courses.length]);

  useEffect(() => {
    update();
    window.addEventListener("resize", update);
    return () => window.removeEventListener("resize", update);
  }, [update]);

  const scrollToPosition = (left: number) => {
    const track = trackRef.current;
    if (!track) return;
    track.scrollTo({ left: Math.min(Math.max(0, left), maxScroll(track)), behavior: "smooth" });
  };

  /** Flèches : une carte vers la gauche (-1) ou vers la droite (+1). */
  const scrollByCard = (direction: -1 | 1) => {
    const track = trackRef.current;
    if (!track) return;
    const step = stepWidth(track);
    // Repart de la carte alignée la plus proche, pour rester calé sur la grille
    const aligned = Math.round(track.scrollLeft / step) * step;
    scrollToPosition(aligned + direction * step);
  };

  /** Points : amène la carte n° i au début (ou au plus loin possible). */
  const scrollToCard = (i: number) => {
    const track = trackRef.current;
    if (track) scrollToPosition(i * stepWidth(track));
  };

  const arrowClass =
    "flex h-10 w-10 items-center justify-center rounded-md text-white transition-colors duration-200 disabled:cursor-not-allowed disabled:opacity-25";

  return (
    <div>
      <ul
        ref={trackRef}
        onScroll={update}
        aria-label={labels.label}
        className="-mx-6 -my-3 flex snap-x snap-mandatory scroll-px-6 gap-6 overflow-x-auto scroll-smooth px-6 pb-8 pt-3 [scrollbar-width:none] md:-mx-8 md:scroll-px-8 md:px-8 [&::-webkit-scrollbar]:hidden"
      >
        {courses.map((course, i) => (
          <li
            key={course.slug}
            // La dernière carte s'aligne sur le bord droit : la fin du carrousel est un point d'arrêt valide
            className={`flex w-[68%] shrink-0 sm:w-[calc((100%-1.5rem)/2*0.8)] lg:w-[calc((100%-3rem)/3*0.8)] ${
              i === courses.length - 1 ? "snap-end" : "snap-start"
            }`}
          >
            <CourseCard course={course} labels={cardLabels} revealIndex={i} className="w-full" />
          </li>
        ))}
      </ul>

      <div className="mt-6 flex flex-col items-center gap-6">
        <div className="flex gap-2">
          <button
            type="button"
            aria-label={labels.previous}
            disabled={atStart}
            onClick={() => scrollByCard(-1)}
            className={`${arrowClass} bg-black enabled:hover:bg-gray-700`}
          >
            <ChevronLeft aria-hidden className="h-5 w-5" />
          </button>
          <button
            type="button"
            aria-label={labels.next}
            disabled={atEnd}
            onClick={() => scrollByCard(1)}
            className={`${arrowClass} bg-black enabled:hover:bg-gray-700`}
          >
            <ChevronRight aria-hidden className="h-5 w-5" />
          </button>
        </div>

        <div className="flex gap-1.5">
          {courses.map((c, i) => (
            <button
              key={c.slug}
              type="button"
              aria-label={t(labels.goTo, { name: c.name })}
              aria-current={i === active}
              onClick={() => scrollToCard(i)}
              className={`h-1 w-6 transition-colors md:w-8 ${i === active ? "bg-black" : "bg-gray-300 hover:bg-gray-500"}`}
            />
          ))}
        </div>
      </div>
    </div>
  );
}
