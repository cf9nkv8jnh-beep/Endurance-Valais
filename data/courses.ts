// Source unique des courses : ajoute une entrée dans `courses`, et le carrousel,
// le compte à rebours, la carte, le menu et les filtres se mettent à jour tout seuls.

import type { Credit } from "@/data/credits";
import { dateLocales, localePath, t, type Locale } from "@/i18n/config";

/** Texte dans les 3 langues du site. */
export type Localized = Record<Locale, string>;

export type Course = {
  slug: string;
  name: string;
  /** Commune, utilisée pour le filtre « Courses par localisation ». */
  commune: string;
  /** Texte de lieu affiché (si différent de la commune). */
  place?: string;
  /** Date au format AAAA-MM-JJ (utilisée par le compte à rebours et la « prochaine course »). */
  date: string;
  /** true = date non confirmée : « date provisoire » s'affiche sous la date. */
  dateProvisoire?: boolean;
  /** true = plus de place : badge « Complet » (automatique quand la date est passée). */
  complet?: boolean;
  /** Heure de départ (HH:MM, heure suisse). Sans heure : début de la journée. */
  startTime?: string;
  /** Distances des parcours en km. Vide = à compléter. */
  distances: number[];
  /** Les courses Backyard ont leur propre catégorie (pas classées par distance). */
  format?: "backyard";
  /** Position sur la carte [latitude, longitude]. */
  coords: [number, number];
  /**
   * Photo de la course : fichier dans public/images/courses/ (ex. "/images/courses/ma-course.jpg").
   * Les courses avec une photo apparaissent dans le carrousel de la page d'accueil.
   */
  image?: string;
  /** Cadrage de la photo (object-position), ex. "45% 75%". Par défaut : centrée. */
  imagePosition?: string;
  /** Auteur et licence de la photo, affichés en pied de page. */
  credit?: Credit;
  description?: Localized;
  /** Organisateur (affiché sur la page Partenaires). Sans organisateur : le nom de la course. */
  organizer?: Organizer;
  /**
   * Ouverture des inscriptions au public, heure suisse : "AAAA-MM-JJ" ou "AAAA-MM-JJTHH:MM".
   * Sert au calcul de l'accès anticipé du programme fidélité (voir lib/loyalty.ts).
   */
  registrationOpens?: string;
  /** Dénivelé positif du plus long parcours, en mètres. */
  elevationGain?: number;
};

export type Organizer = {
  name: string;
  /** Logo dans public/ (ex. "/images/partners/ski-club-grone.png"). */
  logo?: string;
  /** Site web de l'organisateur. */
  url?: string;
};

/** Photo utilisée quand une course n'a pas encore de photo. */
export const DEFAULT_IMAGE = "/images/courses/placeholder.jpg";

