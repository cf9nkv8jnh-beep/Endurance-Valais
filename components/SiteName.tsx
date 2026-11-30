import { SITE } from "@/data/site";

/**
 * Nom du site dans la police des titres : « Endurance » en blanc, « Valais » en rouge.
 * Dans un lien `group/logo`, tout le nom devient rouge au survol et au focus clavier.
 */
export default function SiteName({ className = "" }: { className?: string }) {
  const words = SITE.name.split(" ");
  return (
    <span className={`whitespace-nowrap font-titres font-normal uppercase ${className}`}>
      <span className="text-white transition-colors duration-[250ms] group-hover/logo:text-rouge group-focus-visible/logo:text-rouge">
        {words.slice(0, -1).join(" ")}
      </span>{" "}
      <span className="text-rouge">{words.at(-1)}</span>
    </span>
  );
}
