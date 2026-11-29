import type { Metadata } from "next";
import ComingSoon from "@/components/ComingSoon";
import { SITE } from "@/data/site";

export const metadata: Metadata = { title: "À propos" };

export default function Page() {
  return <ComingSoon title="À propos" text={`La présentation d'${SITE.name} arrive bientôt.`} />;
}
