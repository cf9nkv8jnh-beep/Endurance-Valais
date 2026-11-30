"use client";

import Image from "next/image";
import Link from "next/link";
import { useEffect, useRef, useState, useSyncExternalStore } from "react";
import { ChevronLeft, ChevronRight } from "lucide-react";
import { t } from "@/i18n/config";
import type { Dictionary } from "@/i18n/dictionaries";

/** Durée d'affichage d'une diapositive (ou durée de sa vidéo si elle est plus courte). */
const AUTOPLAY_MS = 8000;
/** Distance minimale (px) d'un glissement au doigt pour changer de diapositive. */
const SWIPE_PX = 50;
/** Durée du fondu : la vidéo précédente est retirée une fois le fondu terminé. */
const FADE_MS = 1100;
/** Poster seul (pas de vidéo) : petits écrans et réduction des animations. */
const POSTER_ONLY = "(max-width: 767px), (prefers-reduced-motion: reduce)";

const subscribePosterOnly = (onChange: () => void) => {
  const mql = window.matchMedia(POSTER_ONLY);
  mql.addEventListener("change", onChange);
  return () => mql.removeEventListener("change", onChange);
};
const subscribeVisibility = (onChange: () => void) => {
  document.addEventListener("visibilitychange", onChange);
  return () => document.removeEventListener("visibilitychange", onChange);
};
const isTabHidden = () => document.hidden;

const isPosterOnly = () => window.matchMedia(POSTER_ONLY).matches;

/** Une diapositive, déjà préparée par la page d'accueil (textes traduits, liens). */
export type HeroSlide = {
  id: string;
  video: string;
  poster: string;
  alt: string;
  kicker: string;
  title: string;
  /** Ligne sous le titre (ex. date et lieu de la prochaine course). */
  details?: string;
  /** Petite mention grise sous les détails (ex. « date provisoire »). */
  note?: string;
  button: string;
  href: string;
};

/**
 * Grand carrousel de vidéos de la page d'accueil.
 * - texte aligné à gauche, partie droite de l'image libre
 * - changement automatique (8 s) en fondu, en boucle infinie ; flèches, points, glissement tactile :
 *   le défilement repart alors de la nouvelle diapositive
 * - la barre de progression commande le défilement : quand elle est pleine, on passe à la suivante
 * - pause seulement si la souris survole le carrousel ou si l'onglet du navigateur est caché
 * - seules la vidéo affichée et la suivante sont chargées
 * - poster à la place de la vidéo sur mobile, ou si la vidéo ne se charge pas
 */
