import { i18n } from "@/lib/i18n";
import {notFound} from "next/navigation"; 

export default async function Page({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  if (!i18n.locales.includes(locale)) {
    notFound();
  }

  return (
    <div>
      <h1>Beerokouto</h1>
      <p>Language: {locale}</p>
    </div>
  );
}
