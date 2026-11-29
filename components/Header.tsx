"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState, useSyncExternalStore, type FocusEvent } from "react";
import { ChevronDown, Menu, UserRound, X } from "lucide-react";
import Logo from "@/components/Logo";
import LanguageSwitcher from "@/components/LanguageSwitcher";
import { localePath, t, type Locale } from "@/i18n/config";
import type { Dictionary } from "@/i18n/dictionaries";
import { PATHS, SITE } from "@/data/site";

type NavLink = { label: string; href: string };
type MenuId = "courses" | "information" | "about";

/**
 * Un onglet de la barre : soit un lien direct, soit un menu déroulant.
 * - `links` : petit menu déroulant (liste de liens) ;
 * - `columns` : grand menu sur toute la largeur (méga-menu « Courses ») ;
 * - `href` + menu : l'onglet est aussi un lien (ex. « À propos » → page À propos).
 */
type NavItem =
  | { kind: "link"; label: string; href: string }
  | { kind: "menu"; id: MenuId; label: string; href?: string; links?: NavLink[]; columns?: { title: string; links: NavLink[] }[] };

type Props = {
  lang: Locale;
  nav: Dictionary["nav"];
  categories: { id: string; label: string }[];
  locations: { slug: string; name: string }[];
};

// Texte fin en majuscules + léger soulignement au survol
const tabClass =
  "relative flex items-center gap-1 py-2 text-xs font-light uppercase tracking-[0.2em] text-white transition-colors duration-200 hover:text-gris-survol after:absolute after:inset-x-0 after:bottom-0 after:h-px after:origin-left after:scale-x-0 after:bg-white after:transition-transform hover:after:scale-x-100 focus-visible:outline-none focus-visible:after:scale-x-100";

// Liens des menus déroulants et du menu burger : gris clair au survol, soulignement conservé
const dropLinkClass =
  "text-sm font-light text-white/90 transition-colors duration-200 hover:text-gris-survol hover:underline hover:underline-offset-4";

// Icônes et liens simples de la barre (logo, compte, burger)
const iconLinkClass = "text-white transition-colors duration-200 hover:text-gris-survol";

/** Au-delà de ce défilement (px), la barre de l'accueil devient noire. */
const SCROLL_SOLID_PX = 80;
const subscribeToScroll = (onChange: () => void) => {
  window.addEventListener("scroll", onChange, { passive: true });
  return () => window.removeEventListener("scroll", onChange);
};
const isScrolled = () => window.scrollY > SCROLL_SOLID_PX;

