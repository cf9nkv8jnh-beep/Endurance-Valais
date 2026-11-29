// Logique du programme fidélité. Les valeurs viennent de data/loyalty.ts.
// Pas encore branché sur des comptes coureurs : ces fonctions sont prêtes
// pour le jour où le site saura qui est connecté et combien de points il a.

import { courseTypes, type Course } from "@/data/courses";
import { LOYALTY, type LevelId, type LoyaltyLevel } from "@/data/loyalty";
import { parseSwissDateTime } from "@/lib/swiss-time";

const HOUR = 3_600_000;

export function getLevelById(id: LevelId): LoyaltyLevel {
  const level = LOYALTY.levels.find((l) => l.id === id);
  if (!level) throw new Error(`Niveau inconnu : ${id}`);
  return level;
}

/** Niveau atteint avec un nombre de points donné. */
export function getLevelForPoints(points: number): LoyaltyLevel {
  return [...LOYALTY.levels].reverse().find((l) => points >= l.minPoints) ?? LOYALTY.levels[0];
}

/**
 * Points gagnés en terminant un parcours d'une course.
 * @param distanceKm distance du parcours couru (ignorée pour une backyard)
 * @param isFirstTime true si le coureur n'avait encore jamais fait cette course
 */
export function pointsForFinish(course: Course, distanceKm: number, isFirstTime: boolean): number {
  // Catégorie du parcours couru (ex. un 15 km d'une course qui propose aussi un 45 km → "decouverte")
  const category = courseTypes({ ...course, distances: [distanceKm] })[0];
  // Une catégorie sans barème (ex. "ultra") compte comme la plus longue catégorie connue
  const points = LOYALTY.pointsPerFinish[category] ?? LOYALTY.pointsPerFinish["longue-distance"];
  return points + (isFirstTime ? LOYALTY.discoveryBonus : 0);
}

/**
 * Date à partir de laquelle un niveau peut s'inscrire à une course :
 * ouverture publique moins l'avance du niveau.
 * Renvoie `null` si la date d'ouverture des inscriptions n'est pas encore connue.
 */
export function registrationOpensFor(course: Course, levelId: LevelId): Date | null {
  if (!course.registrationOpens) return null;
  const publicOpening = parseSwissDateTime(course.registrationOpens);
  return new Date(publicOpening - getLevelById(levelId).earlyAccessHours * HOUR);
}
