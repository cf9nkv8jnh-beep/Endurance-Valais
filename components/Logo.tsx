// Logo du site : montagne rouge enneigée (dessin original ; le rouge vient du texte, ex. className="text-rouge").
// La neige est blanche, ou prend la couleur --neige si elle est définie (logo blanc sur la vidéo).
// Pour mettre un autre logo : remplace le <svg>, ou utilise <Image src="/logo.svg" … />.

export default function Logo({ className = "h-8" }: { className?: string }) {
  return (
    <svg viewBox="0 0 64 40" width={72} height={45} fill="currentColor" aria-hidden className={`w-auto ${className}`}>
      {/* Silhouette des trois sommets et ligne de base */}
      <path d="M1 36 16 16 23 25.5 35 3 47 22 51.5 15.5 63 36ZM1 38h62v1.600H1Z" />
      {/* Neige sur les versants gauches */}
      <path style={{ fill: "var(--neige, #fff)" }} d="M16 18.5 8.5 29 13 27.5 12.5 32 17 26.500ZM35 6.5 25 25.5 30 23.5 27 32 34.5 25 34 30.5 38.5 21 36.5 19Z" />
    </svg>
  );
}
