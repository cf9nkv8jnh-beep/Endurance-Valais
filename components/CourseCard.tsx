import Image from "next/image";
import Link from "next/link";
import { ChevronRight, MapPin } from "lucide-react";
import type { CourseSummary } from "@/data/courses";

/** Carte de course, inspirée des cartes Ironman. */
export default function CourseCard({
  course,
  className = "",
}: {
  course: CourseSummary;
  className?: string;
}) {
  return (
    <article
      className={`group relative flex flex-col overflow-hidden rounded-md bg-white text-black shadow-md ring-1 ring-black/5 transition-shadow hover:shadow-xl ${className}`}
    >
      <div className="relative aspect-[16/10]">
        <Image
          src={course.image}
          alt=""
          fill
          sizes="(min-width: 1024px) 380px, (min-width: 640px) 45vw, 85vw"
          className={`object-cover transition-transform duration-500 group-hover:scale-105 ${course.past ? "grayscale" : ""}`}
        />
        {course.past && (
          <span className="absolute left-0 top-0 bg-white px-3 py-1.5 text-[11px] font-bold uppercase tracking-wide">
            Édition passée
          </span>
        )}
      </div>

      <div className="flex flex-1 flex-col px-6 pb-0 pt-6">
        <p>
          <span className="bg-black px-2 py-0.5 text-xs text-white">{course.dateLabel}</span>
        </p>
        <h3 className="mt-3 text-xl font-medium">{course.name}</h3>
        <p className="mt-2 flex items-center gap-1.5 text-sm text-gray-600">
          <MapPin aria-hidden className="h-4 w-4 shrink-0" strokeWidth={1.5} />
          {course.place}
        </p>

        <div className="mt-auto flex items-center justify-end pt-8">
          {/* Le lien couvre toute la carte (after:inset-0) */}
          <Link
            href={`/courses/${course.slug}`}
            className="flex items-center gap-3 text-xs font-bold uppercase tracking-wide text-red-600 after:absolute after:inset-0 focus-visible:outline-none group-focus-within:underline"
          >
            Voir les détails de la course
            <span className="sr-only"> : {course.name}</span>
            <span
              aria-hidden
              className="flex h-10 w-12 items-center justify-center bg-red-600 text-white [clip-path:polygon(25%_0,100%_0,100%_100%,0_100%)] transition-colors group-hover:bg-red-700"
            >
              <ChevronRight className="ml-2 h-5 w-5" />
            </span>
          </Link>
        </div>
      </div>
    </article>
  );
}
