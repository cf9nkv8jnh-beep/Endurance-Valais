// Carrousel de la grande photo de la page d'accueil : une photo par diapositive.
// Photos dans public/images/accueil/. Pour mettre ta vraie photo : ajoute-la dans ce dossier
// avec un NOUVEAU nom, puis change le chemin ici (un fichier remplacé sous le même nom peut
// rester affiché en cache). Les textes (surtitre, titre, bouton, texte alternatif) sont dans
// /dictionaries (clé "hero").

export type HeroSlideId = "nextRace" | "about" | "volunteer" | "find";

/** Ordre d'affichage des diapositives. */
export const HERO_SLIDES: { id: HeroSlideId; photo: string }[] = [
  { id: "nextRace", photo: "/images/accueil/coureur-sentier-montagne.jpg" },
  { id: "about", photo: "/images/accueil/groupe-montagne.jpg" },
  { id: "volunteer", photo: "/images/accueil/benevoles-ravitaillement.jpg" },
  { id: "find", photo: "/images/accueil/sentier-vallee.jpg" },
];
