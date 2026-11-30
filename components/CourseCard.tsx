import Image from "next/image";
import Link from "next/link";
import type { CSSProperties } from "react";
import CardArrow from "@/components/CardArrow";
import type { CourseSummary } from "@/data/courses";

// Au survol de la carte ou au focus clavier : titre et lien en rouge, soulignement fin tout près du texte
const underlineClass =
  "decoration-[1.5px] underline-offset-2 [text-decoration-skip-ink:auto] transition-colors duration-200 group-hover:text-rouge group-hover:underline group-has-[:focus-visible]:text-rouge group-has-[:focus-visible]:underline";

export type CourseCardLabels = {
  details: string;
  statusOpen: string;
  statusFull: string;
};

/**
 * Carte de course presque carrée : photo 4:3 avec badge, puis date (étiquette noire), titre, lieu et lien.
 * Fond clair (--gris-carte), aussi au survol : le titre et le lien passent en rouge, soulignés, la carte et la photo zooment légèrement, la flèche rouge grandit.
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
      className={`group relative flex flex-col overflow-hidden rounded-carte border border-gray-400 bg-gris-carte text-black shadow-md transition-[scale] duration-[400ms] ease-out hover:z-10 has-[:focus-visible]:z-10 motion-safe:hover:scale-[1.03] motion-safe:has-[:focus-visible]:scale-[1.03] ${className}`}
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
          sizes="(min-width: 1024px) 400px, (min-width: 640px) 48vw, 95vw"
          style={{ objectPosition: course.imagePosition }}
          className="object-cover transition-[scale] duration-[400ms] ease-out motion-safe:group-hover:scale-[1.08] motion-safe:group-has-[:focus-visible]:scale-[1.08]"
        />

        {/* Badge collé dans l'angle : « Inscriptions ouvertes » (vert) ou « Complète » (rouge) */}
        <span
          className={`absolute left-0 top-0 px-4 py-2 font-titres text-[15px] leading-tight uppercase tracking-[0.04em] text-white ${
            course.status === "open" ? "bg-vert" : "bg-rouge"
          }`}
        >
          {course.status === "open" ? labels.statusOpen : labels.statusFull}
        </span>
      </div>

      <div className="flex flex-1 flex-col px-4 pb-10 pt-3">
        <p className="text-xs">
          <span className="rounded-carte bg-black px-2 py-0.5 uppercase text-white">{course.dateLabel}</span>
        </p>
        <h3 className={`mt-1.5 text-lg ${underlineClass}`}>{course.name}</h3>
        <p className="mt-0.5 flex items-center gap-1.5 text-sm">
          <Pin />
          <span className="truncate">{course.place}</span>
        </p>
      </div>

      {/* Bas de carte : lien + flèche rouge dans l'angle (décoratif, le lien couvre la carte) */}
      <div aria-hidden className="absolute bottom-0 right-0 flex items-center gap-6 text-xs uppercase tracking-wide">
        <span className={underlineClass}>{labels.details}</span>
        <CardArrow />
      </div>

      {/* Lien qui couvre toute la carte */}
      <Link
        href={course.href}
        aria-label={`${labels.details} : ${course.name}`}
        className="absolute inset-0 z-10 rounded-carte focus-visible:outline focus-visible:outline-2 focus-visible:-outline-offset-2 focus-visible:outline-black"
      />
    </article>
  );
}

/** Pin de localisation plein (noir). */
function Pin() {
  return (
    <svg viewBox="0 0 16 20" fill="currentColor" fillRule="evenodd" aria-hidden className="h-4 w-auto shrink-0">
      <path d="M8 0a8 8 0 0 0-8 8c0 5.5 8 12 8 12s8-6.5 8-12a8 8 0 0 0-8-8Zm0 5a3 3 0 1 1 0 6 3 3 0 0 1 0-6Z" />
    </svg>
  );
}
