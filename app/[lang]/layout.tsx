import type { Metadata } from "next";
import { Barlow_Condensed, Geist, Geist_Mono } from "next/font/google";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import ImageReveal from "@/components/ImageReveal";
import { categoryIds, locations } from "@/data/courses";
import { SITE } from "@/data/site";
import { locales, t } from "@/i18n/config";
import { getDictionary, getLocale } from "@/i18n/dictionaries";
import "../globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

// Police des titres (sportive, condensée). Pour en changer : remplace-la ici,
// la variable --police-titres (app/globals.css) suit automatiquement.
const titres = Barlow_Condensed({
  variable: "--font-barlow",
  subsets: ["latin"],
  weight: ["700", "800"],
});

// Une version du site par langue : /fr, /de, /en
export function generateStaticParams() {
  return locales.map((lang) => ({ lang }));
}

export async function generateMetadata(): Promise<Metadata> {
  const dict = await getDictionary();
  return {
    title: { default: SITE.name, template: `%s · ${SITE.name}` },
    description: t(dict.meta.description, { site: SITE.name }),
  };
}

export default async function RootLayout({ children }: LayoutProps<"/[lang]">) {
  const [lang, dict] = await Promise.all([getLocale(), getDictionary()]);
  const categories = categoryIds.map((id) => ({
    id,
    label: dict.categories[id as keyof typeof dict.categories] ?? id,
  }));

  return (
    <html lang={lang} className={`${geistSans.variable} ${geistMono.variable} ${titres.variable} h-full antialiased`}>
      <body className="flex min-h-full flex-col bg-black font-sans text-white">
        <Header lang={lang} nav={dict.nav} categories={categories} locations={locations} />
        <div className="flex-1">{children}</div>
        <Footer />
        <ImageReveal />
      </body>
    </html>
  );
}
