import type { Metadata } from "next";
import Image from "next/image";
import HashScroll from "@/components/HashScroll";
import { SITE } from "@/data/site";
import { VALUES } from "@/data/values";
import { t } from "@/i18n/config";
import { getDictionary } from "@/i18n/dictionaries";

export async function generateMetadata(): Promise<Metadata> {
  return { title: (await getDictionary()).about.title };
}

export default async function AboutPage() {
  const { about, why } = await getDictionary();

  return (
    <main className="motif bg-white text-black">
      <HashScroll />

      {/* 1. Comment est né le projet */}
      <section id="projet" className="mx-auto max-w-3xl scroll-mt-20 px-6 py-24 text-center">
        <p className="mb-4 text-xs uppercase tracking-[0.3em] text-gray-500">{about.title}</p>
        <h1 className="mb-10 text-4xl md:text-6xl">{about.storyTitle}</h1>
        <div className="space-y-6 text-lg leading-relaxed text-gray-700">
          {about.story.map((paragraph) => (
            <p key={paragraph}>{t(paragraph, { site: SITE.name })}</p>
          ))}
        </div>
      </section>

      {/* 2. Nos valeurs : une sous-partie par valeur (photos et ancres : data/values.ts) */}
      <section id="valeurs" className="motif scroll-mt-20 border-t border-gray-200 bg-gray-50 py-24">
        <div className="mx-auto max-w-6xl px-6 md:px-8">
          <h2 className="mb-5 text-4xl md:text-6xl">{about.valuesTitle}</h2>
          <p className="mb-16 max-w-2xl text-lg text-gray-700">{t(about.valuesIntro, { site: SITE.name })}</p>

          <div className="space-y-20">
            {VALUES.map((v, i) => (
              <article key={v.id} id={v.anchor} className="grid scroll-mt-28 items-center gap-8 md:grid-cols-2 md:gap-14">
                {/* Photo à gauche, puis à droite, en alternance */}
                <div
                  data-reveal-img=""
                  suppressHydrationWarning
                  className={`relative aspect-[4/3] overflow-hidden rounded-carte ${i % 2 === 1 ? "md:order-2" : ""}`}
                >
                  <Image
                    src={v.photo}
                    alt={why.items[v.id].alt}
                    fill
                    sizes="(min-width: 768px) 50vw, 100vw"
                    className="object-cover"
                  />
                </div>
                <div>
                  <h3 className="mb-5 text-3xl md:text-4xl">{why.items[v.id].title}</h3>
                  <p className="text-lg leading-relaxed text-gray-700">{t(about.values[v.id], { site: SITE.name })}</p>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>
    </main>
  );
}
