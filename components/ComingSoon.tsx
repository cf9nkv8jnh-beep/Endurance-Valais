import Link from "next/link";

/** Page provisoire, à remplacer par le vrai contenu. */
export default function ComingSoon({ title, text }: { title: string; text?: string }) {
  return (
    <main className="mx-auto max-w-3xl px-6 py-32 text-center">
      <h1 className="mb-6 text-4xl font-bold md:text-5xl">{title}</h1>
      <p className="mb-10 text-gray-400">{text ?? "Cette page arrive bientôt."}</p>
      <Link href="/" className="font-semibold underline hover:text-red-400">
        ← Retour à l&apos;accueil
      </Link>
    </main>
  );
}
