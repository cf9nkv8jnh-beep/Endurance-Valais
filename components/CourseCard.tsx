import Image from "next/image";
import Link from "next/link";
import { ChevronRight, MapPin } from "lucide-react";
import type { CSSProperties } from "react";
import type { CourseSummary } from "@/data/courses";

export type CourseCardLabels = {
  details: string;
  statusOpen: string;
  statusClosed: string;
};

/** Carte de course : photo, badge d'état des inscriptions, bloc noir avec les infos. */
export default function CourseCard({
  course,
  labels,
  className = "",
  revealIndex = 0,
}: {
  course: CourseSummary;
  labels: CourseCardLabels;
  className?: string;
  /** Position dans la liste : décale l'apparition de la photo (100 ms entre cartes voisines). */
  revealIndex?: number;
}) {
  return (
    <article
      className={`group relative flex flex-col overflow-hidden rounded-carte bg-black text-white shadow-md transition duration-300 ease-out hover:-translate-y-1 hover:shadow-2xl ${className}`}
    >
      {/* Photo : apparaît en fondu au défilement (voir components/ImageReveal.tsx) */}
      <div
        data-reveal-img="" suppressHydrationWarning
        style={{ "--delai": `${(revealIndex % 3) * 100}ms` } as CSSProperties}
        className="relative aspect-[16/10] overflow-hidden"
      >
        <Image
          src={course.image}
          alt=""
          fill
          sizes="(min-width: 1024px) 380px, (min-width: 640px) 45vw, 85vw"
          className={`object-cover transition-transform duration-300 ease-out group-hover:scale-105 ${course.past ? "grayscale" : ""}`}
        />

        {/* Badge d'état des inscriptions (aucun badge si la date est à confirmer) */}
        {course.status && (
          <span
            className={`absolute left-3 top-3 rounded-carte px-2.5 py-1 text-[11px] font-semibold uppercase tracking-wide text-white shadow-sm backdrop-blur-sm ${
              course.status === "open" ? "bg-emerald-700/90" : "bg-neutral-700/85"
            }`}
          >
            {course.status === "open" ? labels.statusOpen : labels.statusClosed}
          </span>
        )}
      </div>

      <div className="flex flex-1 flex-col px-6 pb-14 pt-6">
        <p>
          <span className="rounded-carte bg-white px-2 py-0.5 text-xs text-black">{course.dateLabel}</span>
        </p>
        <h3 className="mt-3 text-2xl uppercase">{course.name}</h3>
        <p className="mt-2 flex items-center gap-1.5 text-sm text-white/70">
          <MapPin aria-hidden className="h-4 w-4 shrink-0" strokeWidth={1.5} />
          {course.place}
        </p>
      </div>

      {/* Bas de carte : texte + flèche rouge tout dans l'angle (décoratif, le lien couvre la carte) */}
      <div
        aria-hidden
        className="absolute bottom-1.5 right-1.5 flex items-center gap-3 text-xs font-bold uppercase tracking-wide text-white/90 transition-colors duration-200 group-hover:text-white"
      >
        {labels.details}
        <span className="flex h-9 w-11 items-center justify-center bg-rouge text-white [clip-path:polygon(25%_0,100%_0,100%_100%,0_100%)] transition-colors duration-200 group-hover:bg-rouge-fonce">
          <ChevronRight className="ml-2 h-5 w-5" />
        </span>
      </div>

      {/* Lien qui couvre toute la carte */}
      <Link
        href={course.href}
        aria-label={`${labels.details} : ${course.name}`}
        className="absolute inset-0 z-10 rounded-carte focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-rouge"
      />
    </article>
  );
}
