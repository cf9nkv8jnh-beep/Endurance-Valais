/** Auteur et licence d'une photo ou vidéo, affichés dans le pied de page (« Crédits photos »). */
export type Credit = {
  title: string;
  author: string;
  license: string;
  licenseUrl?: string;
  /** Page d'origine du fichier. */
  source?: string;
};
