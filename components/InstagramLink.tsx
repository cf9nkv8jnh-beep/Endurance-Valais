import InstagramIcon from "@/components/InstagramIcon";
import { SITE } from "@/data/site";

/**
 * Lien Instagram (icône). Retiré de la barre de navigation pour l'instant,
 * remplacé par l'icône « compte ». Pour le remettre, ajoute
 * `<InstagramLink label={nav.instagram} />` à côté de l'icône compte dans components/Header.tsx.
 */
export default function InstagramLink({ label }: { label: string }) {
  return (
    <a
      href={SITE.instagram}
      target="_blank"
      rel="noreferrer"
      aria-label={label}
      className="p-2 text-white transition-opacity hover:opacity-60"
    >
      <InstagramIcon />
    </a>
  );
}
