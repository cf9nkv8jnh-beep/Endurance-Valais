import Link from "next/link";
import CourseCarousel from "@/components/CourseCarousel";
import Reveal from "@/components/Reveal";
import AccountCta from "@/components/home/AccountCta";
import Countdown from "@/components/home/Countdown";
import HeroCarousel from "@/components/home/HeroCarousel";
import WhySection from "@/components/home/WhySection";
import { courses, hardestCourses, sortCourses, toSummary, type Course } from "@/data/courses";
import { PATHS, SITE } from "@/data/site";
import { localePath, t } from "@/i18n/config";
import { getDictionary, getLocale } from "@/i18n/dictionaries";
import { getToday } from "@/lib/today";

export default async function Home() {
  const [lang, dict, today] = await Promise.all([getLocale(), getDictionary(), getToday()]);
  const summarize = (c: Course) => toSummary(c, { today, lang, dateTbc: dict.course.dateTbc });
  const list = sortCourses(courses, today).map(summarize);
  const cardLabels = {
    details: dict.course.details,
    statusOpen: dict.course.statusOpen,
    statusClosed: dict.course.statusClosed,
  };
  const accountHref = localePath(lang, PATHS.account);

  return (
    <main>
      {/* 1. Carrousel de vidéos : les 4 courses les plus dures */}
      <HeroCarousel slides={hardestCourses(4).map(summarize)} labels={dict.hero} detailsLabel={dict.course.details} />

      {/* 2. Compte à rebours (courses à venir avec une date exacte) */}
      <Countdown courses={list.filter((c) => c.date && !c.past)} labels={dict.countdown} />

      {/* 3. Carrousel des courses */}
      <section className="section-y motif bg-gray-50 text-black">
        <Reveal className="mx-auto max-w-7xl px-6 md:px-8">
          <h2 className="titre-section">{dict.home.coursesTitle}</h2>
          <p className="mb-12 mt-4 text-lg font-light text-gray-600">{t(dict.home.coursesIntro, { site: SITE.name })}</p>

          <CourseCarousel courses={list} labels={dict.carousel} cardLabels={cardLabels} />

          <div className="mt-14 text-center">
            <Link href={localePath(lang, PATHS.courses)} className="btn btn-contour-noir">
              {dict.home.seeAllCourses}
            </Link>
          </div>
        </Reveal>
      </section>

      {/* 4. Valeurs : dégradé rouge + motif blanc */}
      <div className="fond-rouge relative">
        <WhySection labels={dict.why} valuesHref={localePath(lang, PATHS.values)} />
      </div>

      {/* 5. Crée ton compte : photo + bloc rouge */}
      <AccountCta labels={dict.accountCta} signUpHref={`${accountHref}?mode=inscription`} signInHref={accountHref} />
    </main>
  );
}
