import Link from "next/link";
import CourseCarousel from "@/components/CourseCarousel";
import Hero from "@/components/home/Hero";
import Values from "@/components/home/Values";
import { courses, sortCourses, toSummary } from "@/data/courses";
import { SITE } from "@/data/site";
import { getToday } from "@/lib/today";

export default async function Home() {
  const today = await getToday();
  const list = sortCourses(courses, today).map((c) => toSummary(c, today));

  return (
    <main>
      <Hero />

      {/* PRÉSENTATION DE NOS COURSES */}
      <section className="bg-gray-50 py-24 text-black">
        <div className="mx-auto max-w-7xl px-6 md:px-8">
          <h2 className="text-3xl font-bold uppercase tracking-tight md:text-4xl">Nos courses</h2>
          <p className="mb-10 mt-3 text-gray-600">
            Découvrez les événements du réseau {SITE.name}.
          </p>

          <CourseCarousel courses={list} />

          <div className="mt-12 text-center">
            <Link
              href="/courses"
              className="inline-block border border-black px-8 py-4 text-sm font-semibold uppercase tracking-wider transition hover:bg-black hover:text-white"
            >
              Voir toutes les courses
            </Link>
          </div>
        </div>
      </section>

      <Values />

      {/* APPEL À L'ACTION */}
      <section className="px-6 py-32 text-center">
        <h2 className="mb-6 text-4xl font-bold md:text-5xl">
          Rejoignez les membres fondateurs
        </h2>
        <p className="mb-10 text-gray-400">
          Ensemble, construisons le futur des courses valaisannes.
        </p>
        <Link
          href={SITE.joinHref}
          className="inline-block rounded-full bg-red-600 px-10 py-4 font-semibold transition hover:bg-red-700"
        >
          Rejoindre {SITE.name}
        </Link>
      </section>
    </main>
  );
}
