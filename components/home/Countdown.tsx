"use client";

import Link from "next/link";
import { Fragment, useSyncExternalStore, type CSSProperties } from "react";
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
    .map((c) => ({ course: c, start: swissTime(c.date, c.startTime) }))
    .sort((a, b) => a.start - b.start);

  const next = now === null ? upcoming[0] : upcoming.find((u) => u.start > now);

  if (!next) {
    return <section className="bg-black px-6 py-10 text-center text-sm text-white/70">{labels.none}</section>;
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

  const words = labels.label.split(" ");

  return (
    <section aria-label={labels.label} className="bg-black text-white">
      <div className="mx-auto grid max-w-7xl items-center gap-10 px-6 py-14 text-center md:px-10 lg:grid-cols-[1fr_auto_1fr] lg:gap-12 lg:py-12 lg:text-left">
        {/* 1. Titre */}
        <div className="[container-type:inline-size]">
          <h2
            // La taille du texte est calculée pour remplir la largeur (un mot par ligne sur ordinateur)
            style={{ "--lettres": labels.label.length, "--mot": Math.max(...words.map((w) => w.length)) } as CSSProperties}
            className="text-[length:min(calc(100cqi/(var(--lettres)*0.47)),6rem)] leading-[1.15] lg:text-[length:min(calc(100cqi/(var(--mot)*0.47)),6rem)]"
          >
            {words.map((w, i) => (
              <span key={w} className="lg:block">
                {i > 0 && " "}
                {w}
              </span>
            ))}
          </h2>
        </div>

        {/* 2. Horloge numérique : chiffres rouges à sept segments, à chasse fixe (style « chrono ») */}
        <div className="flex items-start justify-center " role="timer" aria-live="off">
          {units.map((u, i) => (
            <Fragment key={u.label}>
              {i > 0 && (
                <span aria-hidden className="chrono bg-gris-compte py-2.5 sm:py-4">
                  :
                </span>
              )}
              <div className="text-center">
                {/* Écran gris continu (--gris-compte) */}
                <p className="chrono bg-gris-compte px-1.5 py-2.5 sm:px-4 sm:py-4">{u.value}</p>
                <p className="mt-3 text-[9px] uppercase tracking-[0.1em] text-gray-300 sm:text-xs sm:tracking-[0.2em]">{u.label}</p>
              </div>
            </Fragment>
          ))}
        </div>

        {/* 3. La course (lien vers sa page), date et lieu sur étiquette rouge */}
        <div className="lg:text-right">
          <Link
            href={next.course.href}
            className="font-titres text-3xl uppercase leading-tight xl:text-4xl transition-colors duration-200 hover:text-gris-survol"
          >
            {next.course.name}
          </Link>
          {/* Date et lieu : étiquette rouge, texte blanc */}
          <p className="mt-4">
            <span className="inline-block bg-rouge px-3 py-2 text-xl text-white xl:text-2xl">
              {next.course.dateLabel} · {next.course.place}
            </span>
          </p>
        </div>
      </div>
    </section>
  );
}
