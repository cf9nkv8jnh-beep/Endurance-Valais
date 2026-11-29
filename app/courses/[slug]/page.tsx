import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { MapPin } from "lucide-react";
import {
  categories,
  courses,
  courseTypes,
  formatDate,
  formatDistances,
  getCourse,
  isPast,
  placeLabel,
} from "@/data/courses";
import { getToday } from "@/lib/today";

type Params = Promise<{ slug: string }>;

export function generateStaticParams() {
  return courses.map((c) => ({ slug: c.slug }));
}

export async function generateMetadata({ params }: { params: Params }): Promise<Metadata> {
  const course = getCourse((await params).slug);
  return course
    ? { title: course.name, description: course.description ?? `${course.name}, ${placeLabel(course)}` }
    : {};
}

export default async function CoursePage({ params }: { params: Params }) {
  const course = getCourse((await params).slug);
  if (!course) notFound();

  const past = isPast(course, await getToday());
  const types = categories.filter((c) => courseTypes(course).includes(c.id));
  const distances = formatDistances(course);

  return (
    <main className="bg-white text-black">
      <div className="relative h-[50vh] min-h-80">
        <Image
          src={course.image}
          alt=""
          fill
          preload
          sizes="100vw"
          className={`object-cover ${past ? "grayscale" : ""}`}
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black/70 to-transparent" />
        <div className="absolute inset-x-0 bottom-0 mx-auto max-w-4xl px-6 pb-10 text-white">
          <p>
            <span className="bg-black px-2 py-0.5 text-sm">{formatDate(course)}</span>
          </p>
          <h1 className="mt-3 text-4xl font-bold md:text-6xl">{course.name}</h1>
          <p className="mt-3 flex items-center gap-2 text-lg">
            <MapPin aria-hidden className="h-5 w-5" strokeWidth={1.5} />
            {placeLabel(course)}
          </p>
        </div>
      </div>

      <div className="mx-auto max-w-4xl px-6 py-16">
        <div className="mb-8 flex flex-wrap gap-2">
          {past && <span className="bg-black px-3 py-1.5 text-xs uppercase text-white">Édition passée</span>}
          {types.map((t) => (
            <Link
              key={t.id}
              href={`/courses?type=${t.id}`}
              className="border border-gray-300 px-3 py-1.5 text-xs uppercase tracking-wider hover:border-black"
            >
              {t.label}
            </Link>
          ))}
        </div>

        {distances && (
          <p className="mb-4 text-sm font-semibold uppercase tracking-wider text-gray-500">
            Parcours : {distances}
          </p>
        )}

        <p className="text-lg text-gray-700">
          {course.description ?? "Plus d'informations sur cette course bientôt."}
        </p>

        <Link href="/courses" className="mt-12 inline-block font-semibold underline hover:text-red-600">
          ← Toutes les courses
        </Link>
      </div>
    </main>
  );
}
