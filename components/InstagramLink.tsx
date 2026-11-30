import InstagramIcon from "@/components/InstagramIcon";
import { SITE } from "@/data/site";

/** Lien Instagram (icône), dans un nouvel onglet. Adresse du compte : data/site.ts. */
export default function InstagramLink({ label, className = "" }: { label: string; className?: string }) {
  return (
    <a
      href={SITE.instagram}
      target="_blank"
      rel="noreferrer"
      aria-label={label}
      title="Instagram"
      className={`p-2 text-white transition-colors duration-[250ms] hover:text-rouge focus-visible:text-rouge ${className}`}
    >
      <InstagramIcon />
    </a>
  );
}
