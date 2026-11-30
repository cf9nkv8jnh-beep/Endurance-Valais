// Carrousel du haut de la page d'accueil : une vidéo par diapositive (public/videos/accueil/).
// Pour mettre ta vraie vidéo : ajoute un .mp4 (H.264, sans son, 10-15 s, ~3 Mo) et son image
// `poster` avec un NOUVEAU nom, puis change les chemins ici (un fichier remplacé sous le même
// nom peut rester en cache). Les textes sont dans /dictionaries (clé "hero").
// Vidéos PROVISOIRES : Mixkit (Stock Video Free License) et Wikimedia Commons (voir `credit`).

import type { Credit } from "@/data/credits";

export type HeroSlideId = "nextRace" | "about" | "volunteer" | "find";

/** Ordre d'affichage. `poster` : image affichée sur mobile, ou si la vidéo ne se charge pas. */
export const HERO_SLIDES: { id: HeroSlideId; video: string; poster: string; credit?: Credit }[] = [
  { id: "nextRace", video: "/videos/accueil/coureurs-sentier.mp4", poster: "/videos/accueil/coureurs-sentier.jpg" },
  { id: "about", video: "/videos/accueil/coureurs-saas-fee.mp4", poster: "/videos/accueil/coureurs-saas-fee.jpg" },
  {
    id: "volunteer",
    video: "/videos/accueil/depart-benevoles.mp4",
    poster: "/videos/accueil/depart-benevoles.jpg",
    credit: {
      title: "Le Lion, Belfort 2019",
      author: "Thomas Bresson",
      license: "CC BY 4.0",
      licenseUrl: "https://creativecommons.org/licenses/by/4.0/",
      source: "https://commons.wikimedia.org/wiki/File:2019-09-29_le-lion-Belfort.webm",
    },
  },
  { id: "find", video: "/videos/accueil/coureuses-foret.mp4", poster: "/videos/accueil/coureuses-foret.jpg" },
];
