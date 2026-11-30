// Réglages généraux du site. Les textes affichés sont dans /dictionaries (fr, de, en).

export const SITE = {
  name: "Endurance Valais",
  // TODO : remplace par l'URL réelle de ton compte
  instagram: "https://instagram.com/",
  // TODO : remplace par ta vraie adresse e-mail
  email: "contact@endurance-valais.ch",
};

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
  join: "/rejoindre",
  account: "/compte",
};
