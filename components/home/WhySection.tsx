import Image from "next/image";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import type { CSSProperties } from "react";
import { PATHS, SITE } from "@/data/site";
import { VALUES } from "@/data/values";
import { localePath, t, type Locale } from "@/i18n/config";
import type { Dictionary } from "@/i18n/dictionaries";

/**
 * Section « Pourquoi Endurance Valais ? » : nos 4 valeurs, en cartes photo verticales aux coins
 * arrondis (--rayon-valeurs). La flèche ouvre la valeur sur la page À propos.
 * Photos et ancres : data/values.ts. Sans fond propre : laisse voir le fond unique du site.
 */
export default function WhySection({ lang, labels }: { lang: Locale; labels: Dictionary["why"] }) {
  return (
    <section className="pb-16">
      <div className="mx-auto max-w-7xl px-6 md:px-8">
        <h2 className="mb-8 text-4xl text-black md:text-5xl">{t(labels.title, { site: SITE.name })}</h2>

        {/* 4 cartes : une ligne sur ordinateur, défilement horizontal sur mobile */}
        <ul className="-mx-6 flex snap-x snap-mandatory scroll-px-6 gap-4 overflow-x-auto px-6 pb-2 [scrollbar-width:none] md:mx-0 md:grid md:grid-cols-4 md:gap-6 md:overflow-visible md:px-0 [&::-webkit-scrollbar]:hidden">
          {VALUES.map((v, i) => {
            const item = labels.items[v.id];
            return (
              <li
                key={v.id}
                className="group relative aspect-[3/4] w-[68%] shrink-0 snap-start overflow-hidden rounded-valeur bg-black/30 shadow-lg transition duration-300 ease-out hover:-translate-y-1 hover:shadow-2xl sm:w-[42%] md:w-auto"
              >
                <div
                  data-reveal-img=""
                  suppressHydrationWarning
                  style={{ "--delai": `${i * 100}ms` } as CSSProperties}
                  className="absolute inset-0"
                >
                  <Image
                    src={v.photo}
                    alt={item.alt}
                    fill
                    sizes="(min-width: 768px) 25vw, 70vw"
                    className="object-cover transition-transform duration-300 ease-out group-hover:scale-105"
                  />
                </div>
                {/* Dégradé pour la lisibilité du titre */}
                <div className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/15 to-transparent" />
                <div className="absolute inset-x-0 bottom-0 flex items-end text-white justify-between gap-3 p-5">
                  <h3 className="text-xl">{item.title}</h3>
                  <span
                    aria-hidden
                    className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-white/30 text-white backdrop-blur-sm transition-colors duration-200 group-hover:bg-white group-hover:text-black"
                  >
                    <ArrowRight className="h-5 w-5" />
                  </span>
                </div>
                {/* Lien qui couvre toute la carte */}
                <Link
                  href={localePath(lang, `${PATHS.about}#${v.anchor}`)}
                  aria-label={`${labels.cta} : ${item.title}`}
                  className="absolute inset-0 rounded-valeur focus-visible:outline focus-visible:outline-2 focus-visible:-outline-offset-4 focus-visible:outline-white"
                />
              </li>
            );
          })}
        </ul>

        <div className="mt-8 text-center">
          <Link href={localePath(lang, PATHS.values)} className="btn btn-rouge rounded-carte">
            {labels.cta}
          </Link>
        </div>
      </div>
    </section>
  );
}
