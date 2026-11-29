// Les 4 valeurs présentées sur la page d'accueil (section orange « Pourquoi Endurance Valais »).
// Une photo par valeur, dans public/images/valeurs/. Pour mettre ta vraie photo : ajoute-la
// dans ce dossier avec un NOUVEAU nom, puis change le chemin ici (un fichier remplacé sous
// le même nom peut rester affiché en cache). Les titres et textes alternatifs sont dans
// /dictionaries (clé "why.items").

export type ValueId = "localRaces" | "fun" | "community" | "bibs";

export const VALUES: { id: ValueId; photo: string }[] = [
  { id: "localRaces", photo: "/images/valeurs/coureur-route-campagne.jpg" },
  { id: "fun", photo: "/images/valeurs/coureurs-coucher-soleil.jpg" },
  { id: "community", photo: "/images/valeurs/groupe-amis.jpg" },
  { id: "bibs", photo: "/images/valeurs/peloton-dossards.jpg" },
];
