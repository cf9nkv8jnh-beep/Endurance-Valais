// Logo provisoire. Pour mettre le vrai logo plus tard :
// place le fichier dans /public (ex. public/logo.svg) et remplace le <svg> par
// <Image src="/logo.svg" alt="" width={32} height={32} />  (import Image from "next/image").

export default function Logo({ className = "h-8 w-8" }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 32 32"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.5"
      strokeLinejoin="round"
      aria-hidden
      className={className}
    >
      <path d="M2 27 12 9l5 8 4-6 9 16Z" />
      <path d="m9.5 13.5 2.5 2 2.5-2.5" />
    </svg>
  );
}
