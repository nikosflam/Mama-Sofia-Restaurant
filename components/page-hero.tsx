import Image, { type StaticImageData } from "next/image";

type PageHeroProps = {
  image: StaticImageData;
  alt: string;
  title: string;
  subtitle?: string;
};

// The banner at the top of an inner page. The header is transparent and sits on
// top of it (see Header), so the content is pushed down by the header height.
export default function PageHero({
  image,
  alt,
  title,
  subtitle,
}: PageHeroProps) {
  return (
    // min-h keeps the title clear of the nav on short screens.
    <div className="relative flex h-[35svh] min-h-80 items-center justify-center overflow-hidden md:h-[48svh]">
      {/* No fade or zoom on the image: it is the LCP element, so it must be
          visible at first paint. Only the title below animates. */}
      <Image
        src={image}
        alt={alt}
        fill
        loading="eager"
        fetchPriority="high"
        sizes="100vw"
        placeholder="blur"
        className="object-cover"
      />
      {/* The contrast test reads these three layers: flat 45% dims the whole
          photo, the radial scrim darkens behind the text, the top gradient
          protects the nav. */}
      <div aria-hidden="true" className="absolute inset-0 bg-charcoal/45" />
      <div
        aria-hidden="true"
        className="absolute inset-0 bg-radial from-charcoal/40 from-40% to-transparent"
      />
      <div
        aria-hidden="true"
        className="absolute inset-x-0 top-0 h-36 bg-linear-to-b from-charcoal/70 via-charcoal/30 to-transparent"
      />
      <div className="relative px-4 pt-20 text-center text-sand motion-safe:animate-fade-up motion-safe:[animation-delay:150ms] sm:px-6">
        <h1 className="text-balance text-4xl sm:text-5xl md:text-6xl">
          {title}
        </h1>
        {subtitle && (
          <p className="mx-auto mt-3 max-w-xl text-balance text-lg">
            {subtitle}
          </p>
        )}
      </div>
    </div>
  );
}
