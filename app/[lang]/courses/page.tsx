import type { Metadata } from "next";
import Link from "next/link";
import { Suspense } from "react";
import CourseCard from "@/components/CourseCard";
import CoursesMapLoader from "@/components/map/CoursesMapLoader";
import { categoryIds, courses, filterCourses, locations, sortCourses, toSummary } from "@/data/courses";
import { PATHS, SHOW_LOCATION_FILTER, SITE } from "@/data/site";
import { localePath, t } from "@/i18n/config";
import { getDictionary, getLocale } from "@/i18n/dictionaries";
import { getToday } from "@/lib/today";

export async function generateMetadata(): Promise<Metadata> {
  return { title: (await getDictionary()).coursesPage.title };
}

type SearchParams = Promise<{ [key: string]: string | string[] | undefined }>;

export default async function CoursesPage({ searchParams }: { searchParams: SearchParams }) {
  const dict = await getDictionary();

  return (
    <main className="motif min-h-screen bg-white text-black">
      <div className="mx-auto max-w-7xl px-6 py-16 md:px-8">
        <h1 className="mb-4 text-4xl md:text-6xl">
          {dict.coursesPage.title}
        </h1>
        <p className="mb-10 text-lg text-gray-600">
          {t(dict.coursesPage.intro, { site: SITE.name })}
        </p>

        <Suspense fallback={<p className="text-gray-500">{dict.coursesPage.loading}</p>}>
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
  const [lang, dict, today] = await Promise.all([getLocale(), getDictionary(), getToday()]);
  const base = localePath(lang, PATHS.courses);

  const list = sortCourses(filterCourses(courses, { type, lieu }), today).map((c) =>
    toSummary(c, { today, lang, provisionalLabel: dict.course.provisionalDate }),
  );
  const cardLabels = {
    details: dict.course.details,
    statusOpen: dict.course.statusOpen,
    statusFull: dict.course.statusFull,
  };

  const chip = (active: boolean) =>
    `rounded-md border px-4 py-2 text-xs uppercase tracking-wider transition-colors duration-200 ${
      active ? "border-black bg-black text-white" : "border-gray-300 hover:border-black"
    }`;

  return (
    <>
      <nav aria-label={dict.coursesPage.filters} className="mb-8 space-y-3">
        <div className="flex flex-wrap gap-2">
          <Link href={base} className={chip(!type && !lieu)}>
            {dict.coursesPage.all}
          </Link>
          {categoryIds.map((id) => (
            <Link key={id} href={`${base}?type=${id}`} className={chip(type === id)}>
              {dict.categories[id as keyof typeof dict.categories] ?? id}
            </Link>
          ))}
        </div>
        {SHOW_LOCATION_FILTER && (
          <div className="flex flex-wrap gap-2">
            {locations.map((l) => (
              <Link key={l.slug} href={`${base}?lieu=${l.slug}`} className={chip(lieu === l.slug)}>
                {l.name}
              </Link>
            ))}
          </div>
        )}
      </nav>

      <CoursesMapLoader courses={list} detailsLabel={dict.course.details} />

      <h2 className="mb-6 mt-16 text-2xl">
        {t(list.length === 1 ? dict.coursesPage.countOne : dict.coursesPage.countOther, {
          n: list.length,
        })}
      </h2>

      {list.length === 0 ? (
        <p className="text-gray-600">{dict.coursesPage.empty}</p>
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
