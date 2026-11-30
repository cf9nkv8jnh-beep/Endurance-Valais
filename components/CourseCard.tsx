import Image from "next/image";
import Link from "next/link";
import { ChevronRight } from "lucide-react";
import type { CSSProperties } from "react";
import type { CourseSummary } from "@/data/courses";

// Au survol de la carte ou au focus clavier : jaune, souligné, léger agrandissement (sans décaler la mise en page)
const highlightClass =
  "origin-left underline-offset-4 transition-[color,scale] duration-[250ms] ease-out group-hover:text-jaune group-hover:underline group-has-[:focus-visible]:text-jaune group-has-[:focus-visible]:underline motion-safe:group-hover:scale-[1.06] motion-safe:group-has-[:focus-visible]:scale-[1.06]";

export type CourseCardLabels = {
  details: string;
  statusOpen: string;
  statusFull: string;
};

/**
 * Carte de course presque carrée : photo 4:3 avec badge, puis date (étiquette noire), titre, lieu et lien.
 * Fond clair (--gris-carte) ; au survol, fond très sombre (--gris-carte-survol) et textes blancs / jaunes.
 */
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
      className={`group relative flex flex-col overflow-hidden rounded-carte border border-gray-400 bg-gris-carte text-black shadow-md transition duration-[250ms] ease-out hover:-translate-y-1 hover:bg-gris-carte-survol hover:text-white hover:shadow-2xl has-[:focus-visible]:bg-gris-carte-survol has-[:focus-visible]:text-white ${className}`}
    >
      {/* Photo : apparaît en fondu au défilement (voir components/ImageReveal.tsx) */}
      <div
        data-reveal-img=""
        suppressHydrationWarning
        style={{ "--delai": `${(revealIndex % 4) * 100}ms` } as CSSProperties}
        className="relative aspect-[4/3] overflow-hidden"
      >
        <Image
          src={course.image}
          alt=""
          fill
          sizes="(min-width: 1024px) 320px, (min-width: 640px) 45vw, 75vw"
          style={{ objectPosition: course.imagePosition }}
          className="object-cover transition-transform duration-300 ease-out group-hover:scale-105"
        />

        {/* Badge : « Inscriptions ouvertes » (rouge) ou « Complet » (gris foncé) */}
        <span
          className={`absolute left-3 top-3 rounded-carte px-2.5 py-1 text-[11px] uppercase tracking-wide text-white shadow-sm ${
            course.status === "open" ? "bg-rouge" : "bg-neutral-700"
          }`}
        >
          {course.status === "open" ? labels.statusOpen : labels.statusFull}
        </span>
      </div>

      <div className="flex flex-1 flex-col px-4 pb-10 pt-3">
        <p className="flex flex-wrap items-center gap-x-2 text-xs">
          <span className="rounded-carte bg-black px-2 py-0.5 uppercase text-white">{course.dateLabel}</span>
          {course.provisional && (
            <span className="text-gray-600 transition-colors duration-[250ms] group-hover:text-gray-300 group-has-[:focus-visible]:text-gray-300">
              {course.provisional}
            </span>
          )}
        </p>
        <h3 className={`mt-1.5 text-lg ${highlightClass}`}>{course.name}</h3>
        <p className="mt-0.5 flex items-center gap-1.5 text-sm">
          <Pin />
          <span className="truncate">{course.place}</span>
        </p>
      </div>

      {/* Bas de carte : lien + flèche dans l'angle (décoratif, le lien couvre la carte) */}
      <div aria-hidden className="absolute bottom-0 right-0 flex items-center gap-4 text-xs uppercase tracking-wide">
        <span className={highlightClass}>{labels.details}</span>
        <span className="flex h-9 w-12 items-center justify-center bg-black text-white transition-colors duration-[250ms] [clip-path:polygon(25%_0,100%_0,100%_100%,0_100%)] group-hover:bg-white group-hover:text-black group-has-[:focus-visible]:bg-white group-has-[:focus-visible]:text-black">
          <ChevronRight className="ml-2 h-5 w-5" />
        </span>
      </div>

      {/* Lien qui couvre toute la carte */}
      <Link
        href={course.href}
        aria-label={`${labels.details} : ${course.name}`}
        className="absolute inset-0 z-10 rounded-carte focus-visible:outline focus-visible:outline-2 focus-visible:-outline-offset-2 focus-visible:outline-jaune"
      />
    </article>
  );
}

/** Pin de localisation plein (noir, blanc au survol de la carte). */
function Pin() {
  return (
    <svg viewBox="0 0 16 20" fill="currentColor" fillRule="evenodd" aria-hidden className="h-4 w-auto shrink-0">
      <path d="M8 0a8 8 0 0 0-8 8c0 5.5 8 12 8 12s8-6.5 8-12a8 8 0 0 0-8-8Zm0 5a3 3 0 1 1 0 6 3 3 0 0 1 0-6Z" />
    </svg>
  );
}
