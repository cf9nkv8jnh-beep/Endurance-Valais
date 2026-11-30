import { SITE } from "@/data/site";

/** Nom du site dans la police des titres : dernier mot (« Valais ») en rouge, le reste en blanc. */
export default function SiteName({ className = "" }: { className?: string }) {
  const words = SITE.name.split(" ");
  return (
    <span className={`whitespace-nowrap font-titres font-normal uppercase tracking-[0.02em] ${className}`}>
      <span className="text-white">{words.slice(0, -1).join(" ")}</span> <span className="text-rouge">{words.at(-1)}</span>
    </span>
  );
}
