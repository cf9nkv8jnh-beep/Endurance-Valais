import type { Metadata } from "next";
import { Suspense } from "react";
import CoursesFilter from "@/components/CoursesFilter";
import { categoryIds, courses, courseTypes, locations, slugify, sortCourses, toSummary } from "@/data/courses";
import { PATHS, SHOW_LOCATION_FILTER, SITE } from "@/data/site";
import { localePath, t } from "@/i18n/config";
import { getDictionary, getLocale } from "@/i18n/dictionaries";
import { getToday } from "@/lib/today";

export async function generateMetadata(): Promise<Metadata> {
  return { title: (await getDictionary()).coursesPage.title };
}

export default async function CoursesPage() {
  const dict = await getDictionary();

  return (
    <main className="min-h-screen">
      <div className="mx-auto max-w-7xl px-6 py-16 md:px-8">
        <h1 className="mb-4 text-4xl md:text-6xl">
          {dict.coursesPage.title}
        </h1>
        <p className="mb-10 text-lg text-gray-600">
          {t(dict.coursesPage.intro, { site: SITE.name })}
        </p>

        <AllCourses />
      </div>
    </main>
  );
}

async function AllCourses() {
  const [lang, dict, today] = await Promise.all([getLocale(), getDictionary(), getToday()]);

  const items = sortCourses(courses, today).map((c) => ({
    summary: toSummary(c, { today, lang }),
    types: courseTypes(c),
    lieu: slugify(c.commune),
  }));

  return (
    // Suspense : les filtres lisent ?type=… / ?lieu=… dans l'adresse, côté navigateur
    <Suspense fallback={<p className="text-gray-500">{dict.coursesPage.loading}</p>}>
      <CoursesFilter
        items={items}
        base={localePath(lang, PATHS.courses)}
        categories={categoryIds.map((id) => ({
          id,
          name: dict.categories[id as keyof typeof dict.categories] ?? id,
        }))}
        locations={SHOW_LOCATION_FILTER ? locations : []}
        labels={{
          filters: dict.coursesPage.filters,
          all: dict.coursesPage.all,
          countOne: dict.coursesPage.countOne,
          countOther: dict.coursesPage.countOther,
          empty: dict.coursesPage.empty,
        }}
        cardLabels={{
          details: dict.course.details,
          statusOpen: dict.course.statusOpen,
          statusFull: dict.course.statusFull,
        }}
        detailsLabel={dict.course.details}
      />
    </Suspense>
  );
}
