"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { ChevronDown, Menu, X } from "lucide-react";
import Logo from "@/components/Logo";
import InstagramIcon from "@/components/InstagramIcon";
import { categories, locations } from "@/data/courses";
import { NAV_LINKS, SITE } from "@/data/site";

/** Les 3 colonnes du méga-menu « Courses », générées depuis les données. */
const MEGA_COLUMNS = [
  {
    title: "Toutes les courses",
    links: [{ label: "Voir toutes les courses", href: "/courses" }],
  },
  {
    title: "Courses par type",
    links: categories.map((c) => ({ label: c.label, href: `/courses?type=${c.id}` })),
  },
  {
    title: "Courses par localisation",
    links: locations.map((l) => ({ label: l.name, href: `/courses?lieu=${l.slug}` })),
  },
];

// Texte fin en majuscules + léger soulignement au survol
const tabClass =
  "relative py-2 text-xs font-light uppercase tracking-[0.2em] text-black after:absolute after:inset-x-0 after:bottom-0 after:h-px after:origin-left after:scale-x-0 after:bg-black after:transition-transform hover:after:scale-x-100 focus-visible:outline-none focus-visible:after:scale-x-100";

export default function Header() {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [mobileCoursesOpen, setMobileCoursesOpen] = useState(false);
  const [megaOpen, setMegaOpen] = useState(false);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setMegaOpen(false);
        setMobileOpen(false);
      }
    };
    document.addEventListener("keydown", onKey);
    return () => document.removeEventListener("keydown", onKey);
  }, []);

  const closeAll = () => {
    setMegaOpen(false);
    setMobileOpen(false);
  };

  const instagram = (
    <a
      href={SITE.instagram}
      target="_blank"
      rel="noreferrer"
      aria-label="Instagram (nouvel onglet)"
      className="p-2 text-black transition-opacity hover:opacity-60"
    >
      <InstagramIcon />
    </a>
  );

  return (
    <header className="sticky top-0 z-[1000] border-b border-gray-200 bg-white text-black">
      <div className="mx-auto flex h-20 max-w-7xl items-center justify-between px-6 md:px-10">
        {/* Gauche : logo */}
        <Link
          href="/"
          onClick={closeAll}
          aria-label={`${SITE.name}, accueil`}
          className="flex items-center gap-3"
        >
          <Logo />
          <span className="hidden text-sm font-light uppercase tracking-[0.25em] sm:inline">
            {SITE.name}
          </span>
        </Link>

        {/* Centre : onglets (ordinateur) */}
        <nav aria-label="Navigation principale" className="hidden h-full items-center gap-12 lg:flex">
          <div
            className="flex h-full items-center"
            onMouseEnter={() => setMegaOpen(true)}
            onMouseLeave={() => setMegaOpen(false)}
          >
            <button
              type="button"
              aria-expanded={megaOpen}
              aria-controls="mega-courses"
              onClick={() => setMegaOpen((o) => !o)}
              className={`${tabClass} flex items-center gap-1`}
            >
              Courses
              <ChevronDown
                aria-hidden
                strokeWidth={1.5}
                className={`h-3.5 w-3.5 transition-transform ${megaOpen ? "rotate-180" : ""}`}
              />
            </button>

            {megaOpen && (
              <div
                id="mega-courses"
                className="absolute inset-x-0 top-full border-b border-gray-200 bg-white shadow-sm"
              >
                <div className="mx-auto grid max-w-7xl grid-cols-3 gap-12 px-10 py-12">
                  {MEGA_COLUMNS.map((col, i) => (
                    <div key={col.title} className={i > 0 ? "border-l border-gray-200 pl-12" : ""}>
                      <h2 className="mb-5 text-xs font-medium uppercase tracking-[0.2em] text-gray-500">
                        {col.title}
                      </h2>
                      <ul className="space-y-3">
                        {col.links.map((l) => (
                          <li key={l.href}>
                            <Link
                              href={l.href}
                              onClick={closeAll}
                              className="text-sm font-light hover:underline hover:underline-offset-4"
                            >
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
          </div>

          {NAV_LINKS.map((l) => (
            <Link key={l.href} href={l.href} className={tabClass}>
              {l.label}
            </Link>
          ))}
        </nav>

        {/* Droite : Instagram (+ burger sur mobile) */}
        <div className="flex items-center gap-2">
          {instagram}
          <button
            type="button"
            className="p-2 lg:hidden"
            aria-label={mobileOpen ? "Fermer le menu" : "Ouvrir le menu"}
            aria-expanded={mobileOpen}
            aria-controls="mobile-menu"
            onClick={() => setMobileOpen((o) => !o)}
          >
            {mobileOpen ? <X aria-hidden strokeWidth={1.5} /> : <Menu aria-hidden strokeWidth={1.5} />}
          </button>
        </div>
      </div>

      {/* Menu mobile (burger) */}
      {mobileOpen && (
        <nav
          id="mobile-menu"
          aria-label="Navigation mobile"
          className="max-h-[calc(100svh-5rem)] overflow-y-auto border-t border-gray-200 bg-white px-6 pb-8 pt-2 lg:hidden"
        >
          <ul className="divide-y divide-gray-100 text-sm font-light uppercase tracking-[0.2em]">
            <li>
              <button
                type="button"
                aria-expanded={mobileCoursesOpen}
                onClick={() => setMobileCoursesOpen((o) => !o)}
                className="flex w-full items-center justify-between py-4 uppercase"
              >
                Courses
                <ChevronDown
                  aria-hidden
                  strokeWidth={1.5}
                  className={`h-4 w-4 transition-transform ${mobileCoursesOpen ? "rotate-180" : ""}`}
                />
              </button>
              {mobileCoursesOpen && (
                <div className="space-y-6 pb-6 pl-4 normal-case tracking-normal">
                  {MEGA_COLUMNS.map((col) => (
                    <div key={col.title}>
                      <p className="mb-2 text-xs uppercase tracking-[0.2em] text-gray-500">{col.title}</p>
                      <ul>
                        {col.links.map((l) => (
                          <li key={l.href}>
                            <Link href={l.href} onClick={closeAll} className="block py-2 text-base">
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
            {NAV_LINKS.map((l) => (
              <li key={l.href}>
                <Link href={l.href} onClick={closeAll} className="block py-4">
                  {l.label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>
      )}
    </header>
  );
}
