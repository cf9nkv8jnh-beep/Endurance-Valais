import type { Metadata } from "next";
import PhotoGallery from "@/components/PhotoGallery";
import { PHOTOS } from "@/data/photos";
import { getDictionary, getLocale } from "@/i18n/dictionaries";

export async function generateMetadata(): Promise<Metadata> {
  return { title: (await getDictionary()).photosPage.title };
}

export default async function PhotosPage() {
  const [lang, { photosPage }] = await Promise.all([getLocale(), getDictionary()]);

  return (
    <main className="motif min-h-screen bg-white text-black">
      <div className="mx-auto max-w-7xl px-6 py-16 md:px-8">
        <h1 className="mb-4 text-4xl md:text-6xl">{photosPage.title}</h1>
        <p className="mb-10 text-lg text-gray-600">{photosPage.intro}</p>
        <PhotoGallery photos={PHOTOS.map((p) => ({ src: p.src, alt: p.alt[lang] }))} labels={photosPage} />
      </div>
    </main>
  );
}
