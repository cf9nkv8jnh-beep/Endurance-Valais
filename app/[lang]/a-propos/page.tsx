import type { Metadata } from "next";
import { HeartHandshake, Mountain, Puzzle, Trophy, type LucideIcon } from "lucide-react";
import { SITE } from "@/data/site";
import { t } from "@/i18n/config";
import { getDictionary } from "@/i18n/dictionaries";

export async function generateMetadata(): Promise<Metadata> {
  return { title: (await getDictionary()).about.title };
}

// Les 4 valeurs et leur icône. Les textes sont dans les fichiers de traduction ("about").
const VALUES: { key: "local" | "complement" | "loyalty" | "mountain"; icon: LucideIcon }[] = [
  { key: "local", icon: HeartHandshake },
  { key: "complement", icon: Puzzle },
  { key: "loyalty", icon: Trophy },
  { key: "mountain", icon: Mountain },
];

export default async function AboutPage() {
  const { about } = await getDictionary();

  return (
    <main className="motif bg-white text-black">
      {/* 1. Comment est né le projet */}
      <section className="mx-auto max-w-3xl px-6 py-24 text-center">
        <p className="mb-4 text-xs uppercase tracking-[0.3em] text-rouge">{about.title}</p>
        <h1 className="mb-10 text-3xl uppercase md:text-5xl">
          {about.storyTitle}
        </h1>
        <div className="space-y-6 text-lg font-light leading-relaxed text-gray-700">
          {about.story.map((paragraph) => (
            <p key={paragraph}>{t(paragraph, { site: SITE.name })}</p>
          ))}
        </div>
      </section>

      {/* 2. Nos valeurs */}
      <section id="valeurs" className="motif scroll-mt-20 border-t border-gray-200 bg-gray-50 py-24">
        <div className="mx-auto max-w-7xl px-6 md:px-8">
          <h2 className="mb-12 text-center text-2xl md:text-3xl uppercase">
            {about.valuesTitle}
          </h2>
          <ul className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {VALUES.map(({ key, icon: Icon }) => (
              <li key={key} className="rounded-carte border border-gray-200 bg-white p-8 transition duration-300 ease-out hover:-translate-y-1 hover:shadow-lg">
                <Icon aria-hidden strokeWidth={1.25} className="mb-6 h-8 w-8 text-rouge" />
                <h3 className="mb-3 text-xl uppercase">
                  {about.values[key].title}
                </h3>
                <p className="text-sm leading-relaxed text-gray-600">{about.values[key].text}</p>
              </li>
            ))}
          </ul>
        </div>
      </section>
    </main>
  );
}
