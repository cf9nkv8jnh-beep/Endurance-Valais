import type { Metadata } from "next";
import ComingSoon from "@/components/ComingSoon";
import { getDictionary } from "@/i18n/dictionaries";

export async function generateMetadata(): Promise<Metadata> {
  return { title: (await getDictionary()).pages.volunteers.title };
}

export default async function Page() {
  const { pages } = await getDictionary();
  return <ComingSoon title={pages.volunteers.title} text={pages.volunteers.text} />;
}
