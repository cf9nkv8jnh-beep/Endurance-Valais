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
  // 2 chiffres (3 places pour les jours) ; tirets avant le 1er rendu
  const show = (value: number | null) => (value === null ? "--" : String(value).padStart(2, "0"));
  const units = [
    { label: labels.days, places: 3, value: show(remaining === null ? null : Math.floor(remaining / 86_400_000)) },
    { label: labels.hours, places: 2, value: show(remaining === null ? null : Math.floor(remaining / 3_600_000) % 24) },
    { label: labels.minutes, places: 2, value: show(remaining === null ? null : Math.floor(remaining / 60_000) % 60) },
    { label: labels.seconds, places: 2, value: show(remaining === null ? null : Math.floor(remaining / 1000) % 60) },
  ];

  const words = labels.label.split(" ");

  return (
    <section aria-label={labels.label} className="bg-gris-compte text-white">
      <div className="mx-auto grid max-w-7xl items-center gap-10 px-6 py-14 text-center md:px-10 lg:grid-cols-[1fr_auto_1fr] lg:gap-8 lg:py-12 lg:text-left">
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

        {/* 2. Horloge numérique : chiffres rouges sur leurs segments éteints, sans cadre */}
        <div
          role="timer"
          aria-live="off"
          className="grid grid-cols-[repeat(7,auto)] justify-center"
        >
          {units.map((u, i) => (
            <Fragment key={u.label}>
              {i > 0 && (
                <span aria-hidden style={{ gridColumn: i * 2 }} className="chrono chrono-points row-start-1 self-center">
                  :
                </span>
              )}
              <p style={{ gridColumn: i * 2 + 1 }} className="chrono chrono-groupe row-start-1 justify-self-center">
                {/* Segments éteints : un « 8 » complet derrière chaque chiffre */}
                <span aria-hidden className="chrono-eteint">
                  {"8".repeat(Math.max(u.places, u.value.length))}
                </span>
                {/* Chiffres allumés, calés à droite sur les segments éteints */}
                <span>{u.value}</span>
              </p>
              <p
                style={{ gridColumn: i * 2 + 1 }}
                className="row-start-2 mt-3 text-center text-[9px] uppercase tracking-normal text-gray-300 sm:text-xs sm:tracking-[0.2em]"
              >
                {u.label}
              </p>
            </Fragment>
          ))}
        </div>

        {/* 3. La course et bouton « En savoir plus » : deux liens vers sa page */}
        <div className="lg:text-right">
          <Link
            href={next.course.href}
            className="font-titres text-3xl uppercase leading-tight xl:text-4xl"
          >
            {next.course.name}
          </Link>
          <p className="mt-4">
            <Link
              href={next.course.href}
              aria-label={`${labels.more} : ${next.course.name}`}
              // Contour de focus blanc : le contour noir habituel ne se verrait pas sur la bande
              className="btn btn-accueil origin-left focus-visible:outline-white"
            >
              {labels.more}
            </Link>
          </p>
        </div>
      </div>
    </section>
  );
}
