import { ChevronRight } from "lucide-react";

/**
 * Flèche rouge des cartes (courses et valeurs), collée dans l'angle inférieur droit.
 * Grandit au survol de la carte (parent `group`) ou au focus clavier. Décorative : le lien couvre la carte.
 */
export default function CardArrow({ className = "" }: { className?: string }) {
  return (
    <span
      aria-hidden
      className={`flex h-9 w-12 origin-bottom-right items-center justify-center bg-rouge text-white transition-[scale] duration-[250ms] ease-out [clip-path:polygon(25%_0,100%_0,100%_100%,0_100%)] group-hover:scale-[1.4] group-has-[:focus-visible]:scale-[1.4] ${className}`}
    >
      <ChevronRight className="ml-2 h-5 w-5" />
    </span>
  );
}
