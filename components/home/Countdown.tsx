"use client";

import Link from "next/link";
import { Fragment, useSyncExternalStore } from "react";
import type { CourseSummary } from "@/data/courses";
import type { Dictionary } from "@/i18n/dictionaries";
import { swissTime } from "@/lib/swiss-time";

// Horloge partagée : prévient React à chaque seconde
const subscribeToClock = (onTick: () => void) => {
  const id = setInterval(onTick, 1000);
  return () => clearInterval(id);
};
const getNow = () => Math.floor(Date.now() / 1000) * 1000;
const getServerNow = () => null;

/**
 * Bande gris foncé (--gris-compte) du compte à rebours : « Prochaine course » | jours-heures-minutes-secondes | la course.
 * La prochaine course est choisie automatiquement ; quand elle commence, on passe à la suivante.
 */
export default function Countdown({
  courses,
  labels,
}: {
  courses: CourseSummary[];
  labels: Dictionary["countdown"];
}) {
  // Heure actuelle, mise à jour chaque seconde. `null` côté serveur (évite un décalage).
  const now = useSyncExternalStore(subscribeToClock, getNow, getServerNow);

  const upcoming = courses
    .map((c) => ({ course: c, start: swissTime(c.date, c.startTime) }))
    .sort((a, b) => a.start - b.start);

  const next = now === null ? upcoming[0] : upcoming.find((u) => u.start > now);

  if (!next) {
    return <section className="bg-gris-compte px-6 py-10 text-center text-sm text-white/70">{labels.none}</section>;
  }

  const remaining = now === null ? null : Math.max(0, next.start - now);
  // 2 chiffres minimum (3 pour les jours au-delà de 99) ; tirets avant le 1er rendu
  const show = (value: number | null) => (value === null ? "--" : String(value).padStart(2, "0"));
  const units = [
    { label: labels.days, value: show(remaining === null ? null : Math.floor(remaining / 86_400_000)) },
    { label: labels.hours, value: show(remaining === null ? null : Math.floor(remaining / 3_600_000) % 24) },
    { label: labels.minutes, value: show(remaining === null ? null : Math.floor(remaining / 60_000) % 60) },
    { label: labels.seconds, value: show(remaining === null ? null : Math.floor(remaining / 1000) % 60) },
  ];

  return (
    <section aria-label={labels.label} className="bg-gris-compte text-white">
      <div className="mx-auto grid max-w-7xl items-center gap-10 px-6 py-16 text-center md:px-10 lg:grid-cols-[1fr_auto_1fr] lg:gap-12 lg:py-20 lg:text-left">
        {/* 1. Titre */}
        <h2 className="text-4xl md:text-5xl">{labels.label}</h2>

        {/* 2. Horloge numérique : chiffres rouges à sept segments, à chasse fixe (style « chrono ») */}
        <div className="flex items-start justify-center " role="timer" aria-live="off">
          {units.map((u, i) => (
            <Fragment key={u.label}>
              {i > 0 && (
                <span aria-hidden className="chrono bg-black py-2.5 sm:py-4">
                  :
                </span>
              )}
              <div className="text-center">
                {/* Écran noir continu : garde les chiffres rouges lisibles sur le gris */}
                <p className="chrono bg-black px-1.5 py-2.5 sm:px-4 sm:py-4">{u.value}</p>
                <p className="mt-3 text-[9px] uppercase tracking-[0.1em] text-gray-300 sm:text-xs sm:tracking-[0.2em]">{u.label}</p>
              </div>
            </Fragment>
          ))}
        </div>

        {/* 3. La course (lien vers sa page), date et lieu en rouge */}
        <div className="lg:text-right">
          <Link
            href={next.course.href}
            className="font-titres text-2xl uppercase transition-colors duration-200 hover:text-gris-survol"
          >
            {next.course.name}
          </Link>
          {/* Date et lieu en rouge, sur étiquette blanche pour rester lisibles */}
          <p className="mt-3">
            <span className="bg-white px-2 py-1 text-rouge">
              {next.course.dateLabel} · {next.course.place}
            </span>
          </p>
          {next.course.provisional && <p className="mt-2 text-xs text-gray-300">{next.course.provisional}</p>}
        </div>
      </div>
    </section>
  );
}
