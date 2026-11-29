import type { Metadata } from "next";
import ComingSoon from "@/components/ComingSoon";

export const metadata: Metadata = { title: "Rejoindre le mouvement" };

export default function Page() {
  return <ComingSoon title="Rejoindre le mouvement" text="Le formulaire d'adhésion des membres fondateurs arrive bientôt." />;
}
