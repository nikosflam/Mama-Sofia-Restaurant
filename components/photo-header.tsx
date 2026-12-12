import Image, { type StaticImageData } from "next/image";
import type { ReactNode } from "react";

type PhotoHeaderProps = {
  image: StaticImageData;
  alt: string;
  aspectClassName: string;
  eager?: boolean;
  sizes?: string;
  children: ReactNode;
};

export default function PhotoHeader({
  image,
  alt,
  aspectClassName,
  eager = false,
  // The page column: max-w-3xl (768px) minus its horizontal padding.
  sizes = "(min-width: 768px) 720px, (min-width: 640px) calc(100vw - 3rem), calc(100vw - 2rem)",
  children,
}: PhotoHeaderProps) {
  return (
    <div className={`relative overflow-hidden rounded-sm ${aspectClassName}`}>
      <Image
        src={image}
        alt={alt}
        fill
        sizes={sizes}
        placeholder="blur"
        {...(eager && {
          loading: "eager",
          fetchPriority: "high",
          quality: 60,
        })}
        className="object-cover"
      />
      {/* The contrast test reads these stops: keep text in the bottom half. */}
      <div className="absolute inset-0 flex flex-col justify-end bg-linear-to-t from-charcoal/80 via-charcoal/70 via-50% to-transparent p-4 text-sand sm:p-6">
        {children}
      </div>
    </div>
  );
}
