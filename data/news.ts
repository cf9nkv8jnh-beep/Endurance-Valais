// Articles de la page /news, du plus récent au plus ancien (tri automatique par date).
// Articles et images PROVISOIRES : remplace-les ou ajoute une entrée. Images dans public/images/news/.
// Les articles sont dans content/news.json (modifiable depuis la page admin Pages CMS).

import type { Localized } from "@/data/courses";
import newsData from "@/content/news.json";
import { cleanContent } from "@/lib/clean-content";

export type Article = { slug: string; date: string; image: string; title: Localized; text: Localized };

export const ARTICLES: Article[] = cleanContent(newsData as Article[]);
