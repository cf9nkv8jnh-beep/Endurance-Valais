import type { Metadata } from "next";
import ComingSoon from "@/components/ComingSoon";

export const metadata: Metadata = { title: "Partenaires" };

export default function Page() {
  return <ComingSoon title="Partenaires" text="La liste de nos partenaires arrive bientôt." />;
}
