import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { MapPin } from "lucide-react";
import {
  courses,
  courseTypes,
  DEFAULT_IMAGE,
  formatDate,
  formatDistances,
  getCourse,
  isPast,
  placeLabel,
} from "@/data/courses";
import { PATHS } from "@/data/site";
import { localePath } from "@/i18n/config";
import { getDictionary, getLocale } from "@/i18n/dictionaries";
import { getToday } from "@/lib/today";

type Params = Promise<{ slug: string }>;

// La page dépend de l'adresse (slug) : on autorise Next à attendre (voir le guide « instant navigation »)
export const instant = false;

export function generateStaticParams() {
  return courses.map((c) => ({ slug: c.slug }));
}

export async function generateMetadata({ params }: { params: Params }): Promise<Metadata> {
  const [course, lang] = [getCourse((await params).slug), await getLocale()];
  return course
    ? {
        title: course.name,
        description: course.description?.[lang] ?? `${course.name}, ${placeLabel(course)}`,
      }
    : {};
}

export default async function CoursePage({ params }: { params: Params }) {
  const course = getCourse((await params).slug);
  if (!course) notFound();

  const [lang, dict, today] = await Promise.all([getLocale(), getDictionary(), getToday()]);
  const past = isPast(course, today);
  const base = localePath(lang, PATHS.courses);
  const distances = formatDistances(course, lang, dict.course.loops);

  return (
    <main className="motif bg-white text-black">
      <div data-reveal-img="" suppressHydrationWarning className="relative h-[50vh] min-h-80">
        <Image
          src={course.image ?? DEFAULT_IMAGE}
          alt=""
          fill
          preload
          sizes="100vw"
          className="object-cover"
          style={{ objectPosition: course.imagePosition }}
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black/70 to-transparent" />
        <div className="absolute inset-x-0 bottom-0 mx-auto max-w-4xl px-6 pb-10 text-white">
          <p>
            <span className="bg-black px-2 py-0.5 text-sm uppercase text-white">
              {formatDate(course, lang)}
            </span>
          </p>
          {course.dateProvisoire && <p className="mt-1.5 text-xs text-gray-300">{dict.course.provisionalDate}</p>}
          <h1 className="mt-3 text-4xl md:text-6xl">{course.name}</h1>
          <p className="mt-3 flex items-center gap-2 text-lg">
            <MapPin aria-hidden className="h-5 w-5" strokeWidth={1.5} />
            {placeLabel(course)}
          </p>
        </div>
      </div>

      <div className="mx-auto max-w-4xl px-6 py-16">
        <div className="mb-8 flex flex-wrap gap-2">
          {past && (
            <span className="bg-black px-3 py-1.5 text-xs uppercase text-white">{dict.course.past}</span>
          )}
          {courseTypes(course).map((id) => (
            <Link
              key={id}
              href={`${base}?type=${id}`}
              className="rounded-md border border-gray-300 px-3 py-1.5 text-xs uppercase tracking-wider transition-colors duration-200 hover:border-black"
            >
              {dict.categories[id as keyof typeof dict.categories] ?? id}
            </Link>
          ))}
        </div>

        {distances && (
          <p className="mb-4 text-sm uppercase tracking-wider text-gray-500">
            {dict.course.routes} {distances}
          </p>
        )}

        <p className="text-lg text-gray-700">{course.description?.[lang] ?? dict.course.moreInfoSoon}</p>

        <Link href={base} className="mt-12 inline-block underline hover:text-gray-600">
          {dict.course.backToAll}
        </Link>
      </div>
    </main>
  );
}
