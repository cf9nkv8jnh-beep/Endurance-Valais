// Source unique des courses : ajoute une entrée dans content/courses.json, et le carrousel,
// le compte à rebours, la carte, le menu et les filtres se mettent à jour tout seuls.

import type { Credit } from "@/data/credits";
import coursesData from "@/content/courses.json";
import { cleanContent } from "@/lib/clean-content";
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
  /** true = date non confirmée : non affiché pour l'instant (à réutiliser plus tard). */
  dateProvisoire?: boolean;
  /** true = plus de place : badge « Complète » (automatique quand la date est passée). */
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

/**
 * Les courses sont dans content/courses.json (modifiable depuis la page admin Pages CMS).
 * Dans le fichier, la position est en `latitude` / `longitude` (plus simple à remplir),
 * et `notes` est un pense-bête interne jamais affiché sur le site.
 */
type CourseEntry = Omit<Course, "coords" | "distances"> & {
  latitude: number;
  longitude: number;
  /** La page admin retire la liste quand elle est vide : on remet une liste vide. */
  distances?: number[];
  notes?: string;
};

export const courses: Course[] = cleanContent(coursesData as CourseEntry[]).map(
  ({ latitude, longitude, ...course }) => {
    delete course.notes;
    return { ...course, distances: course.distances ?? [], coords: [latitude, longitude] };
  },
);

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
 * Badge d'une course : « Complète » si sa date est passée ou si `complet` est à true,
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
  { today, lang }: { today: string; lang: Locale },
): CourseSummary {
  return {
    slug: course.slug,
    href: localePath(lang, `/courses/${course.slug}`),
    name: course.name,
    place: placeLabel(course),
    dateLabel: formatDate(course, lang),
    date: course.date,
    startTime: course.startTime,
    coords: course.coords,
    image: course.image ?? DEFAULT_IMAGE,
    imagePosition: course.imagePosition,
    past: isPast(course, today),
    status: registrationStatus(course, today),
  };
}
