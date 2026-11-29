import Link from "next/link";
import { localePath } from "@/i18n/config";
import { getDictionary, getLocale } from "@/i18n/dictionaries";

/** Page provisoire, à remplacer par le vrai contenu. */
export default async function ComingSoon({ title, text }: { title: string; text: string }) {
  const [lang, dict] = await Promise.all([getLocale(), getDictionary()]);

  return (
    <main className="mx-auto max-w-3xl px-6 py-32 text-center">
      <h1 className="mb-6 text-4xl md:text-5xl">{title}</h1>
      <p className="mb-10 text-gray-400">{text}</p>
      <Link href={localePath(lang, "/")} className="font-semibold underline hover:text-gris-survol">
        {dict.pages.back}
      </Link>
    </main>
  );
}
