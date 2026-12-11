import Link from "next/link";
import { UserRound } from "lucide-react";
import InstagramLink from "@/components/InstagramLink";
import LanguageSwitcher from "@/components/LanguageSwitcher";
import Logo from "@/components/Logo";
import SiteName from "@/components/SiteName";
import { courses, distanceIds } from "@/data/courses";
import { HERO_SLIDES } from "@/data/hero";
import { PATHS, SITE } from "@/data/site";
import { localePath, t } from "@/i18n/config";
import { getDictionary, getLocale } from "@/i18n/dictionaries";
import { getToday } from "@/lib/today";

/** Crédits des photos et vidéos qui demandent une attribution. */
const CREDITS = [...courses, ...HERO_SLIDES].flatMap((x) => (x.credit ? [x.credit] : []));

// Même style que les onglets de la barre ; au survol et au focus : blanc + souligné.
// Le padding élargit la zone sensible autour du texte.
const textClass =
  "inline-block py-1.5 text-[13px] font-bold uppercase tracking-[0.06em] underline-offset-[6px] transition-colors duration-200 hover:text-white hover:underline focus-visible:text-white focus-visible:underline focus-visible:outline-none";
const linkClass = `${textClass} text-gris-survol`;
const titleClass = `${textClass} text-white`;

type FooterLink = { label: string; href: string };

/** Pied de page : tous les liens du site en colonnes, puis logo, langue, compte, Instagram, crédits et droits. */
export default async function Footer() {
  const [lang, dict, today] = await Promise.all([getLocale(), getDictionary(), getToday()]);
  const { nav, footer } = dict;
  const href = (path: string) => localePath(lang, path);

  const columns: { title: string; href?: string; links: FooterLink[] }[] = [
    {
      title: nav.courses,
      href: href(PATHS.courses),
      links: [
        { label: nav.seeAllCourses, href: href(PATHS.courses) },
        ...distanceIds.map((id) => ({
          label: dict.distances[id as keyof typeof dict.distances] ?? id,
          href: `${href(PATHS.courses)}?type=${id}`,
        })),
      ],
    },
    {
      title: nav.information,
      links: [
        { label: nav.loyalty, href: href(PATHS.loyalty) },
        { label: nav.photos, href: href(PATHS.photos) },
        { label: nav.news, href: href(PATHS.news) },
      ],
    },
    {
      title: nav.about,
      href: href(PATHS.about),
      links: [
        { label: nav.ourValues, href: href(PATHS.values) },
        { label: nav.whoWeAre, href: href(PATHS.story) },
      ],
    },
  ];
  // Dernière colonne : pages sans sous-liens
  const pages: FooterLink[] = [
    { label: nav.volunteers, href: href(PATHS.volunteers) },
    { label: nav.contact, href: href(PATHS.contact) },
    { label: nav.partners, href: href(PATHS.partners) },
  ];

  return (
    <footer className="bg-black text-gris-survol">
      {/* Mention obligatoire tant que le site est une démonstration (voir dictionaries, clé "demo") */}
      <p className="border-b border-white/10 px-4 py-4 text-center text-xs leading-relaxed sm:px-6">
        {t(dict.demo.notice, { site: SITE.name })}
      </p>
      <nav
        aria-label={footer.linksLabel}
        className="mx-auto grid max-w-[1600px] gap-x-10 gap-y-10 px-4 pb-12 pt-16 sm:grid-cols-2 sm:px-6 lg:grid-cols-4 2xl:px-10"
      >
        {columns.map((col) => (
          <div key={col.title}>
            <h2 className="mb-2">
              {col.href ? (
                <Link href={col.href} className={titleClass}>
                  {col.title}
                </Link>
              ) : (
                <span className={titleClass}>{col.title}</span>
              )}
            </h2>
            <ul>
              {col.links.map((l) => (
                <li key={l.href}>
                  <Link href={l.href} className={linkClass}>
                    {l.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        ))}
        <ul>
          {pages.map((l) => (
            <li key={l.href} className="mb-2">
              <Link href={l.href} className={titleClass}>
                {l.label}
              </Link>
            </li>
          ))}
        </ul>
      </nav>

      {/* Logo à gauche ; langue, compte et Instagram à droite (comme dans la barre) */}
      <div className="mx-auto flex max-w-[1600px] flex-wrap items-center justify-between gap-x-6 gap-y-4 border-t border-white/10 px-4 py-6 sm:px-6 2xl:px-10">
        <Link
          href={href(PATHS.home)}
          aria-label={t(nav.homeLink, { site: SITE.name })}
          className="group/logo flex origin-left items-center gap-2 transition-[scale] duration-[250ms] focus-visible:outline-none motion-safe:hover:scale-[1.03] motion-safe:focus-visible:scale-[1.03]"
        >
          <Logo className="h-10 shrink-0 text-white transition-colors duration-[250ms] [--neige:rgb(0_0_0/0.45)] group-hover/logo:text-rouge group-focus-visible/logo:text-rouge" />
          <SiteName className="text-2xl leading-none tracking-[0.06em]" />
        </Link>
        <div className="flex items-center gap-1">
          <LanguageSwitcher lang={lang} label={nav.language} placement="up" />
          <Link
            href={href(PATHS.account)}
            aria-label={nav.account}
            title={nav.account}
            className="p-2 text-white transition-colors duration-[250ms] hover:text-rouge focus-visible:text-rouge"
          >
            <UserRound aria-hidden strokeWidth={1.75} width={26} height={26} />
          </Link>
          <InstagramLink label={nav.instagram} />
        </div>
      </div>

      <div className="mx-auto max-w-[1600px] px-4 pb-8 text-[11px] leading-relaxed text-gris-survol sm:px-6 2xl:px-10">
        {CREDITS.length > 0 && (
          <p>
            {footer.credits}{" "}
            {CREDITS.map((c, i) => (
              <span key={c.title}>
                {i > 0 && " · "}
                <a href={c.source} target="_blank" rel="noreferrer" className="underline transition-colors duration-200 hover:text-white">
                  {c.title}
                </a>
                , {c.author},{" "}
                <a href={c.licenseUrl} target="_blank" rel="noreferrer" className="underline transition-colors duration-200 hover:text-white">
                  {c.license}
                </a>{" "}
                ({footer.adapted})
              </span>
            ))}
          </p>
        )}
        {/* Année en cours, recalculée chaque jour (lib/today.ts) */}
        <p className="mt-2">
          © {today.slice(0, 4)} {SITE.name}
        </p>
      </div>
    </footer>
  );
}
