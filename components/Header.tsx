"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState, useSyncExternalStore, type FocusEvent } from "react";
import { ChevronDown, Menu, UserRound, X } from "lucide-react";
import Logo from "@/components/Logo";
import SiteName from "@/components/SiteName";
import InstagramLink from "@/components/InstagramLink";
import LanguageSwitcher from "@/components/LanguageSwitcher";
import { localePath, t, type Locale } from "@/i18n/config";
import type { Dictionary } from "@/i18n/dictionaries";
import { PATHS, SITE } from "@/data/site";

type MenuId = "courses" | "information" | "about";

/** Ligne d'un menu déroulant : un lien, ou un petit intitulé de groupe (sans `href`). */
type MenuEntry = { label: string; href?: string };

/**
 * Un onglet de la barre : soit un lien direct, soit un menu déroulant.
 * `href` sur un menu : l'onglet est aussi un lien (ex. « À propos » → page À propos).
 */
type NavItem =
  | { kind: "link"; label: string; href: string }
  | { kind: "menu"; id: MenuId; label: string; href?: string; entries: MenuEntry[] };

type Props = {
  lang: Locale;
  nav: Dictionary["nav"];
  /** Distances du menu « Courses » (générées depuis data/courses.ts). */
  distances: { id: string; label: string }[];
};

// Onglets : gras, majuscules ; ligne rouge de 2 px qui s'étend du centre au survol, au focus
// et tant que le menu de l'onglet est ouvert (aria-expanded)
const tabClass =
  "relative flex items-center gap-1 whitespace-nowrap py-2 text-[13px] font-bold uppercase tracking-[0.06em] text-white after:absolute after:inset-x-0 after:bottom-0 after:h-0.5 after:origin-center after:scale-x-0 after:bg-rouge after:transition-transform after:duration-[250ms] hover:after:scale-x-100 focus-visible:outline-none focus-visible:after:scale-x-100 aria-expanded:after:scale-x-100 xl:text-sm 2xl:text-[15px] 2xl:tracking-[0.1em]";

// Liens des menus déroulants et du menu burger : gris clair au survol, soulignement conservé
const dropLinkClass =
  "text-sm text-white/90 transition-colors duration-200 hover:text-gris-survol hover:underline hover:underline-offset-4";

// Icônes de la barre (compte, burger) : rouge au survol
const iconLinkClass = "text-white transition-colors duration-[250ms] hover:text-rouge focus-visible:text-rouge";

/** Au-delà de ce défilement (px), la barre de l'accueil devient noire. */
const SCROLL_SOLID_PX = 80;
const subscribeToScroll = (onChange: () => void) => {
  window.addEventListener("scroll", onChange, { passive: true });
  return () => window.removeEventListener("scroll", onChange);
};
const isScrolled = () => window.scrollY > SCROLL_SOLID_PX;

