// Site statique : les images sont servies telles quelles (pas d'optimisation serveur).
// Ce chargeur ajoute seulement le préfixe d'adresse du site (voir lib/base-path.ts).
import { withBase } from "./base-path";

export default function imageLoader({ src }: { src: string; width: number; quality?: number }) {
  return withBase(src);
}
