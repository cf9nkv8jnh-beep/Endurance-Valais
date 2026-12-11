/**
 * Préfixe d'adresse du site. Sur GitHub Pages sans nom de domaine, le site vit dans
 * un sous-dossier (ex. /Endurance-Valais) ; avec un nom de domaine, c'est vide.
 * Rempli automatiquement par la mise en ligne GitHub (.github/workflows/deploy.yml).
 */
export const BASE_PATH = process.env.NEXT_PUBLIC_BASE_PATH ?? "";

/** Ajoute le préfixe devant un chemin de fichier de public/ (ex. "/images/x.jpg"). */
export const withBase = (path: string) =>
  path.startsWith("/") && !path.startsWith("//") ? `${BASE_PATH}${path}` : path;
