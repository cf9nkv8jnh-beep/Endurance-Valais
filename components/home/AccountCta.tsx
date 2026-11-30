import Image from "next/image";
import Link from "next/link";
import Reveal from "@/components/Reveal";
import type { Dictionary } from "@/i18n/dictionaries";

/** Photo de gauche (provisoire) : remplace le fichier ou change ce chemin. */
const PHOTO = "/images/compte/montagne-vallee.jpg";

/**
 * Section « Crée ton compte » : deux colonnes sur toute la largeur.
 * Gauche : grande photo. Droite : bloc rouge (--rouge) avec le titre, une phrase et les boutons.
 * Sur mobile : la photo passe au-dessus, moins haute, et les boutons s'empilent.
 */
export default function AccountCta({
  labels,
  signUpHref,
  signInHref,
}: {
  labels: Dictionary["accountCta"];
  signUpHref: string;
  signInHref: string;
}) {
  return (
    <section className="grid bg-rouge text-white md:grid-cols-2">
      {/* Photo : remplit toute la hauteur de sa colonne */}
      <div data-reveal-img="" suppressHydrationWarning className="relative h-64 sm:h-80 md:h-auto md:min-h-[34rem]">
        <Image src={PHOTO} alt={labels.imageAlt} fill sizes="(min-width: 768px) 50vw, 100vw" className="object-cover" />
      </div>

      {/* Bloc rouge, contenu aligné à gauche */}
      <div className="flex items-center">
        <Reveal className="section-y w-full max-w-xl px-6 md:px-12 lg:px-16">
          <h2 className="titre-section mb-6">{labels.title}</h2>
          <p className="mb-10 text-lg">{labels.text}</p>

          <div className="flex flex-col gap-4 sm:flex-row">
            <Link href={signUpHref} className="btn btn-accueil [--fond-bouton:white] [--texte-bouton:black]">
              {labels.signUp}
            </Link>
            <Link href={signInHref} className="btn btn-accueil [--fond-bouton:black]">
              {labels.signIn}
            </Link>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
