"use client";

import Link from "next/link";
import { useSyncExternalStore } from "react";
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
  // Chiffres affichés : jours sur 3 chiffres (ex. 005), le reste sur 2 ; « - » avant le 1er rendu
  const digits = (value: number | null, size: number) =>
    value === null ? Array(size).fill("-") : String(value).padStart(size, "0").split("");
  const units = [
    { label: labels.days, digits: digits(remaining === null ? null : Math.floor(remaining / 86_400_000), 3) },
    { label: labels.hours, digits: digits(remaining === null ? null : Math.floor(remaining / 3_600_000) % 24, 2) },
    { label: labels.minutes, digits: digits(remaining === null ? null : Math.floor(remaining / 60_000) % 60, 2) },
    { label: labels.seconds, digits: digits(remaining === null ? null : Math.floor(remaining / 1000) % 60, 2) },
  ];

  return (
    <section aria-label={labels.label} className="bg-black text-white">
      <div className="mx-auto grid max-w-7xl items-center gap-10 px-6 py-16 text-center md:px-10 lg:grid-cols-[1fr_auto_1fr] lg:gap-12 lg:py-20 lg:text-left">
        {/* 1. Titre */}
        <h2 className="text-3xl uppercase md:text-4xl">{labels.label}</h2>

        {/* 2. Compte à rebours « horloge à volets » : une plaquette par chiffre, « : » entre les groupes */}
        <div className="flex items-start justify-center gap-1.5 sm:gap-3" role="timer" aria-live="off">
          {units.map((u, i) => (
            <div key={u.label} className="flex items-start gap-1.5 sm:gap-3">
              {i > 0 && (
                <span aria-hidden className="font-titres text-2xl leading-[2.75rem] text-white/70 sm:text-4xl sm:leading-[4.5rem]">
                  :
                </span>
              )}
              <div className="text-center">
                <div className="flex gap-0.5 sm:gap-1">
                  {u.digits.map((d, j) => (
                    <FlipDigit key={j} digit={d} />
                  ))}
                </div>
                <p className="mt-2 text-[10px] uppercase tracking-[0.2em] text-white/60 sm:text-xs">{u.label}</p>
              </div>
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

/**
 * Plaquette d'un chiffre, façon horloge à volets : fond gris foncé, ligne de séparation
 * horizontale au milieu avec deux petites encoches, et un léger basculement quand le chiffre change.
 */
function FlipDigit({ digit }: { digit: string }) {
  return (
    <span className="relative flex h-11 w-8 items-center justify-center overflow-hidden rounded-[3px] bg-gradient-to-b from-[#3a3a3a] via-[#2a2a2a] to-[#1c1c1c] shadow-[0_2px_4px_rgba(0,0,0,0.6)] ring-1 ring-white/10 [perspective:200px] sm:h-[4.5rem] sm:w-12">
      {/* La clé change avec le chiffre : la plaquette rejoue l'animation de basculement */}
      <span key={digit} className="animate-flip font-titres text-3xl leading-none tabular-nums sm:text-5xl">
        {digit}
      </span>
      {/* Ligne de séparation et encoches latérales */}
      <span aria-hidden className="absolute inset-x-0 top-1/2 h-px -translate-y-1/2 bg-black/70" />
      <span aria-hidden className="absolute -left-0.5 top-1/2 h-1.5 w-1 -translate-y-1/2 rounded-full bg-black" />
      <span aria-hidden className="absolute -right-0.5 top-1/2 h-1.5 w-1 -translate-y-1/2 rounded-full bg-black" />
    </span>
  );
}
