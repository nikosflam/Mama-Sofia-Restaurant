import { i18n } from "@/lib/i18n";
import {notFound} from "next/navigation"; 
import {getDictionary} from "@/lib/dictionaries";


export default async function Page({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  if (!i18n.locales.includes(locale)) {
    notFound();
  }
  const dict = await getDictionary(locale);

  return (
    <div>
      <h1>{dict.name}</h1>
      <p>{dict.description}</p>
      <h2 id="menu">{dict.menu}</h2>
      <p>Language: {locale}</p>
    </div>
  );
}