export default function HeroCarousel({ slides, labels }: { slides: HeroSlide[]; labels: Dictionary["hero"] }) {
  const count = slides.length;
  // Diapositive affichée, celle d'avant (gardée le temps du fondu) et numéro de passage (relance la barre)
  const [{ index, previous, run }, setPosition] = useState<{ index: number; previous: number | null; run: number }>({
    index: 0,
    previous: null,
    run: 0,
  });
  const [hovered, setHovered] = useState(false);
  const tabHidden = useSyncExternalStore(subscribeVisibility, isTabHidden, () => false);
  const paused = hovered || tabHidden;
  // Durée des vidéos (ms), connue une fois la vidéo chargée
  const [durations, setDurations] = useState<Record<string, number>>({});
  const [failed, setFailed] = useState<ReadonlySet<string>>(() => new Set());
  // Le serveur rend les posters ; le navigateur ajoute ensuite les vidéos sur grand écran
  const posterOnly = useSyncExternalStore(subscribePosterOnly, isPosterOnly, () => true);
  const touchStartX = useRef<number | null>(null);

  const goTo = (i: number) =>
    setPosition((p) => {
      const target = ((i % count) + count) % count;
      return { index: target, previous: target === p.index ? p.previous : p.index, run: p.run + 1 };
    });

  // Fondu terminé : on décharge la vidéo précédente
  useEffect(() => {
    if (previous === null) return;
    const id = setTimeout(() => setPosition((p) => ({ ...p, previous: null })), FADE_MS);
    return () => clearTimeout(id);
  }, [index, previous]);

  if (count === 0) return null;
  const current = slides[index];
  // Diapositives montées : l'affichée, la suivante (préchargée) et celle qui disparaît en fondu
  const mounted = new Set([index, (index + 1) % count]);
  if (previous !== null) mounted.add(previous);

  return (
    <section
      aria-roledescription="carousel"
      aria-label={labels.slides}
      // Souris uniquement : un toucher sur mobile ne doit jamais bloquer le défilement
      onPointerEnter={(e) => e.pointerType === "mouse" && setHovered(true)}
      onPointerLeave={() => setHovered(false)}
      onTouchStart={(e) => (touchStartX.current = e.touches[0].clientX)}
      onTouchEnd={(e) => {
        if (touchStartX.current === null) return;
        const dx = e.changedTouches[0].clientX - touchStartX.current;
        if (Math.abs(dx) > SWIPE_PX) goTo(index + (dx < 0 ? 1 : -1));
        touchStartX.current = null;
      }}
      className="relative flex min-h-svh overflow-hidden bg-black text-white"
    >
      {/* Vidéos par-dessus leur poster (fondu enchaîné) */}
      {slides.map((s, i) => (
        <div
          key={s.id}
          aria-hidden={i !== index}
          className={`absolute inset-0 transition-opacity duration-1000 ease-in-out ${i === index ? "opacity-100" : "opacity-0"}`}
        >
          {mounted.has(i) && (
            <>
              <Image src={s.poster} alt={s.alt} fill sizes="100vw" preload={i === 0} className="object-cover" />
              {!posterOnly && !failed.has(s.id) && (
                <SlideVideo
                  src={s.video}
                  active={i === index}
                  onDuration={(ms) => setDurations((d) => ({ ...d, [s.id]: ms }))}
                  onFail={() => setFailed((f) => new Set(f).add(s.id))}
                />
              )}
            </>
          )}
        </div>
      ))}

      {/* Ombre sombre à gauche (lisibilité du texte) et en haut (barre de navigation transparente) */}
      <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/75 via-black/30 to-transparent md:bg-gradient-to-r md:from-black/70 md:via-black/25 md:to-transparent" />
      <div className="pointer-events-none absolute inset-x-0 top-0 h-44 bg-gradient-to-b from-black/70 via-black/30 to-transparent" />

      {/* Texte de la diapositive : à gauche, en bas sur mobile, centré verticalement sur ordinateur */}
      <div className="relative z-10 mx-auto flex w-full max-w-7xl items-end px-6 pb-28 pt-36 md:items-center md:px-10 md:pb-24">
        <div key={current.id} aria-live={paused ? "polite" : "off"} className="animate-fade-in max-w-2xl">
          <p className="font-titres text-xl uppercase tracking-[0.04em] text-white [text-shadow:0_1px_8px_rgb(0_0_0/0.7)] md:text-3xl">{current.kicker}</p>
          <h2 className="mt-2 text-[clamp(2.75rem,7vw,6.5rem)]">{current.title}</h2>
          {current.details && <p className="mt-5 text-xl text-white/90 md:text-2xl">{current.details}</p>}
          {current.note && <p className="mt-1 text-sm text-gray-300">{current.note}</p>}
          <Link href={current.href} className="btn btn-clair mt-9 px-8 py-5 text-sm md:px-12 md:py-6 md:text-base">
            {current.button}
            <ChevronRight aria-hidden className="h-5 w-5 shrink-0" />
          </Link>
        </div>
      </div>

      {/* Navigation : flèches + points (point actif en blanc) */}
      {count > 1 && (
        <div className="absolute inset-x-0 bottom-6 z-10">
        <div className="flex items-center justify-center gap-4">
          <button
            type="button"
            aria-label={labels.previous}
            onClick={() => goTo(index - 1)}
            className="flex h-9 w-9 items-center justify-center bg-black/70 transition-colors duration-200 hover:bg-black"
          >
            <ChevronLeft aria-hidden className="h-5 w-5" />
          </button>
          <div className="flex gap-2">
            {slides.map((s, i) => (
              <button
                key={s.id}
                type="button"
                aria-label={t(labels.goTo, { name: s.kicker })}
                aria-current={i === index}
                onClick={() => goTo(i)}
                className="flex h-6 w-6 items-center justify-center"
              >
                <span
                  className={`block h-2.5 w-2.5 rounded-full transition-colors duration-300 ${i === index ? "bg-white" : "bg-white/45 hover:bg-white/80"}`}
                />
              </button>
            ))}
          </div>
          <button
            type="button"
            aria-label={labels.next}
            onClick={() => goTo(index + 1)}
            className="flex h-9 w-9 items-center justify-center bg-black/70 transition-colors duration-200 hover:bg-black"
          >
            <ChevronRight aria-hidden className="h-5 w-5" />
          </button>
        </div>
        {/* Temps restant avant la diapositive suivante */}
        <div aria-hidden className="mx-auto mt-3 h-0.5 w-36 overflow-hidden bg-white/30">
          <div
            key={run}
            className="hero-progress h-full origin-left bg-white"
            style={{
              animationDuration: `${posterOnly ? AUTOPLAY_MS : Math.min(AUTOPLAY_MS, durations[current.id] ?? AUTOPLAY_MS)}ms`,
              animationPlayState: paused ? "paused" : "running",
            }}
            onAnimationEnd={() => goTo(index + 1)}
          />
        </div>
        </div>
      )}
    </section>
  );
}

/** Vidéo muette en boucle : lue seulement quand sa diapositive est affichée. */
function SlideVideo({ src, active, onDuration, onFail }: {
  src: string;
  active: boolean;
  onDuration: (ms: number) => void;
  onFail: () => void;
}) {
  const ref = useRef<HTMLVideoElement>(null);

  useEffect(() => {
    const video = ref.current;
    if (!video) return;
    if (active) {
      // Lecture automatique refusée par le navigateur : le poster reste visible dessous
      video.play().catch(() => {});
    } else {
      video.pause();
    }
  }, [active]);

  return (
    <video
      ref={ref}
      src={src}
      muted
      loop
      playsInline
      preload="auto"
      aria-hidden
      tabIndex={-1}
      onLoadedMetadata={(e) => Number.isFinite(e.currentTarget.duration) && onDuration(e.currentTarget.duration * 1000)}
      onError={onFail}
      className="absolute inset-0 h-full w-full object-cover"
    />
  );
}