export default function Header({ lang, nav, categories, locations }: Props) {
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
    { kind: "link", label: nav.home, href: href(PATHS.home) },
    {
      kind: "menu",
      id: "courses",
      label: nav.courses,
      columns: [
        { title: nav.allCourses, links: [{ label: nav.seeAllCourses, href: href(PATHS.courses) }] },
        {
          title: nav.byType,
          links: categories.map((c) => ({ label: c.label, href: `${href(PATHS.courses)}?type=${c.id}` })),
        },
        {
          title: nav.byLocation,
          links: locations.map((l) => ({ label: l.name, href: `${href(PATHS.courses)}?lieu=${l.slug}` })),
        },
      ],
    },
    {
      kind: "menu",
      id: "information",
      label: nav.information,
      // Ajoute ici d'autres liens d'information (règlement, FAQ…)
      links: [{ label: nav.loyalty, href: href(PATHS.loyalty) }],
    },
    {
      kind: "menu",
      id: "about",
      label: nav.about,
      href: href(PATHS.about),
      links: [
        { label: nav.ourValues, href: href(PATHS.values) },
        { label: nav.partners, href: href(PATHS.partners) },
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
      <div className="mx-auto flex h-20 max-w-7xl items-center justify-between gap-6 px-6 md:px-10">
        {/* Logo */}
        <Link
          href={href(PATHS.home)}
          onClick={closeAll}
          aria-label={t(nav.homeLink, { site: SITE.name })}
          className={`flex shrink-0 items-center gap-3 ${iconLinkClass}`}
        >
          <Logo />
          <span className="text-xs font-light uppercase tracking-[0.2em] sm:text-sm sm:tracking-[0.25em]">{SITE.name}</span>
        </Link>

        {/* Onglets (ordinateur) */}
        <nav aria-label={nav.mainNav} className="hidden h-full items-center gap-8 lg:flex xl:gap-10">
          {items.map((item) =>
            item.kind === "link" ? (
              <Link key={item.href} href={item.href} className={tabClass}>
                {item.label}
              </Link>
            ) : (
              <div
                key={item.id}
                className={`flex h-full items-center ${item.columns ? "" : "relative"}`}
                {...hoverProps(item.id)}
              >
                <MenuTrigger item={item} open={open === item.id} onToggle={() => setOpen((o) => (o === item.id ? null : item.id))} onNavigate={closeAll} />

                {open === item.id && item.columns && (
                  // Méga-menu sur toute la largeur
                  <div id={`menu-${item.id}`} className="motif-sombre absolute inset-x-0 top-full border-t border-white/10 bg-gris-menu shadow-lg">
                    <div className="mx-auto grid max-w-7xl grid-cols-3 gap-12 px-10 py-12">
                      {item.columns.map((col, i) => (
                        <div key={col.title} className={i > 0 ? "border-l border-white/15 pl-12" : ""}>
                          <h2 className="mb-5 text-xs font-medium uppercase tracking-[0.2em] text-white/80">{col.title}</h2>
                          <ul className="space-y-3">
                            {col.links.map((l) => (
                              <li key={l.href}>
                                <Link href={l.href} onClick={closeAll} className={dropLinkClass}>
                                  {l.label}
                                </Link>
                              </li>
                            ))}
                          </ul>
                        </div>
                      ))}
                    </div>
                  </div>
                )}

                {open === item.id && item.links && (
                  // Petit menu déroulant
                  <ul
                    id={`menu-${item.id}`}
                    className="motif-sombre absolute left-1/2 top-full w-56 -translate-x-1/2 divide-y divide-white/15 bg-gris-menu px-6 py-2 shadow-lg"
                  >
                    {item.links.map((l) => (
                      <li key={l.href}>
                        <Link href={l.href} onClick={closeAll} className={`block py-3 ${dropLinkClass}`}>
                          {l.label}
                        </Link>
                      </li>
                    ))}
                  </ul>
                )}
              </div>
            ),
          )}
        </nav>

        {/* Droite : langue + compte (+ burger sur mobile) */}
        <div className="flex shrink-0 items-center gap-1 sm:gap-2">
          <LanguageSwitcher lang={lang} label={nav.language} />
          <Link
            href={href(PATHS.account)}
            onClick={closeAll}
            aria-label={nav.account}
            title={nav.account}
            className={`p-2 ${iconLinkClass}`}
          >
            <UserRound aria-hidden strokeWidth={1.5} className="h-5 w-5" />
          </Link>
          {/* Instagram, retiré pour l'instant : <InstagramLink label={nav.instagram} /> (components/InstagramLink.tsx) */}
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
          className="motif-sombre relative max-h-[calc(100svh-5rem)] overflow-y-auto border-t border-white/10 bg-gris-menu px-6 pb-8 pt-2 lg:hidden"
        >
          <ul className="divide-y divide-white/15 text-sm font-light uppercase tracking-[0.2em]">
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
                    <div className="space-y-6 pb-6 pl-4 normal-case tracking-normal">
                      {(item.columns ?? [{ title: "", links: item.links ?? [] }]).map((col) => (
                        <div key={col.title || item.id}>
                          {col.title && <p className="mb-2 text-xs uppercase tracking-[0.2em] text-white/80">{col.title}</p>}
                          <ul>
                            {col.links.map((l) => (
                              <li key={l.href}>
                                <Link href={l.href} onClick={closeAll} className="block py-2 text-base font-light text-white/90 transition-colors duration-200 hover:text-gris-survol">
                                  {l.label}
                                </Link>
                              </li>
                            ))}
                          </ul>
                        </div>
                      ))}
                    </div>
                  )}
                </li>
              ),
            )}
          </ul>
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
