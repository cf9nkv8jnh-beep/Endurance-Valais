// Les 4 valeurs : cartes de la page d'accueil (« Pourquoi Endurance Valais ? ») et chapitre
// « Nos valeurs » de la page À propos. Une photo par valeur, dans public/images/valeurs/.
// Pour mettre ta vraie photo : ajoute-la avec un NOUVEAU nom, puis change le chemin ici.
// Titres et textes alternatifs : /dictionaries (clé "why.items") ; explications : "about.values".

export type ValueId = "localRaces" | "fun" | "community" | "bibs";

/** `anchor` : ancre de la valeur sur la page À propos (/a-propos#communaute…). */
export const VALUES: { id: ValueId; anchor: string; photo: string }[] = [
  { id: "localRaces", anchor: "petites-courses", photo: "/images/valeurs/coureur-route-campagne.jpg" },
  { id: "fun", anchor: "plaisir", photo: "/images/valeurs/coureurs-coucher-soleil.jpg" },
  { id: "community", anchor: "communaute", photo: "/images/valeurs/groupe-amis.jpg" },
  { id: "bibs", anchor: "dossards", photo: "/images/valeurs/peloton-dossards.jpg" },
];
