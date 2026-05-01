import Image from "next/image";
import type { MediaItem } from "@/lib/media";

export function EditorialImageBand({ items }: { items: MediaItem[] }) {
  return (
    <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
      {items.map((item, i) => (
        <figure
          key={`${item.src}-${i}`}
          className="overflow-hidden border border-neutral-200 bg-neutral-100"
        >
          <div className="relative aspect-[4/3]">
            <Image
              src={item.src}
              alt={item.alt}
              fill
              className="object-cover"
              sizes="(max-width: 768px) 50vw, 25vw"
            />
          </div>
          {item.caption && (
            <figcaption className="border-t border-neutral-200 bg-white px-3 py-2.5 text-xs font-medium text-neutral-700">
              {item.caption}
            </figcaption>
          )}
        </figure>
      ))}
    </div>
  );
}
