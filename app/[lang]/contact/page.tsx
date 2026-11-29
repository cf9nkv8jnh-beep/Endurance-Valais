import type { Metadata } from "next";
import { Mail } from "lucide-react";
import ContactForm from "@/components/ContactForm";
import { SITE } from "@/data/site";
import { getDictionary } from "@/i18n/dictionaries";

export async function generateMetadata(): Promise<Metadata> {
  return { title: (await getDictionary()).contact.title };
}

export default async function ContactPage() {
  const { contact } = await getDictionary();

  return (
    <main className="motif bg-white px-6 py-24 text-black">
      <div className="mx-auto max-w-2xl">
        <h1 className="mb-4 text-3xl uppercase md:text-5xl">{contact.title}</h1>
        <p className="mb-12 text-lg font-light text-gray-600">{contact.intro}</p>

        <ContactForm email={SITE.email} labels={contact} />

        <div className="mt-16 border-t border-gray-200 pt-8">
          <p className="mb-2 text-xs uppercase tracking-[0.2em] text-gray-500">{contact.directly}</p>
          <a
            href={`mailto:${SITE.email}`}
            className="inline-flex items-center gap-2 text-lg hover:underline hover:underline-offset-4"
          >
            <Mail aria-hidden strokeWidth={1.5} className="h-5 w-5" />
            {SITE.email}
          </a>
        </div>
      </div>
    </main>
  );
}
