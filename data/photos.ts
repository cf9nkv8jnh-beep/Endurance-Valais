// Galerie de la page /photos. Images PROVISOIRES (Unsplash, libres de droits) dans public/images/photos/.
// Pour ajouter une photo : dépose le fichier dans ce dossier et ajoute une ligne ici.

import type { Localized } from "@/data/courses";

export const PHOTOS: { src: string; alt: Localized }[] = [
  { src: "/images/photos/coureur-sentier-montagne.jpg", alt: { fr: "Coureur sur un sentier de montagne", de: "Läufer auf einem Bergweg", en: "Runner on a mountain trail" } },
  { src: "/images/photos/silhouettes-coureurs.jpg", alt: { fr: "Silhouettes de coureurs", de: "Silhouetten von Läufern", en: "Silhouettes of runners" } },
  { src: "/images/photos/groupe-montagne.jpg", alt: { fr: "Groupe au pied de sommets rocheux", de: "Gruppe vor Felsgipfeln", en: "Group below rocky peaks" } },
  { src: "/images/photos/coureuse-coucher-soleil.jpg", alt: { fr: "Coureuse au coucher du soleil", de: "Läuferin bei Sonnenuntergang", en: "Runner at sunset" } },
  { src: "/images/photos/sentier-vallee.jpg", alt: { fr: "Sentier dans une vallée de montagne", de: "Weg in einem Bergtal", en: "Path in a mountain valley" } },
  { src: "/images/photos/coureur-chemin.jpg", alt: { fr: "Coureur sur un chemin", de: "Läufer auf einem Weg", en: "Runner on a track" } },
  { src: "/images/photos/foulee-route.jpg", alt: { fr: "Foulée sur la route", de: "Laufschritt auf der Strasse", en: "Stride on the road" } },
  { src: "/images/photos/groupe-panorama.jpg", alt: { fr: "Groupe devant un panorama au coucher du soleil", de: "Gruppe vor einem Panorama bei Sonnenuntergang", en: "Group facing a sunset view" } },
  { src: "/images/photos/montee-escaliers.jpg", alt: { fr: "Montée d'escaliers en chaussures de course", de: "Treppenlauf in Laufschuhen", en: "Climbing stairs in running shoes" } },
];
