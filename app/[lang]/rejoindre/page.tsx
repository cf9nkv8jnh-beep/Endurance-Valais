import type { Metadata } from "next";
import ComingSoon from "@/components/ComingSoon";
import { getDictionary } from "@/i18n/dictionaries";

export async function generateMetadata(): Promise<Metadata> {
  return { title: (await getDictionary()).pages.join.title };
}

export default async function Page() {
  const { pages } = await getDictionary();
  return <ComingSoon title={pages.join.title} text={pages.join.text} />;
}
