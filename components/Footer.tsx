import Link from "next/link";
import Logo from "@/components/Logo";
import { localePath } from "@/i18n/config";
import { getDictionary, getLocale } from "@/i18n/dictionaries";
import { PATHS, SITE } from "@/data/site";

export default async function Footer() {
  const [lang, dict] = await Promise.all([getLocale(), getDictionary()]);
  const href = (path: string) => localePath(lang, path);

  const links = [
    { label: dict.nav.courses, href: href(PATHS.courses) },
    { label: dict.nav.volunteers, href: href(PATHS.volunteers) },
    { label: dict.nav.about, href: href(PATHS.about) },
    { label: dict.nav.loyalty, href: href(PATHS.loyalty) },
    { label: dict.nav.partners, href: href(PATHS.partners) },
    { label: dict.nav.contact, href: href(PATHS.contact) },
  ];

  return (
    <footer className="border-t border-white/10 bg-black text-gray-400">
      <div className="mx-auto grid max-w-7xl gap-10 px-6 py-16 md:grid-cols-3 md:px-10">
        <div>
          <Link
            href={href(PATHS.home)}
            className="flex items-center gap-3 font-bold uppercase tracking-widest text-white"
          >
            <Logo className="h-6 w-6" />
            {SITE.name}
          </Link>
          <p className="mt-4 max-w-xs text-sm">{dict.footer.tagline}</p>
        </div>

        <nav aria-label={dict.footer.linksLabel}>
          <h2 className="mb-4 text-sm font-semibold uppercase tracking-wider text-white">
            {dict.footer.navigation}
          </h2>
          <ul className="grid grid-cols-2 gap-2 text-sm">
            {links.map((l) => (
              <li key={l.href}>
                <Link href={l.href} className="hover:text-white">
                  {l.label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>

        <div>
          <h2 className="mb-4 text-sm font-semibold uppercase tracking-wider text-white">
            {dict.footer.follow}
          </h2>
          <ul className="space-y-2 text-sm">
            <li>
              <a href={SITE.instagram} target="_blank" rel="noreferrer" className="hover:text-white">
                Instagram
              </a>
            </li>
            <li>
              <a href={`mailto:${SITE.email}`} className="hover:text-white">
                {SITE.email}
              </a>
            </li>
            <li>
              <Link href={href(PATHS.join)} className="hover:text-white">
                {dict.footer.join}
              </Link>
            </li>
          </ul>
        </div>
      </div>

      <p className="border-t border-white/10 py-6 text-center text-xs">© {SITE.name}</p>
    </footer>
  );
}
