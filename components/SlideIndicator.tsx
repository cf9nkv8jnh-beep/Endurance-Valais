/**
 * Indicateur commun aux carrousels : un trait fin par page (ou diapositive), cliquable, le trait actif en rouge.
 * Les traits font 32 px et rétrécissent s'il y en a trop pour la largeur de l'écran.
 */
export default function SlideIndicator({
  labels,
  active,
  onSelect,
}: {
  /** Texte de chaque trait pour les lecteurs d'écran (un par page). */
  labels: string[];
  active: number;
  onSelect: (index: number) => void;
}) {
  return (
    <div className="flex min-w-0 max-w-full justify-center gap-1 sm:gap-1.5">
      {labels.map((label, i) => (
        <button
          key={i}
          type="button"
          aria-label={label}
          aria-current={i === active}
          onClick={() => onSelect(i)}
          // Zone de clic plus haute que le trait (24 px)
          className="group/trait flex h-6 w-8 min-w-0 items-center"
        >
          <span
            className={`block h-[3px] w-full transition-colors duration-300 ${
              i === active ? "bg-rouge" : "bg-gray-300 group-hover/trait:bg-gray-400"
            }`}
          />
        </button>
      ))}
    </div>
  );
}
