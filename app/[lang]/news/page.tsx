import type { Metadata } from "next";
import Image from "next/image";
import type { CSSProperties } from "react";
import { ARTICLES } from "@/data/news";
import { dateLocales } from "@/i18n/config";
import { getDictionary, getLocale } from "@/i18n/dictionaries";

export async function generateMetadata(): Promise<Metadata> {
  return { title: (await getDictionary()).newsPage.title };
}

export default async function NewsPage() {
  const [lang, { newsPage }] = await Promise.all([getLocale(), getDictionary()]);
  const articles = [...ARTICLES].sort((a, b) => b.date.localeCompare(a.date));

  return (
    <main className="motif min-h-screen bg-white text-black">
      <div className="mx-auto max-w-7xl px-6 py-16 md:px-8">
        <h1 className="mb-4 text-4xl md:text-6xl">{newsPage.title}</h1>
        <p className="mb-10 text-lg text-gray-600">{newsPage.intro}</p>

        <ul className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {articles.map((a, i) => (
            <li key={a.slug} className="overflow-hidden rounded-carte border border-gray-200 bg-white">
              <div data-reveal-img="" suppressHydrationWarning style={{ "--delai": `${(i % 3) * 100}ms` } as CSSProperties} className="relative aspect-[3/2]">
                <Image src={a.image} alt="" fill sizes="(min-width: 1024px) 33vw, (min-width: 640px) 50vw, 100vw" className="object-cover" />
              </div>
              <div className="p-6">
                <time dateTime={a.date} className="bg-black px-2 py-0.5 text-xs uppercase text-white">
                  {new Date(`${a.date}T12:00:00`).toLocaleDateString(dateLocales[lang], { day: "numeric", month: "long", year: "numeric" })}
                </time>
                <h2 className="mt-3 text-2xl">{a.title[lang]}</h2>
                <p className="mt-3 text-gray-600">{a.text[lang]}</p>
              </div>
            </li>
          ))}
        </ul>
      </div>
    </main>
  );
}
