"use client";

import Link from "next/link";
import { useSyncExternalStore } from "react";
import type { CourseSummary } from "@/data/courses";
import type { Dictionary } from "@/i18n/dictionaries";
import { swissTime } from "@/lib/swiss-time";

const pad = (n: number) => String(n).padStart(2, "0");

// Horloge partagée : prévient React à chaque seconde
const subscribeToClock = (onTick: () => void) => {
  const id = setInterval(onTick, 1000);
  return () => clearInterval(id);
};
const getNow = () => Math.floor(Date.now() / 1000) * 1000;
const getServerNow = () => null;

/**
 * Bande noire du compte à rebours : « Prochaine course » | jours-heures-minutes-secondes | la course.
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
    .filter((c) => c.date)
    .map((c) => ({ course: c, start: swissTime(c.date!, c.startTime) }))
    .sort((a, b) => a.start - b.start);

  const next = now === null ? upcoming[0] : upcoming.find((u) => u.start > now);

  if (!next) {
    return <section className="bg-black px-6 py-10 text-center text-sm text-white/70">{labels.none}</section>;
  }

  const remaining = now === null ? null : Math.max(0, next.start - now);
  const units = [
    { label: labels.days, value: remaining === null ? null : Math.floor(remaining / 86_400_000) },
    { label: labels.hours, value: remaining === null ? null : Math.floor(remaining / 3_600_000) % 24 },
    { label: labels.minutes, value: remaining === null ? null : Math.floor(remaining / 60_000) % 60 },
    { label: labels.seconds, value: remaining === null ? null : Math.floor(remaining / 1000) % 60 },
  ];

  return (
    <section aria-label={labels.label} className="bg-black text-white">
      <div className="mx-auto grid max-w-7xl items-center gap-10 px-6 py-16 text-center md:px-10 lg:grid-cols-[1fr_auto_1fr] lg:gap-12 lg:py-20 lg:text-left">
        {/* 1. Titre */}
        <h2 className="text-3xl uppercase md:text-4xl">{labels.label}</h2>

        {/* 2. Compte à rebours */}
        <div className="flex justify-center gap-6 sm:gap-10" role="timer" aria-live="off">
          {units.map((u, i) => (
            <div key={u.label} className="min-w-14 text-center sm:min-w-20">
              <p className="text-5xl font-light tabular-nums sm:text-7xl">
                {u.value === null ? "--" : i === 0 ? u.value : pad(u.value)}
              </p>
              <p className="mt-2 text-[10px] uppercase tracking-[0.2em] text-white/60 sm:text-xs">{u.label}</p>
            </div>
          ))}
        </div>

        {/* 3. La course (lien vers sa page), date et lieu en rouge */}
        <div className="lg:text-right">
          <Link
            href={next.course.href}
            className="text-2xl font-light uppercase tracking-[0.1em] transition-colors duration-200 hover:text-gris-survol"
          >
            {next.course.name}
          </Link>
          {/* Rouge sur noir : texte en gras de 19 px minimum pour rester lisible */}
          <p className="mt-2 text-[1.2rem] font-bold text-rouge">
            {next.course.dateLabel} · {next.course.place}
          </p>
        </div>
      </div>
    </section>
  );
}
