// Galerie de la page /photos. Images PROVISOIRES (Unsplash, libres de droits) dans public/images/photos/.
// Les photos sont listées dans content/photos.json (modifiable depuis la page admin Pages CMS).

import type { Localized } from "@/data/courses";
import photosData from "@/content/photos.json";
import { cleanContent } from "@/lib/clean-content";

export const PHOTOS: { src: string; alt: Localized }[] = cleanContent(photosData);
