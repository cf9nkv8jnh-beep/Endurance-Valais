import Image from "next/image";
import Link from "next/link";
import Reveal from "@/components/Reveal";
import { SITE } from "@/data/site";
import { VALUES } from "@/data/values";
import { t } from "@/i18n/config";
import type { Dictionary } from "@/i18n/dictionaries";

/**
 * Section « Pourquoi Endurance Valais ? » : nos 4 valeurs, en cartes photo.
 * Photos : data/values.ts. Fond : dégradé rouge + motif blanc, posé par la page d'accueil
 * (classe `fond-rouge`, réglages dans app/globals.css).
 */
export default function WhySection({ labels, valuesHref }: { labels: Dictionary["why"]; valuesHref: string }) {
  return (
    <section className="section-y text-white">
      <Reveal className="mx-auto max-w-7xl px-6 md:px-8">
        <h2 className="titre-section mb-14">{t(labels.title, { site: SITE.name })}</h2>

        {/* 4 cartes : une ligne sur ordinateur, défilement horizontal sur mobile */}
        <ul className="-mx-6 flex snap-x snap-mandatory scroll-px-6 gap-4 overflow-x-auto px-6 pb-4 pt-2 [scrollbar-width:none] md:mx-0 md:grid md:grid-cols-4 md:gap-6 md:overflow-visible md:px-0 [&::-webkit-scrollbar]:hidden">
          {VALUES.map((v) => {
            const item = labels.items[v.id];
            return (
              <li
                key={v.id}
                className="group relative aspect-[3/4] w-[70%] shrink-0 snap-start overflow-hidden rounded-carte bg-black/20 shadow-lg transition duration-300 ease-out hover:-translate-y-1 hover:shadow-2xl sm:w-[45%] md:w-auto"
              >
                {/* Photo : apparaît en fondu au défilement */}
                <div data-reveal-img="" suppressHydrationWarning className="absolute inset-0">
                  <Image
                    src={v.photo}
                    alt={item.alt}
                    fill
                    sizes="(min-width: 768px) 25vw, 70vw"
                    className="object-cover transition-transform duration-300 ease-out group-hover:scale-105"
                  />
                </div>
                {/* Dégradé pour la lisibilité du titre */}
                <div className="absolute inset-0 bg-gradient-to-t from-black/75 via-black/10 to-transparent" />
                <h3 className="absolute inset-x-0 bottom-0 p-5 text-2xl uppercase">
                  {item.title}
                </h3>
              </li>
            );
          })}
        </ul>

        <div className="mt-14 text-center">
          <Link href={valuesHref} className="btn btn-contour-blanc">
            {labels.cta}
          </Link>
        </div>
      </Reveal>
    </section>
  );
}
