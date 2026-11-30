"use client";

import Image from "next/image";
import { useRef, useState, type CSSProperties, type KeyboardEvent } from "react";
import { ChevronLeft, ChevronRight, X } from "lucide-react";
import { t } from "@/i18n/config";
import type { Dictionary } from "@/i18n/dictionaries";

/** Grille de photos ; un clic ouvre la photo en grand (flèches, clavier, Échap ou clic à côté pour fermer). */
export default function PhotoGallery({
  photos,
  labels,
}: {
  photos: { src: string; alt: string }[];
  labels: Dictionary["photosPage"];
}) {
  const dialogRef = useRef<HTMLDialogElement>(null);
  const [index, setIndex] = useState<number | null>(null);

  const open = (i: number) => {
    setIndex(i);
    dialogRef.current?.showModal();
  };
  const move = (step: number) => setIndex((i) => (i === null ? i : (i + step + photos.length) % photos.length));
  const onKeyDown = (e: KeyboardEvent) => {
    if (e.key === "ArrowLeft") move(-1);
    if (e.key === "ArrowRight") move(1);
  };
  const current = index === null ? null : photos[index];
  const buttonClass =
    "absolute flex h-11 w-11 items-center justify-center bg-black/70 text-white transition-colors duration-200 hover:bg-white hover:text-black";

  return (
    <>
      <ul className="grid grid-cols-2 gap-2 md:grid-cols-3 md:gap-4">
        {photos.map((p, i) => (
          <li key={p.src} data-reveal-img="" suppressHydrationWarning style={{ "--delai": `${(i % 3) * 100}ms` } as CSSProperties}>
            <button
              type="button"
              onClick={() => open(i)}
              aria-label={t(labels.enlarge, { name: p.alt })}
              className="group relative block aspect-square w-full overflow-hidden rounded-carte"
            >
              <Image
                src={p.src}
                alt={p.alt}
                fill
                sizes="(min-width: 768px) 33vw, 50vw"
                className="object-cover transition-transform duration-300 ease-out group-hover:scale-105"
              />
            </button>
          </li>
        ))}
      </ul>

      <dialog
        ref={dialogRef}
        aria-label={current?.alt}
        onKeyDown={onKeyDown}
        onClose={() => setIndex(null)}
        className="m-0 h-dvh max-h-none w-dvw max-w-none bg-black/95 backdrop:bg-black/80"
      >
        {current && (
          <div className="relative h-full w-full" onClick={(e) => e.target === e.currentTarget && dialogRef.current?.close()}>
            <Image src={current.src} alt={current.alt} fill sizes="100vw" className="pointer-events-none object-contain p-4 md:p-14" />
            <button type="button" aria-label={labels.close} onClick={() => dialogRef.current?.close()} className={`${buttonClass} right-3 top-3`}>
              <X aria-hidden className="h-5 w-5" />
            </button>
            <button type="button" aria-label={labels.previous} onClick={() => move(-1)} className={`${buttonClass} left-3 top-1/2 -translate-y-1/2`}>
              <ChevronLeft aria-hidden className="h-6 w-6" />
            </button>
            <button type="button" aria-label={labels.next} onClick={() => move(1)} className={`${buttonClass} right-3 top-1/2 -translate-y-1/2`}>
              <ChevronRight aria-hidden className="h-6 w-6" />
            </button>
          </div>
        )}
      </dialog>
    </>
  );
}
