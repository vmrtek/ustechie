import Image from "next/image";
import type { ReactNode } from "react";

type FullBleedSectionProps = {
  imageSrc: string;
  imageAlt: string;
  children: ReactNode;
  /** Overlay darkness 40–90 */
  overlayStrength?: number;
  className?: string;
};

export function FullBleedSection({
  imageSrc,
  imageAlt,
  children,
  overlayStrength = 70,
  className = "",
}: FullBleedSectionProps) {
  const opacity = Math.min(0.92, Math.max(0.45, overlayStrength / 100));

  return (
    <section
      className={`relative isolate min-h-[380px] overflow-hidden py-24 lg:min-h-[460px] lg:py-32 ${className}`}
    >
      <Image
        src={imageSrc}
        alt={imageAlt}
        fill
        className="object-cover"
        sizes="100vw"
        quality={90}
        priority={false}
      />
      <div className="absolute inset-0 bg-neutral-950" style={{ opacity }} aria-hidden />
      <div className="relative z-10 mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">{children}</div>
    </section>
  );
}
