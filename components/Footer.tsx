import Link from "next/link";
import Logo from "@/components/Logo";
import SiteName from "@/components/SiteName";
import { localePath } from "@/i18n/config";
import { getDictionary, getLocale } from "@/i18n/dictionaries";
import { courses } from "@/data/courses";
import { HERO_SLIDES } from "@/data/hero";
import { PATHS, SITE } from "@/data/site";

/** Crédits des photos et vidéos qui demandent une attribution. */
const CREDITS = [...courses, ...HERO_SLIDES].flatMap((x) => (x.credit ? [x.credit] : []));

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
            className="flex items-center gap-3"
          >
            <Logo className="h-8 text-rouge" />
            <SiteName className="text-xl" />
          </Link>
          <p className="mt-4 max-w-xs text-sm">{dict.footer.tagline}</p>
        </div>

        <nav aria-label={dict.footer.linksLabel}>
          <h2 className="mb-4 text-sm font-bold uppercase tracking-wider text-white">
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
          <h2 className="mb-4 text-sm font-bold uppercase tracking-wider text-white">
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

      {CREDITS.length > 0 && (
        <p className="mx-auto max-w-7xl px-6 pb-6 text-[11px] leading-relaxed text-gray-500 md:px-10">
          {dict.footer.credits}{" "}
          {CREDITS.map((c, i) => (
            <span key={c.title}>
              {i > 0 && " · "}
              <a href={c.source} target="_blank" rel="noreferrer" className="underline hover:text-white">
                {c.title}
              </a>
              , {c.author},{" "}
              <a href={c.licenseUrl} target="_blank" rel="noreferrer" className="underline hover:text-white">
                {c.license}
              </a>{" "}
              ({dict.footer.adapted})
            </span>
          ))}
        </p>
      )}
      <p className="border-t border-white/10 py-6 text-center text-xs">© {SITE.name}</p>
    </footer>
  );
}
