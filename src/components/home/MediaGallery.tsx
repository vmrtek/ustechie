"use client";

import Image from "next/image";
import { motion, useReducedMotion } from "framer-motion";
import type { MediaItem } from "@/lib/media";

export function MediaGallery({ items }: { items: MediaItem[] }) {
  const reduce = useReducedMotion();

  return (
    <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-2">
      {items.map((item, i) => (
        <motion.figure
          key={`${item.src}-${i}`}
          className="overflow-hidden border border-neutral-200 bg-neutral-100"
          initial={reduce ? false : { opacity: 0, y: 12 }}
          whileInView={reduce ? undefined : { opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-40px" }}
          transition={{ duration: 0.4, delay: i * 0.05, ease: [0.22, 1, 0.36, 1] }}
        >
          <div className="relative aspect-[16/10] overflow-hidden">
            <Image
              src={item.src}
              alt={item.alt}
              fill
              sizes="(max-width: 768px) 100vw, 50vw"
              className="object-cover"
            />
          </div>
          {item.caption && (
            <figcaption className="border-t border-neutral-200 bg-white px-4 py-3 text-sm font-medium text-neutral-800">
              {item.caption}
            </figcaption>
          )}
        </motion.figure>
      ))}
    </div>
  );
}
