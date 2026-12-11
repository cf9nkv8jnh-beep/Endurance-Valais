"use client";

import Link from "next/link";
import { useSearchParams } from "next/navigation";
import CourseCard, { type CourseCardLabels } from "@/components/CourseCard";
import CoursesMapLoader from "@/components/map/CoursesMapLoader";
import type { CourseSummary } from "@/data/courses";
import { t } from "@/i18n/config";

// Site statique : les filtres (?type=…, ?lieu=…) sont appliqués dans le navigateur.
// La liste complète est préparée à la construction du site, déjà triée.

export type FilterableCourse = { summary: CourseSummary; types: string[]; lieu: string };

export default function CoursesFilter({
  items,
  base,
  categories,
  locations,
  labels,
  cardLabels,
  detailsLabel,
}: {
  items: FilterableCourse[];
  base: string;
  categories: { id: string; name: string }[];
  /** Vide = filtre par commune masqué. */
  locations: { slug: string; name: string }[];
  labels: { filters: string; all: string; countOne: string; countOther: string; empty: string };
  cardLabels: CourseCardLabels;
  detailsLabel: string;
}) {
  const params = useSearchParams();
  const type = params.get("type") ?? undefined;
  const lieu = params.get("lieu") ?? undefined;

  const list = items
    .filter((c) => (!type || c.types.includes(type)) && (!lieu || c.lieu === lieu))
    .map((c) => c.summary);

  const chip = (active: boolean) =>
    `rounded-md border px-4 py-2 text-xs uppercase tracking-wider transition-colors duration-200 ${
      active ? "border-black bg-black text-white" : "border-gray-300 hover:border-black"
    }`;

  return (
    <>
      <nav aria-label={labels.filters} className="mb-8 space-y-3">
        <div className="flex flex-wrap gap-2">
          <Link href={base} className={chip(!type && !lieu)}>
            {labels.all}
          </Link>
          {categories.map((c) => (
            <Link key={c.id} href={`${base}?type=${c.id}`} className={chip(type === c.id)}>
              {c.name}
            </Link>
          ))}
        </div>
        {locations.length > 0 && (
          <div className="flex flex-wrap gap-2">
            {locations.map((l) => (
              <Link key={l.slug} href={`${base}?lieu=${l.slug}`} className={chip(lieu === l.slug)}>
                {l.name}
              </Link>
            ))}
          </div>
        )}
      </nav>

      <CoursesMapLoader courses={list} detailsLabel={detailsLabel} />

      <h2 className="mb-6 mt-16 text-2xl">
        {t(list.length === 1 ? labels.countOne : labels.countOther, { n: list.length })}
      </h2>

      {list.length === 0 ? (
        <p className="text-gray-600">{labels.empty}</p>
      ) : (
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {list.map((course, i) => (
            <CourseCard key={course.slug} course={course} labels={cardLabels} revealIndex={i} />
          ))}
        </div>
      )}
    </>
  );
}