export default function Header({ lang, nav, distances }: Props) {
  const [open, setOpen] = useState<MenuId | null>(null);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [mobileSection, setMobileSection] = useState<MenuId | null>(null);
  const [hovered, setHovered] = useState(false);
  const scrolled = useSyncExternalStore(subscribeToScroll, isScrolled, () => false);
  // Accueil (/fr, /de, /en) : la barre est transparente par-dessus la vidéo
  const isHome = /^\/[a-z]{2}\/?$/.test(usePathname());
  // Fond noir : autres pages, défilement, survol, menu ouvert
  const solid = !isHome || scrolled || hovered || open !== null || mobileOpen;

  const href = (path: string) => localePath(lang, path);

  // ---- Contenu de la barre, dans l'ordre d'affichage (ordinateur et mobile) ----
  const items: NavItem[] = [
    {
      kind: "menu",
      id: "courses",
      label: nav.courses,
      entries: [
        { label: nav.seeAllCourses, href: href(PATHS.courses) },
        { label: nav.byDistance },
        ...distances.map((d) => ({ label: d.label, href: `${href(PATHS.courses)}?type=${d.id}` })),
      ],
    },
    {
      kind: "menu",
      id: "information",
      label: nav.information,
      // Ajoute ici d'autres liens d'information (règlement, FAQ…)
      entries: [
        { label: nav.loyalty, href: href(PATHS.loyalty) },
        { label: nav.photos, href: href(PATHS.photos) },
        { label: nav.news, href: href(PATHS.news) },
      ],
    },
    {
      kind: "menu",
      id: "about",
      label: nav.about,
      href: href(PATHS.about),
      entries: [
        { label: nav.ourValues, href: href(PATHS.values) },
        { label: nav.whoWeAre, href: href(PATHS.story) },
      ],
    },
    { kind: "link", label: nav.volunteers, href: href(PATHS.volunteers) },
    { kind: "link", label: nav.contact, href: href(PATHS.contact) },
  ];

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setOpen(null);
        setMobileOpen(false);
      }
    };
    document.addEventListener("keydown", onKey);
    return () => document.removeEventListener("keydown", onKey);
  }, []);

  const closeAll = () => {
    setOpen(null);
    setMobileOpen(false);
  };

  // Ouvre au survol / au focus clavier, ferme quand on quitte la zone
  const hoverProps = (menu: MenuId) => ({
    onMouseEnter: () => setOpen(menu),
    onMouseLeave: () => setOpen(null),
    onFocus: () => setOpen(menu),
    onBlur: (e: FocusEvent<HTMLDivElement>) => {
      if (!e.currentTarget.contains(e.relatedTarget as Node)) setOpen(null);
    },
  });

  return (
    <header
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
      className={`${isHome ? "fixed inset-x-0" : "sticky"} top-0 z-[1000] text-white transition-colors duration-300 ${
        solid ? "bg-black" : "bg-transparent"
      }`}
    >
      <div className="mx-auto flex h-16 max-w-[1600px] items-center justify-between gap-3 px-4 sm:px-6 lg:h-20 2xl:px-10">
        {/* Logo + nom : lien vers l'accueil. Au survol : logo et nom rouges */}
        <Link
          href={href(PATHS.home)}
          onClick={closeAll}
          aria-label={t(nav.homeLink, { site: SITE.name })}
          className="group/logo flex shrink-0 origin-left items-center gap-2 transition-[scale] duration-[250ms] focus-visible:outline-none motion-safe:hover:scale-[1.03] motion-safe:focus-visible:scale-[1.03]"
        >
          <Logo
            className="h-[clamp(1.75rem,9.5vw,2.625rem)] shrink-0 text-white transition-colors duration-[250ms] [--neige:rgb(0_0_0/0.45)] group-hover/logo:text-rouge group-focus-visible/logo:text-rouge lg:h-[2.875rem]" />
          <SiteName
            className="text-[clamp(0.95rem,5.2vw,1.625rem)] leading-none tracking-[0.06em] xl:text-[1.8rem]"
          />
        </Link>

        {/* Onglets (ordinateur) */}
        <nav aria-label={nav.mainNav} className="hidden h-full items-center gap-2.5 lg:flex xl:gap-5 2xl:gap-9">
          {items.map((item) =>
            item.kind === "link" ? (
              <Link key={item.href} href={item.href} className={tabClass}>
                {item.label}
              </Link>
            ) : (
              <div
                key={item.id}
                className="relative flex h-full items-center"
                {...hoverProps(item.id)}
              >
                <MenuTrigger item={item} open={open === item.id} onToggle={() => setOpen((o) => (o === item.id ? null : item.id))} onNavigate={closeAll} />

                {open === item.id && (
                  // Petit menu déroulant
                  <ul
                    id={`menu-${item.id}`}
                    className="absolute left-1/2 top-full w-56 -translate-x-1/2 divide-y divide-white/10 bg-gris-menu px-6 py-2 shadow-lg"
                  >
                    {item.entries.map((e) => (
                      <li key={e.href ?? e.label}>
                        {e.href ? (
                          <Link href={e.href} onClick={closeAll} className={`block py-3 ${dropLinkClass}`}>
                            {e.label}
                          </Link>
                        ) : (
                          <span className="block pb-2 pt-4 text-sm text-white/60">{e.label}</span>
                        )}
                      </li>
                    ))}
                  </ul>
                )}
              </div>
            ),
          )}
        </nav>

        {/* Droite : langue, compte, Instagram (sur petit écran : langue + burger, le reste est dans le menu) */}
        <div className="flex shrink-0 items-center sm:gap-1">
          <LanguageSwitcher lang={lang} label={nav.language} />
          <Link
            href={href(PATHS.account)}
            onClick={closeAll}
            aria-label={nav.account}
            title={nav.account}
            className={`p-2 max-sm:hidden ${iconLinkClass}`}
          >
            <UserRound aria-hidden strokeWidth={1.75} width={26} height={26} />
          </Link>
          <InstagramLink label={nav.instagram} className="max-sm:hidden" />
          <button
            type="button"
            className={`p-2 lg:hidden ${iconLinkClass}`}
            aria-label={mobileOpen ? nav.closeMenu : nav.openMenu}
            aria-expanded={mobileOpen}
            aria-controls="mobile-menu"
            onClick={() => setMobileOpen((o) => !o)}
          >
            {mobileOpen ? <X aria-hidden strokeWidth={1.5} /> : <Menu aria-hidden strokeWidth={1.5} />}
          </button>
        </div>
      </div>

      {/* Menu mobile (burger) : même ordre, menus en accordéon */}
      {mobileOpen && (
        <nav
          id="mobile-menu"
          aria-label={nav.mobileNav}
          className="relative max-h-[calc(100svh-4rem)] overflow-y-auto border-t border-white/10 bg-gris-menu px-6 pb-8 pt-2 lg:hidden"
        >
          <ul className="divide-y divide-white/10 text-[15px] font-bold uppercase tracking-[0.2em]">
            {items.map((item) =>
              item.kind === "link" ? (
                <li key={item.href}>
                  <Link href={item.href} onClick={closeAll} className="block py-4 transition-colors duration-200 hover:text-gris-survol">
                    {item.label}
                  </Link>
                </li>
              ) : (
                <li key={item.id}>
                  <button
                    type="button"
                    aria-expanded={mobileSection === item.id}
                    onClick={() => setMobileSection((s) => (s === item.id ? null : item.id))}
                    className="flex w-full items-center justify-between py-4 uppercase transition-colors duration-200 hover:text-gris-survol"
                  >
                    {item.label}
                    <ChevronDown
                      aria-hidden
                      strokeWidth={1.5}
                      className={`h-4 w-4 transition-transform ${mobileSection === item.id ? "rotate-180" : ""}`}
                    />
                  </button>
                  {mobileSection === item.id && (
                    <ul className="pb-6 pl-4 font-normal normal-case tracking-normal">
                      {item.entries.map((e) => (
                        <li key={e.href ?? e.label}>
                          {e.href ? (
                            <Link href={e.href} onClick={closeAll} className="block py-2 text-base text-white/90 transition-colors duration-200 hover:text-gris-survol">
                              {e.label}
                            </Link>
                          ) : (
                            <span className="block pb-1 pt-4 text-base text-white/60">{e.label}</span>
                          )}
                        </li>
                      ))}
                    </ul>
                  )}
                </li>
              ),
            )}
          </ul>
          {/* Compte et Instagram */}
          <div className="mt-6 flex gap-4 border-t border-white/10 pt-5">
            <Link href={href(PATHS.account)} onClick={closeAll} aria-label={nav.account} className={`-ml-2 p-2 ${iconLinkClass}`}>
              <UserRound aria-hidden strokeWidth={1.75} width={28} height={28} />
            </Link>
            <InstagramLink label={nav.instagram} />
          </div>
        </nav>
      )}
    </header>
  );
}

/** Onglet qui ouvre un menu : un lien si l'onglet a sa propre page, sinon un bouton. */
function MenuTrigger({
  item,
  open,
  onToggle,
  onNavigate,
}: {
  item: Extract<NavItem, { kind: "menu" }>;
  open: boolean;
  onToggle: () => void;
  onNavigate: () => void;
}) {
  const chevron = (
    <ChevronDown aria-hidden strokeWidth={1.5} className={`h-3.5 w-3.5 transition-transform ${open ? "rotate-180" : ""}`} />
  );
  return item.href ? (
    <Link href={item.href} onClick={onNavigate} aria-expanded={open} aria-controls={`menu-${item.id}`} className={tabClass}>
      {item.label}
      {chevron}
    </Link>
  ) : (
    <button type="button" onClick={onToggle} aria-expanded={open} aria-controls={`menu-${item.id}`} className={tabClass}>
      {item.label}
      {chevron}
    </button>
  );
}
