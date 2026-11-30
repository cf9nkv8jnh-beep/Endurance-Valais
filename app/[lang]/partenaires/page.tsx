import type { Metadata } from "next";
import Image from "next/image";
import type { CSSProperties } from "react";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import Logo from "@/components/Logo";
import { partners } from "@/data/courses";
import { PATHS } from "@/data/site";
import { localePath } from "@/i18n/config";
import { getDictionary, getLocale } from "@/i18n/dictionaries";

export async function generateMetadata(): Promise<Metadata> {
  return { title: (await getDictionary()).partnersPage.title };
}

// Sponsors : vide pour l'instant. Pour en ajouter, place le logo dans /public/images/sponsors/
// ex. { name: "Mon sponsor", logo: "/images/sponsors/mon-sponsor.png", url: "https://…" }
const SPONSORS: { name: string; logo: string; url?: string }[] = [];

export default async function PartnersPage() {
  const [lang, dict] = await Promise.all([getLocale(), getDictionary()]);
  const text = dict.partnersPage;

  return (
    <main className="motif bg-white text-black">
      <div className="mx-auto max-w-7xl px-6 py-16 md:px-8">
        <h1 className="mb-16 text-4xl md:text-6xl">{text.title}</h1>

        {/* 1. Nos partenaires : les organisateurs des courses (générés depuis data/courses.ts) */}
        <section aria-labelledby="partners-title">
          <h2 id="partners-title" className="mb-3 text-3xl md:text-4xl">
            {text.partnersTitle}
          </h2>
          <p className="mb-10 text-gray-600">{text.partnersIntro}</p>

          <ul className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {partners.map((p, i) => (
              <li key={p.name} className="flex flex-col rounded-carte border border-gray-200 bg-white p-6 transition duration-300 ease-out hover:-translate-y-1 hover:shadow-lg">
                {/* Logo (ou espace réservé) */}
                <div data-reveal-img="" suppressHydrationWarning style={{ "--delai": `${(i % 3) * 100}ms` } as CSSProperties} className="relative mb-6 flex aspect-[3/2] items-center justify-center rounded-carte bg-gray-50">
                  {p.logo ? (
                    <Image src={p.logo} alt={p.name} fill sizes="300px" className="object-contain p-6" />
                  ) : (
                    // Espace réservé tant que le partenaire n'a pas de logo
                    <Logo className="h-12 text-gray-300" />
                  )}
                </div>

                <h3 className="mb-4 text-xl">{p.name}</h3>

                <ul className="mt-auto space-y-2">
                  {p.courses.map((c) => (
                    <li key={c.slug}>
                      <Link
                        href={localePath(lang, `/courses/${c.slug}`)}
                        className="group inline-flex items-center gap-2 text-xs uppercase tracking-wide text-black underline underline-offset-4"
                      >
                        {p.courses.length > 1 || c.name !== p.name ? c.name : text.seeCourse}
                        <ArrowRight aria-hidden className="h-4 w-4 transition-transform group-hover:translate-x-1" />
                      </Link>
                    </li>
                  ))}
                </ul>
              </li>
            ))}
          </ul>
        </section>

        {/* 2. Nos sponsors */}
        <section id="sponsors" aria-labelledby="sponsors-title" className="mt-24 scroll-mt-24 border-t border-gray-200 pt-16">
          <h2 id="sponsors-title" className="mb-3 text-3xl md:text-4xl">
            {text.sponsorsTitle}
          </h2>

          {SPONSORS.length > 0 && (
            <ul className="my-10 grid grid-cols-2 gap-6 sm:grid-cols-3 md:grid-cols-4">
              {SPONSORS.map((s) => (
                <li key={s.name} className="relative aspect-[3/2] rounded-carte border border-gray-200 bg-white">
                  <a href={s.url} target="_blank" rel="noreferrer">
                    <Image src={s.logo} alt={s.name} fill sizes="250px" className="object-contain p-6" />
                  </a>
                </li>
              ))}
            </ul>
          )}

          <p className="text-lg text-gray-600">{text.sponsorsText}</p>
        </section>

        {/* Sous les deux sections : devenir partenaire → page Contact (e-mail + formulaire) */}
        <div className="mt-16 border-t border-gray-200 pt-12 text-center">
          <Link
            href={localePath(lang, PATHS.contact)}
            className="btn btn-noir"
          >
            {text.becomePartner}
          </Link>
        </div>
      </div>
    </main>
  );
}
