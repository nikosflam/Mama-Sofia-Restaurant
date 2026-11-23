import { getDictionary } from "@/lib/dictionaries";
import VisitUs from "@/components/visit-us";

export default async function Page({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  const dict = await getDictionary(locale);

  return (
    <main>
      <section>
        <h1>{dict.hero}</h1>
        <p>Placeholder text.</p>
      </section>
      <section>
        <h2>{dict.menuPreview}</h2>
        <p>Placeholder text.</p>
      </section>
      <section>
        <h2>{dict.about}</h2>
        <p>Placeholder text.</p>
      </section>
      <section>
        <h2>{dict.reviews}</h2>
        <p>Placeholder text.</p>
      </section>
      <VisitUs locale={locale} dictionary={dict} />
      <section>
        <h2>{dict.events}</h2>
        <p>Placeholder text.</p>
      </section>
    </main>
  );
}
