// Source unique des courses : ajoute une entrée dans `courses`,
// et le carrousel, la carte, le menu et les filtres se mettent à jour tout seuls.

export type Course = {
  slug: string;
  name: string;
  /** Commune, utilisée pour le filtre « Courses par localisation ». */
  commune: string;
  /** Texte de lieu affiché (si différent de la commune). */
  place?: string;
  /** Date exacte au format AAAA-MM-JJ, si connue. */
  date?: string;
  /** Texte affiché quand la date exacte n'est pas connue. */
  dateText?: string;
  /** Distances des parcours en km. Vide = à compléter. */
  distances: number[];
  /** Les courses Backyard ont leur propre catégorie (pas classées par distance). */
  format?: "backyard";
  /** Position sur la carte [latitude, longitude]. */
  coords: [number, number];
  image: string;
  description?: string;
};

const unsplash = (id: string) => `https://images.unsplash.com/${id}`;

const IMG = {
  peaks: unsplash("photo-1464822759023-fed622ff2c3b"),
  trail: unsplash("photo-1551632811-561732d1e306"),
  ridge: unsplash("photo-1519904981063-b0cf448d479e"),
};

export const courses: Course[] = [
  {
    slug: "trail-des-dents-du-midi",
    name: "Trail des Dents du Midi",
    commune: "Champéry",
    date: "2026-09-19",
    distances: [], // TODO : distance(s) à compléter
    coords: [46.1775, 6.8697],
    image: IMG.peaks,
    description: "Une boucle de montagne organisée depuis plus de 50 ans.",
  },
  {
    slug: "defi-des-muverans",
    name: "Défi des Muverans",
    commune: "Ovronnaz",
    dateText: "Début septembre 2027",
    distances: [9, 60],
    coords: [46.1987, 7.1733],
    image: IMG.trail,
    description: "Un 60 km, un 60 km en relais et un 9 km.",
  },
  {
    slug: "trail-du-velan",
    name: "Trail du Vélan",
    commune: "Bourg-Saint-Pierre",
    date: "2026-07-18",
    distances: [6.8, 15, 21, 45], // TODO : vérifier les 2 distances intermédiaires
    coords: [45.9497, 7.2083],
    image: IMG.ridge,
    description: "Quatre parcours de 6,8 à 45 km, au pied du Mont Vélan et du Grand Combin.",
  },
  {
    slug: "trail-des-cabanes-fully-sorniot",
    name: "Trail des Cabanes et Fully-Sorniot",
    commune: "Fully",
    dateText: "Date à confirmer",
    distances: [], // TODO : distance(s) à compléter
    coords: [46.1386, 7.1137],
    image: IMG.trail,
    description:
      "Un parcours à travers vignes, châtaigneraies et lacs autour de la montagne de Sorniot.",
  },
  {
    slug: "trail-de-bouzerou",
    name: "Trail de Bouzerou",
    commune: "Grône",
    dateText: "Mai (date à confirmer)",
    distances: [33], // TODO : ajouter les 3 autres parcours
    coords: [46.2493, 7.4592],
    image: IMG.ridge,
    description:
      "Quatre courses jusqu'à 33 km et 2200 m de dénivelé, organisées par le Ski-Club de Grône.",
  },
  {
    slug: "trail-des-planets",
    name: "Trail des Planets",
    commune: "Evionnaz",
    place: "Evionnaz, Mex et Les Planets",
    date: "2026-08-15",
    distances: [], // TODO : distances des 3 parcours
    coords: [46.1815, 7.0233],
    image: IMG.peaks,
    description: "Trois parcours en montagne.",
  },
  {
    slug: "inalpe-dynafit-trail",
    name: "Inalpe Dynafit 2.0 Trail",
    commune: "Haute-Nendaz",
    place: "Haute-Nendaz (Plaine des Ecluses)",
    date: "2026-08-29",
    distances: [15.5, 30, 42],
    coords: [46.1795, 7.2930],
    image: IMG.trail,
    description:
      "Des parcours de 15,5 km, 30 km et 42 km (3500 m de dénivelé pour le plus long), ainsi que des courses pour enfants.",
  },
  {
    slug: "trail-des-chateaux",
    name: "Trail des Châteaux",
    commune: "Sion",
    date: "2026-12-05",
    distances: [], // TODO : distance(s) à compléter
    coords: [46.2347, 7.3648],
    image: IMG.ridge,
  },
  {
    slug: "backyard-ultra",
    name: "Backyard Ultra",
    commune: "Saillon",
    dateText: "Date à confirmer",
    distances: [6.7],
    format: "backyard",
    coords: [46.1712, 7.1873],
    image: IMG.peaks,
    description: "Des boucles de 6,7 km.",
  },
];