export const courses: Course[] = [
  {
    slug: "trail-des-dents-du-midi",
    name: "Trail des Dents du Midi",
    commune: "Champéry",
    date: "2026-09-19",
    distances: [], // TODO : distance(s) à compléter
    coords: [46.1775, 6.8697],
    image: "/images/courses/sommet-haute-montagne.jpg",
    description: {
      fr: "Une boucle de montagne organisée depuis plus de 50 ans.",
      de: "Eine Bergrunde, die seit über 50 Jahren organisiert wird.",
      en: "A mountain loop that has been held for more than 50 years.",
    },
  },
  {
    slug: "defi-des-muverans",
    name: "Défi des Muverans",
    commune: "Ovronnaz",
    date: "2027-09-06", // dernière édition connue : 6 septembre 2025
    dateProvisoire: true,
    distances: [9, 60],
    coords: [46.1987, 7.1733],
    image: "/images/courses/crete.jpg",
    description: {
      fr: "Un 60 km, un 60 km en relais et un 9 km.",
      de: "Ein 60-km-Lauf, ein 60-km-Staffellauf und ein 9-km-Lauf.",
      en: "A 60 km race, a 60 km relay and a 9 km race.",
    },
  },
  {
    slug: "trail-du-velan",
    name: "Trail du Vélan",
    commune: "Bourg-Saint-Pierre",
    date: "2026-07-18",
    distances: [6.8, 15, 21, 45], // TODO : vérifier les 2 distances intermédiaires
    coords: [45.9497, 7.2083],
    image: "/images/courses/neige-sommet.jpg",
    description: {
      fr: "Quatre parcours de 6,8 à 45 km, au pied du Mont Vélan et du Grand Combin.",
      de: "Vier Strecken von 6,8 bis 45 km, am Fuss des Mont Vélan und des Grand Combin.",
      en: "Four routes from 6.8 to 45 km, at the foot of Mont Vélan and the Grand Combin.",
    },
  },
  {
    slug: "trail-des-cabanes-fully-sorniot",
    name: "Trail des Cabanes et Fully-Sorniot",
    commune: "Fully",
    date: "2027-09-19", // Fully-Sorniot 2026 : 19 septembre
    dateProvisoire: true,
    distances: [], // TODO : distance(s) à compléter
    coords: [46.1386, 7.1137],
    image: "/images/courses/chemin-vignes.jpg",
    description: {
      fr: "Un parcours à travers vignes, châtaigneraies et lacs autour de la montagne de Sorniot.",
      de: "Eine Strecke durch Reben, Kastanienhaine und Seen rund um die Alp Sorniot.",
      en: "A route through vineyards, chestnut groves and lakes around the Sorniot mountain.",
    },
  },
  {
    slug: "trail-de-bouzerou",
    name: "Trail de Bouzerou",
    commune: "Grône",
    date: "2027-05-22", // édition 2026 : 22-23 mai
    dateProvisoire: true,
    organizer: { name: "Ski-Club de Grône" },
    distances: [33], // TODO : ajouter les 3 autres parcours
    elevationGain: 2200,
    coords: [46.2493, 7.4592],
    image: "/images/courses/foret.jpg",
    description: {
      fr: "Quatre courses jusqu'à 33 km et 2200 m de dénivelé, organisées par le Ski-Club de Grône.",
      de: "Vier Läufe bis 33 km und 2200 Höhenmeter, organisiert vom Ski-Club Grône.",
      en: "Four races of up to 33 km and 2,200 m of elevation gain, organised by the Grône Ski Club.",
    },
  },
  {
    slug: "trail-des-planets",
    name: "Trail des Planets",
    commune: "Evionnaz",
    place: "Evionnaz, Mex et Les Planets",
    date: "2026-08-15",
    distances: [], // TODO : distances des 3 parcours
    coords: [46.1815, 7.0233],
    image: "/images/courses/village-montagne.jpg",
    description: {
      fr: "Trois parcours en montagne.",
      de: "Drei Bergstrecken.",
      en: "Three mountain routes.",
    },
  },
  {
    slug: "inalpe-dynafit-trail",
    name: "Inalpe Dynafit 2.0 Trail",
    commune: "Haute-Nendaz",
    place: "Haute-Nendaz (Plaine des Ecluses)",
    date: "2026-08-29",
    distances: [15.5, 30, 42],
    elevationGain: 3500,
    coords: [46.1795, 7.293],
    image: "/images/courses/alpage.jpg",
    description: {
      fr: "Des parcours de 15,5 km, 30 km et 42 km (3500 m de dénivelé pour le plus long), ainsi que des courses pour enfants.",
      de: "Strecken von 15,5 km, 30 km und 42 km (3500 Höhenmeter für die längste) sowie Kinderläufe.",
      en: "Routes of 15.5 km, 30 km and 42 km (3,500 m of elevation gain for the longest), plus races for children.",
    },
  },
  {
    slug: "trail-des-chateaux",
    name: "Trail des Châteaux",
    commune: "Sion",
    date: "2026-12-05",
    distances: [], // TODO : distance(s) à compléter
    coords: [46.2347, 7.3648],
    image: "/images/courses/sion-valere-tourbillon.jpg",
    imagePosition: "47% 75%",
    credit: {
      title: "Valère et Tourbillon, Sion",
      author: "Christian David",
      license: "CC BY-SA 4.0",
      licenseUrl: "https://creativecommons.org/licenses/by-sa/4.0/",
      source: "https://commons.wikimedia.org/wiki/File:Val%C3%A8re_et_Tourbillon.jpg",
    },
  },
  {
    slug: "backyard-ultra",
    name: "Backyard Ultra",
    commune: "Saillon",
    date: "2027-10-17", // édition d'automne 2026 : 17-18 octobre
    dateProvisoire: true,
    distances: [6.7],
    format: "backyard",
    coords: [46.1712, 7.1873],
    image: "/images/courses/lac.jpg",
    description: {
      fr: "Des boucles de 6,7 km.",
      de: "Runden von 6,7 km.",
      en: "Loops of 6.7 km.",
    },
  },
];

// ---------- Catégories (« Courses par type ») ----------
// Les noms affichés sont dans les fichiers de traduction (clé "categories").

type DistanceBand = { id: string; min: number; max: number };

/** Tranches de distance [min, max[. Une catégorie vide n'apparaît pas dans le menu. */
const DISTANCE_BANDS: DistanceBand[] = [
  { id: "decouverte", min: 0, max: 20 },
  { id: "trail", min: 20, max: 50 },
  { id: "longue-distance", min: 50, max: 100 },
  { id: "ultra", min: 100, max: Infinity },
];

const BACKYARD_ID = "backyard";

/** Une course apparaît dans chaque catégorie qui contient l'un de ses parcours. */
export function courseTypes(course: Course): string[] {
  if (course.format === "backyard") return [BACKYARD_ID];
  return DISTANCE_BANDS.filter((b) =>
    course.distances.some((d) => d >= b.min && d < b.max),
  ).map((b) => b.id);
}

