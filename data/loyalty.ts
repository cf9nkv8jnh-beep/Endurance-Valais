// ============================================================================
//  PROGRAMME FIDÉLITÉ : réglages
//  Toutes les valeurs ci-dessous sont PROVISOIRES. Modifie-les ici :
//  la page « Programme fidélité » et les calculs se mettent à jour tout seuls.
//  Les textes (noms des niveaux, phrases) sont dans /dictionaries (clé "loyalty").
// ============================================================================

/** Identifiants des niveaux, du plus bas au plus haut. */
export type LevelId = "decouvreur" | "fidele" | "legende";

export type LoyaltyLevel = {
  id: LevelId;
  /** Nombre de points à partir duquel on atteint ce niveau. */
  minPoints: number;
  /** Avance d'inscription sur l'ouverture publique, en heures (0 = ouverture normale). */
  earlyAccessHours: number;
  /** Dossards à prix réduit. */
  reducedPrice: boolean;
  /** Statut imprimé sur le dossard. */
  statusOnBib: boolean;
};

/** Les niveaux, du plus bas au plus haut. */
const LEVELS: LoyaltyLevel[] = [
  { id: "decouvreur", minPoints: 0, earlyAccessHours: 0, reducedPrice: false, statusOnBib: false },
  { id: "fidele", minPoints: 50, earlyAccessHours: 48, reducedPrice: true, statusOnBib: false },
  { id: "legende", minPoints: 150, earlyAccessHours: 7 * 24, reducedPrice: true, statusOnBib: true },
];

export const LOYALTY = {
  /**
   * Points gagnés pour une course terminée, selon la catégorie du parcours couru.
   * Les clés correspondent aux catégories de data/courses.ts.
   * Pour la catégorie « 100 km et plus », ajoute par ex. `ultra: 75`.
   */
  pointsPerFinish: {
    decouverte: 10, // 0-20 km
    trail: 25, // 20-50 km
    "longue-distance": 50, // 50-100 km
    backyard: 25,
  } as Record<string, number>,

  /** Points pour une journée de bénévolat sur une course. TODO : valeur à définir. */
  volunteerPoints: 15,

  /** Bonus quand on termine une course qu'on n'a encore jamais faite. */
  discoveryBonus: 10,

  levels: LEVELS,

  /** Défi Valais : nombre de courses dans des communes différentes, sur une même saison. */
  valaisChallengeCourses: 3,
};