// ---------- Catégories (« Courses par type ») ----------

type DistanceBand = { id: string; label: string; min: number; max: number };

/** Tranches de distance [min, max[. Une catégorie vide n'apparaît pas dans le menu. */
const DISTANCE_BANDS: DistanceBand[] = [
  { id: "decouverte", label: "0-20 km · Découverte", min: 0, max: 20 },
  { id: "trail", label: "20-50 km · Trail", min: 20, max: 50 },
  { id: "longue-distance", label: "50-100 km · Longue distance", min: 50, max: 100 },
  { id: "ultra", label: "100 km et plus", min: 100, max: Infinity },
];

const BACKYARD = { id: "backyard", label: "Backyard" };

/** Une course apparaît dans chaque catégorie qui contient l'un de ses parcours. */
export function courseTypes(course: Course): string[] {
  if (course.format === "backyard") return [BACKYARD.id];
  return DISTANCE_BANDS.filter((b) =>
    course.distances.some((d) => d >= b.min && d < b.max),
  ).map((b) => b.id);
}

/** Catégories générées à partir des courses (seules celles qui ont au moins une course). */
export const categories: { id: string; label: string }[] = [...DISTANCE_BANDS, BACKYARD]
  .filter((cat) => courses.some((c) => courseTypes(c).includes(cat.id)))
  .map(({ id, label }) => ({ id, label }));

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
  new Map(courses.map((c) => [slugify(c.commune), { slug: slugify(c.commune), name: c.commune }])).values(),
);

// ---------- Utilitaires ----------

export function getCourse(slug: string) {
  return courses.find((c) => c.slug === slug);
}

export function placeLabel(course: Course) {
  return course.place ?? course.commune;
}

export function formatDate(course: Course) {
  if (course.date) {
    return new Date(`${course.date}T12:00:00`).toLocaleDateString("fr-CH", {
      day: "numeric",
      month: "long",
      year: "numeric",
    });
  }
  return course.dateText ?? "Date à confirmer";
}

export function formatDistances(course: Course) {
  if (course.distances.length === 0) return null;
  const km = course.distances.map((d) => `${d.toLocaleString("fr-CH")} km`);
  return course.format === "backyard" ? `Boucles de ${km[0]}` : km.join(" · ");
}

/** `today` au format AAAA-MM-JJ (voir lib/today.ts). */
export function isPast(course: Course, today: string) {
  return course.date !== undefined && course.date < today;
}

/** À venir d'abord (par date), puis dates à confirmer, puis éditions passées. */
export function sortCourses(list: Course[], today: string) {
  const rank = (c: Course) => (isPast(c, today) ? 2 : c.date ? 0 : 1);
  return [...list].sort(
    (a, b) => rank(a) - rank(b) || (a.date ?? "").localeCompare(b.date ?? ""),
  );
}

export function filterCourses(list: Course[], { type, lieu }: { type?: string; lieu?: string }) {
  return list.filter(
    (c) => (!type || courseTypes(c).includes(type)) && (!lieu || slugify(c.commune) === lieu),
  );
}

/** Données légères envoyées aux composants navigateur (carrousel, carte). */
export type CourseSummary = {
  slug: string;
  name: string;
  place: string;
  dateLabel: string;
  coords: [number, number];
  image: string;
  past: boolean;
};

export function toSummary(course: Course, today: string): CourseSummary {
  return {
    slug: course.slug,
    name: course.name,
    place: placeLabel(course),
    dateLabel: formatDate(course),
    coords: course.coords,
    image: course.image,
    past: isPast(course, today),
  };
}
