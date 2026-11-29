"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { ChevronLeft, ChevronRight } from "lucide-react";
import CourseCard from "@/components/CourseCard";
import type { CourseSummary } from "@/data/courses";

/** Carrousel horizontal : défilement fluide, flèches et indicateur de progression. */
export default function CourseCarousel({ courses }: { courses: CourseSummary[] }) {
  const trackRef = useRef<HTMLUListElement>(null);
  const [active, setActive] = useState(0);
  const [atStart, setAtStart] = useState(true);
  const [atEnd, setAtEnd] = useState(false);

  const update = useCallback(() => {
    const track = trackRef.current;
    if (!track) return;
    const first = track.children[0] as HTMLElement | undefined;
    const step = first ? first.offsetWidth + 24 : 1; // 24px = gap-6
    setActive(Math.round(track.scrollLeft / step));
    setAtStart(track.scrollLeft < 4);
    setAtEnd(track.scrollLeft + track.clientWidth >= track.scrollWidth - 4);
  }, []);

  useEffect(() => {
    update();
    window.addEventListener("resize", update);
    return () => window.removeEventListener("resize", update);
  }, [update]);

  const scrollToIndex = (i: number) => {
    const card = trackRef.current?.children[i] as HTMLElement | undefined;
    if (!card || !trackRef.current) return;
    trackRef.current.scrollTo({ left: card.offsetLeft - trackRef.current.offsetLeft, behavior: "smooth" });
  };

  const arrowClass =
    "flex h-10 w-10 items-center justify-center transition disabled:cursor-not-allowed disabled:opacity-30";

  return (
    <div>
      <ul
        ref={trackRef}
        onScroll={update}
        className="-mx-6 flex snap-x snap-mandatory scroll-px-6 gap-6 overflow-x-auto scroll-smooth px-6 pb-6 md:scroll-px-8 [scrollbar-width:none] md:-mx-8 md:px-8 [&::-webkit-scrollbar]:hidden"
        aria-label="Nos courses"
      >
        {courses.map((course) => (
          <li
            key={course.slug}
            className="flex w-[85%] shrink-0 snap-start sm:w-[calc((100%-1.5rem)/2)] lg:w-[calc((100%-3rem)/3)]"
          >
            <CourseCard course={course} className="w-full" />
          </li>
        ))}
      </ul>

      <div className="mt-6 flex flex-col items-center gap-6">
        <div className="flex gap-2">
          <button
            type="button"
            aria-label="Course précédente"
            disabled={atStart}
            onClick={() => scrollToIndex(Math.max(0, active - 1))}
            className={`${arrowClass} bg-black text-white`}
          >
            <ChevronLeft aria-hidden className="h-5 w-5" />
          </button>
          <button
            type="button"
            aria-label="Course suivante"
            disabled={atEnd}
            onClick={() => scrollToIndex(Math.min(courses.length - 1, active + 1))}
            className={`${arrowClass} bg-red-600 text-white`}
          >
            <ChevronRight aria-hidden className="h-5 w-5" />
          </button>
        </div>

        <div className="flex gap-1.5">
          {courses.map((c, i) => (
            <button
              key={c.slug}
              type="button"
              aria-label={`Aller à : ${c.name}`}
              aria-current={i === active}
              onClick={() => scrollToIndex(i)}
              className={`h-1 w-6 transition-colors md:w-8 ${i === active ? "bg-black" : "bg-red-600 hover:bg-red-800"}`}
            />
          ))}
        </div>
      </div>
    </div>
  );
}
