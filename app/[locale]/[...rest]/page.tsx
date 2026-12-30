import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { getDictionary } from "@/lib/dictionaries";

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string }>;
}): Promise<Metadata> {
  const { locale } = await params;
  const dictionary = await getDictionary(locale);
  return { title: dictionary.notFoundTitle };
}

// Unmatched URLs would skip app/[locale]/layout.tsx and get Next's default 404.
export default function Page() {
  notFound();
}
