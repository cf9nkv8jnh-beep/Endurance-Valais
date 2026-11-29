import type { Metadata } from "next";
import Link from "next/link";
import { Suspense } from "react";
import CourseCard from "@/components/CourseCard";
import CoursesMapLoader from "@/components/map/CoursesMapLoader";
import {
  categories,
  courses,
  filterCourses,
  locations,
  sortCourses,
  toSummary,
} from "@/data/courses";
import { getToday } from "@/lib/today";
import { SITE } from "@/data/site";

export const metadata: Metadata = { title: "Toutes les courses" };

type SearchParams = Promise<{ [key: string]: string | string[] | undefined }>;

export default function CoursesPage({ searchParams }: { searchParams: SearchParams }) {
  return (
    <main className="min-h-screen bg-white text-black">
      <div className="mx-auto max-w-7xl px-6 py-16 md:px-8">
        <h1 className="mb-4 text-3xl font-bold uppercase tracking-tight md:text-5xl">
          Toutes les courses
        </h1>
        <p className="mb-10 text-lg text-gray-600">
          Retrouvez toutes les courses {SITE.name} sur la carte du Valais.
        </p>

        <Suspense fallback={<p className="text-gray-500">Chargement des courses…</p>}>
          <FilteredCourses searchParams={searchParams} />
        </Suspense>
      </div>
    </main>
  );
}

async function FilteredCourses({ searchParams }: { searchParams: SearchParams }) {
  const params = await searchParams;
  const type = typeof params.type === "string" ? params.type : undefined;
  const lieu = typeof params.lieu === "string" ? params.lieu : undefined;
  const today = await getToday();

  const list = sortCourses(filterCourses(courses, { type, lieu }), today).map((c) =>
    toSummary(c, today),
  );

  const chip = (active: boolean) =>
    `border px-4 py-2 text-xs uppercase tracking-wider transition ${
      active ? "border-black bg-black text-white" : "border-gray-300 hover:border-black"
    }`;

  return (
    <>
      <nav aria-label="Filtrer les courses" className="mb-8 space-y-3">
        <div className="flex flex-wrap gap-2">
          <Link href="/courses" className={chip(!type && !lieu)}>
            Toutes
          </Link>
          {categories.map((c) => (
            <Link key={c.id} href={`/courses?type=${c.id}`} className={chip(type === c.id)}>
              {c.label}
            </Link>
          ))}
        </div>
        <div className="flex flex-wrap gap-2">
          {locations.map((l) => (
            <Link key={l.slug} href={`/courses?lieu=${l.slug}`} className={chip(lieu === l.slug)}>
              {l.name}
            </Link>
          ))}
        </div>
      </nav>

      <CoursesMapLoader courses={list} />

      <h2 className="mb-6 mt-16 text-2xl font-bold">
        {list.length} course{list.length > 1 ? "s" : ""}
      </h2>

      {list.length === 0 ? (
        <p className="text-gray-600">Aucune course ne correspond à ce filtre pour le moment.</p>
      ) : (
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {list.map((course) => (
            <CourseCard key={course.slug} course={course} />
          ))}
        </div>
      )}
    </>
  );
}
