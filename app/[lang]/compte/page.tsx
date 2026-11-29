import type { Metadata } from "next";
import { Suspense } from "react";
import AuthForms from "@/components/AuthForms";
import Logo from "@/components/Logo";
import { getDictionary } from "@/i18n/dictionaries";

export async function generateMetadata(): Promise<Metadata> {
  return { title: (await getDictionary()).account.title };
}

/** Page « Mon compte » : connexion / création de compte (visuel uniquement pour l'instant). */
export default async function AccountPage() {
  const { account } = await getDictionary();

  return (
    <main className="motif bg-gray-50 px-6 py-20 text-black">
      <div className="mx-auto max-w-md rounded-carte border border-gray-200 bg-white p-8 shadow-sm sm:p-10">
        <div className="mb-8 flex flex-col items-center gap-3 text-center">
          <Logo className="h-10 w-10" />
          <h1 className="text-2xl uppercase">{account.title}</h1>
        </div>
        {/* Suspense : le formulaire lit ?mode=inscription dans l'adresse */}
        <Suspense>
          <AuthForms labels={account} />
        </Suspense>
      </div>
    </main>
  );
}
