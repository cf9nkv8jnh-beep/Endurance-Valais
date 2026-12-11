import type { Metadata } from "next";
import { Anton, Geist } from "next/font/google";
import localFont from "next/font/local";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import ImageReveal from "@/components/ImageReveal";
import { distanceIds } from "@/data/courses";
import { SITE } from "@/data/site";
import { locales, t } from "@/i18n/config";
import { getDictionary, getLocale } from "@/i18n/dictionaries";
import "../globals.css";

// Police du texte, des boutons et de la barre de navigation
const police = Geist({
  variable: "--font-geist",
  subsets: ["latin"],
});

// Police des titres (haute, étroite, très grasse : une seule graisse). Pour en changer : remplace-la ici,
// la variable --police-titres (app/globals.css) suit automatiquement.
const titres = Anton({
  variable: "--font-anton",
  subsets: ["latin"],
  weight: "400",
});

// Chiffres à sept segments du compte à rebours (licence OFL : app/fonts/DSEG-LICENSE.txt)
const chrono = localFont({ src: "../fonts/DSEG7Classic-Bold.woff2", variable: "--font-dseg7", weight: "700" });

// Une version du site par langue : /fr, /de, /en
export function generateStaticParams() {
  return locales.map((lang) => ({ lang }));
}

export async function generateMetadata(): Promise<Metadata> {
  const dict = await getDictionary();
  return {
    title: { default: SITE.name, template: `%s · ${SITE.name}` },
    description: t(dict.meta.description, { site: SITE.name }),
    // Site de démonstration : on demande aux moteurs de recherche de ne pas l'indexer.
    robots: { index: false, follow: false },
  };
}

export default async function RootLayout({ children }: LayoutProps<"/[lang]">) {
  const [lang, dict] = await Promise.all([getLocale(), getDictionary()]);
  const distances = distanceIds.map((id) => ({
    id,
    label: dict.distances[id as keyof typeof dict.distances] ?? id,
  }));

  return (
    <html lang={lang} data-scroll-behavior="smooth" className={`${police.variable} ${titres.variable} ${chrono.variable} h-full antialiased`}>
      <body className="flex min-h-full flex-col bg-black font-sans text-white">
        <Header lang={lang} nav={dict.nav} distances={distances} />
        {/* Fond unique du site (blanc + motif), posé une seule fois : les sections sont transparentes */}
        <div className="motif flex-1 bg-white text-black">{children}</div>
        <Footer />
        <ImageReveal />
      </body>
    </html>
  );
}
