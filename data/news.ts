// Articles de la page /news, du plus récent au plus ancien (tri automatique par date).
// Articles et images PROVISOIRES : remplace-les ou ajoute une entrée. Images dans public/images/news/.

import type { Localized } from "@/data/courses";

export type Article = { slug: string; date: string; image: string; title: Localized; text: Localized };

export const ARTICLES: Article[] = [
  {
    slug: "nouveau-site",
    date: "2026-11-30",
    image: "/images/news/coureur-aube.jpg",
    title: { fr: "Le site Endurance Valais prend forme", de: "Die Website von Endurance Valais nimmt Form an", en: "The Endurance Valais website takes shape" },
    text: {
      fr: "Article provisoire : le site réunit déjà les courses du catalogue sur une même carte.",
      de: "Provisorischer Artikel: Die Website vereint bereits die Läufe des Katalogs auf einer Karte.",
      en: "Provisional article: the site already brings the catalogue's races together on one map.",
    },
  },
  {
    slug: "programme-fidelite",
    date: "2026-11-15",
    image: "/images/news/cartes.jpg",
    title: { fr: "Un programme fidélité en préparation", de: "Ein Treueprogramm in Vorbereitung", en: "A loyalty programme in preparation" },
    text: {
      fr: "Article provisoire : points, niveaux et accès anticipé, les règles sont en cours de définition.",
      de: "Provisorischer Artikel: Punkte, Stufen und früher Zugang – die Regeln werden noch festgelegt.",
      en: "Provisional article: points, levels and early access, the rules are still being defined.",
    },
  },
];
