"use client";

import { alliancePartners } from "@/lib/alliances";

export function PartnerMarquee() {
  const doubled = [...alliancePartners, ...alliancePartners];

  return (
    <div className="border-b border-neutral-200 bg-white py-5">
      <p className="mb-4 text-center text-xs font-semibold uppercase tracking-[0.2em] text-neutral-500">
        Alliance ecosystem
      </p>
      <div className="relative overflow-hidden">
        <div className="pointer-events-none absolute inset-y-0 left-0 z-10 w-16 bg-gradient-to-r from-white to-transparent" />
        <div className="pointer-events-none absolute inset-y-0 right-0 z-10 w-16 bg-gradient-to-l from-white to-transparent" />
        <div className="flex w-max animate-marquee gap-16 whitespace-nowrap px-6">
          {doubled.map((name, i) => (
            <span
              key={`${name}-${i}`}
              className="text-sm font-semibold tracking-wide text-neutral-700"
            >
              {name}
            </span>
          ))}
        </div>
      </div>
    </div>
  );
}