/** Identifiants des catégories qui ont au moins une course. */
export const categoryIds: string[] = [...DISTANCE_BANDS.map((b) => b.id), BACKYARD_ID].filter(
  (id) => courses.some((c) => courseTypes(c).includes(id)),
);

/** Distances du menu « Courses » (sans le Backyard). */
export const distanceIds = categoryIds.filter((id) => id !== BACKYARD_ID);

// ---------- Communes (« Courses par localisation ») ----------

export const slugify = (s: string) =>
  s
    .normalize("NFD")
    .replace(/[̀-ͯ]/g, "")
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-|-$/g, "");

/** Communes générées à partir des courses, dans l'ordre du catalogue. */
export const locations: { slug: string; name: string }[] = Array.from(
  new Map(
    courses.map((c) => [slugify(c.commune), { slug: slugify(c.commune), name: c.commune }]),
  ).values(),
);

// ---------- Utilitaires ----------

export function getCourse(slug: string) {
  return courses.find((c) => c.slug === slug);
}

export function placeLabel(course: Course) {
  return course.place ?? course.commune;
}

export function formatDate(course: Course, lang: Locale) {
  return new Date(`${course.date}T12:00:00`).toLocaleDateString(dateLocales[lang], {
    day: "numeric",
    month: "long",
    year: "numeric",
  });
}

export function formatDistances(course: Course, lang: Locale, loopsTemplate: string) {
  if (course.distances.length === 0) return null;
  const km = course.distances.map((d) => `${d.toLocaleString(dateLocales[lang])} km`);
  return course.format === "backyard" ? t(loopsTemplate, { km: km[0] }) : km.join(" · ");
}

/** `today` au format AAAA-MM-JJ (voir lib/today.ts). */
export function isPast(course: Course, today: string) {
  return course.date < today;
}

/** À venir d'abord (par date), puis éditions passées. */
export function sortCourses(list: Course[], today: string) {
  return [...list].sort(
    (a, b) => Number(isPast(a, today)) - Number(isPast(b, today)) || a.date.localeCompare(b.date),
  );
}

export function filterCourses(list: Course[], { type, lieu }: { type?: string; lieu?: string }) {
  return list.filter(
    (c) => (!type || courseTypes(c).includes(type)) && (!lieu || slugify(c.commune) === lieu),
  );
}

// ---------- Partenaires (organisateurs) ----------

export type Partner = Organizer & { courses: { slug: string; name: string }[] };

/**
 * Organisateurs des courses du catalogue, générés à partir des données :
 * un organisateur qui gère plusieurs courses n'apparaît qu'une fois.
 */
export const partners: Partner[] = Array.from(
  courses
    .reduce((map, c) => {
      const organizer = c.organizer ?? { name: c.name };
      const partner = map.get(organizer.name) ?? { ...organizer, courses: [] };
      partner.courses.push({ slug: c.slug, name: c.name });
      return map.set(organizer.name, partner);
    }, new Map<string, Partner>())
    .values(),
);

/** Course mise en avant dans le carrousel d'accueil : la prochaine ; sinon la plus récente. */
export function featuredCourse(today: string): Course {
  const byDate = [...courses].sort((a, b) => a.date.localeCompare(b.date));
  return byDate.find((c) => !isPast(c, today)) ?? byDate[byDate.length - 1];
}

// ---------- État des inscriptions (badge des cartes) ----------

export type RegistrationStatus = "open" | "full";

/**
 * Badge d'une course : « Complet » si sa date est passée ou si `complet` est à true,
 * sinon « Inscriptions ouvertes ». `today` au format AAAA-MM-JJ (voir lib/today.ts).
 */
export function registrationStatus(course: Course, today: string): RegistrationStatus {
  return course.complet || isPast(course, today) ? "full" : "open";
}

/** Données légères envoyées aux composants navigateur (carrousels, carte, compte à rebours). */
export type CourseSummary = {
  slug: string;
  href: string;
  name: string;
  place: string;
  dateLabel: string;
  /** « date provisoire » (traduit) si la date n'est pas confirmée. */
  provisional?: string;
  /** Date (AAAA-MM-JJ) et heure de départ, si connue. */
  date: string;
  startTime?: string;
  coords: [number, number];
  image: string;
  imagePosition?: string;
  past: boolean;
  status: RegistrationStatus;
};

export function toSummary(
  course: Course,
  { today, lang, provisionalLabel }: { today: string; lang: Locale; provisionalLabel: string },
): CourseSummary {
  return {
    slug: course.slug,
    href: localePath(lang, `/courses/${course.slug}`),
    name: course.name,
    place: placeLabel(course),
    dateLabel: formatDate(course, lang),
    provisional: course.dateProvisoire ? provisionalLabel : undefined,
    date: course.date,
    startTime: course.startTime,
    coords: course.coords,
    image: course.image ?? DEFAULT_IMAGE,
    imagePosition: course.imagePosition,
    past: isPast(course, today),
    status: registrationStatus(course, today),
  };
}
