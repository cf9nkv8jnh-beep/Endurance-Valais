import Link from "next/link";
import Logo from "@/components/Logo";
import { NAV_LINKS, SITE } from "@/data/site";

export default function Footer() {
  return (
    <footer className="border-t border-white/10 bg-black text-gray-400">
      <div className="mx-auto grid max-w-7xl gap-10 px-6 py-16 md:grid-cols-3 md:px-10">
        <div>
          <Link href="/" className="flex items-center gap-3 font-bold uppercase tracking-widest text-white">
            <Logo className="h-6 w-6" />
            {SITE.name}
          </Link>
          <p className="mt-4 max-w-xs text-sm">
            Récompenser la fidélité. Renforcer les courses locales.
          </p>
        </div>

        <nav aria-label="Liens du pied de page">
          <h2 className="mb-4 text-sm font-semibold uppercase tracking-wider text-white">
            Navigation
          </h2>
          <ul className="space-y-2 text-sm">
            <li>
              <Link href="/courses" className="hover:text-white">Courses</Link>
            </li>
            {NAV_LINKS.map((l) => (
              <li key={l.href}>
                <Link href={l.href} className="hover:text-white">{l.label}</Link>
              </li>
            ))}
          </ul>
        </nav>

        <div>
          <h2 className="mb-4 text-sm font-semibold uppercase tracking-wider text-white">
            Nous suivre
          </h2>
          <ul className="space-y-2 text-sm">
            <li>
              <a href={SITE.instagram} target="_blank" rel="noreferrer" className="hover:text-white">
                Instagram
              </a>
            </li>
            <li>
              <Link href={SITE.joinHref} className="hover:text-white">Rejoindre le mouvement</Link>
            </li>
          </ul>
        </div>
      </div>

      <p className="border-t border-white/10 py-6 text-center text-xs">
        © {SITE.name}
      </p>
    </footer>
  );
}
