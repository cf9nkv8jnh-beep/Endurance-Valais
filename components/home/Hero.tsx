import Image from "next/image";
import Link from "next/link";
import { SITE } from "@/data/site";

export default function Hero() {
  return (
    <section className="relative flex min-h-[calc(100svh-5rem)] items-center justify-center overflow-hidden">
      <Image
        src="https://images.unsplash.com/photo-1464822759023-fed622ff2c3b"
        alt=""
        fill
        preload
        sizes="100vw"
        className="object-cover"
      />
      <div className="absolute inset-0 bg-black/50" />

      <div className="relative z-10 max-w-5xl px-6 text-center">
        <h1 className="mb-6 text-6xl font-bold uppercase text-balance md:text-8xl">
          {SITE.name}
        </h1>

        <p className="mx-auto max-w-2xl text-xl md:text-2xl">
          Récompenser la fidélité.
          <br />
          Renforcer les courses locales.
        </p>

        <Link
          href={SITE.joinHref}
          className="mt-10 inline-block rounded-full bg-white px-8 py-4 font-semibold text-black transition hover:bg-gray-200"
        >
          Rejoindre le mouvement
        </Link>
      </div>
    </section>
  );
}
