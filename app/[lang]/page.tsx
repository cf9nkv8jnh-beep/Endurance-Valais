import Link from "next/link";
import CourseCarousel from "@/components/CourseCarousel";
import Reveal from "@/components/Reveal";
import AccountCta from "@/components/home/AccountCta";
import Countdown from "@/components/home/Countdown";
import HeroCarousel, { type HeroSlide } from "@/components/home/HeroCarousel";
import WhySection from "@/components/home/WhySection";
import { courses, featuredCourse, sortCourses, toSummary, type Course } from "@/data/courses";
import { HERO_SLIDES, type HeroSlideId } from "@/data/hero";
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

  // Diapositives du grand carrousel (photos : data/hero.ts, textes : dictionaries « hero »)
  const featured = summarize(featuredCourse(today));
  const slideContent: Record<HeroSlideId, Omit<HeroSlide, "id" | "photo" | "alt">> = {
    nextRace: {
      kicker: dict.hero.nextRace.kicker,
      title: featured.name,
      details: `${featured.dateLabel} · ${featured.place}`,
      button: dict.course.details,
      href: featured.href,
    },
    about: { ...dict.hero.about, href: localePath(lang, PATHS.about) },
    volunteer: { ...dict.hero.volunteer, href: localePath(lang, PATHS.volunteers) },
    find: { ...dict.hero.find, title: t(dict.hero.find.title, { n: courses.length }), href: localePath(lang, PATHS.courses) },
  };
  const heroSlides: HeroSlide[] = HERO_SLIDES.map((s) => ({ ...s, alt: dict.hero.alt[s.id], ...slideContent[s.id] }));

  return (
    <main>
      {/* Titre de la page pour les lecteurs d'écran (visible dans la barre de navigation) */}
      <h1 className="sr-only">{SITE.name}</h1>

      {/* 1. Grand carrousel de photos */}
      <HeroCarousel slides={heroSlides} labels={dict.hero} />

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
