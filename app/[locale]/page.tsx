import Image from "next/image";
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
      <section className="relative min-h-[320px] sm:min-h-[420px]">
        <Image
          src="/AnessisHeroFront.jpg"
          alt={dict.heroImageAlt}
          fill
          className="object-cover"
          priority
          sizes="100vw"
        />
        <div className="absolute inset-0 flex items-end bg-black/20 px-6 py-8 sm:px-10">
          <h1 className="text-4xl font-bold text-white sm:text-6xl">
            {dict.hero}
          </h1>
        </div>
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
