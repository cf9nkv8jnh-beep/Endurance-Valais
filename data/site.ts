import siteData from "@/content/site.json";

// Réglages généraux du site. Les textes affichés sont dans /dictionaries (fr, de, en).

// Nom, Instagram et e-mail : content/site.json (modifiable depuis la page admin Pages CMS).
export const SITE: { name: string; instagram: string; email: string } = siteData;

/** Filtre par commune (?lieu=…) : il fonctionne toujours, true l'affiche sur la page des courses. */
export const SHOW_LOCATION_FILTER: boolean = false;

/** Chemins des pages (sans la langue, ajoutée automatiquement). */
export const PATHS = {
  home: "/",
  courses: "/courses",
  volunteers: "/benevoles",
  about: "/a-propos",
  story: "/a-propos#projet",
  values: "/a-propos#valeurs",
  loyalty: "/fidelite",
  photos: "/photos",
  news: "/news",
  contact: "/contact",
  partners: "/partenaires",
  sponsors: "/partenaires#sponsors",
  account: "/compte",
};
