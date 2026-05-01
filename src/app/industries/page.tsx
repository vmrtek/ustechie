import type { Metadata } from "next";
import Link from "next/link";
import { Reveal } from "@/components/motion/Reveal";
import { industryIndexCards } from "@/lib/industries-data";

export const metadata: Metadata = {
  title: "Industries",
  description:
    "Financial services, healthcare, technology, public sector, and retail—deep domain and regulatory expertise.",
};

export default function IndustriesPage() {
  return (
    <div className="bg-lp-void">
      <section className="border-b border-neutral-200 bg-white">
        <div className="mx-auto max-w-7xl px-4 py-20 sm:px-6 lg:px-8 lg:py-28">
          <Reveal>
            <p className="text-xs font-semibold uppercase tracking-[0.2em] text-lp-navy">Industries</p>
            <h1 className="mt-4 max-w-3xl font-display text-4xl font-semibold tracking-tight text-neutral-900 sm:text-5xl">
              Sector depth—not generic playbooks
            </h1>
            <p className="mt-6 max-w-2xl text-lg text-neutral-600">
              USTechie pairs industry operators with senior engineers so architecture boards, risk committees,
              and production incidents are addressed with the same fluency.
            </p>
          </Reveal>
        </div>
      </section>

      <div className="mx-auto max-w-7xl space-y-4 px-4 py-16 sm:px-6 lg:space-y-6 lg:px-8 lg:py-24">
        {industryIndexCards.map((v, i) => (
          <Reveal key={v.slug} delay={i * 0.04}>
            <section
              id={v.indexAnchorId}
              className="scroll-mt-28 overflow-hidden border border-neutral-200 bg-white"
            >
              <div className="grid gap-0 lg:grid-cols-12">
                <div className="border-b border-neutral-200 p-8 sm:p-10 lg:col-span-5 lg:border-b-0 lg:border-r">
                  <p className="text-xs font-semibold uppercase tracking-wider text-lp-navy">{v.name}</p>
                  <h2 className="mt-3 font-display text-2xl font-semibold text-neutral-900">{v.headline}</h2>
                  <p className="mt-4 text-sm leading-relaxed text-neutral-600">{v.copy}</p>
                  <div className="mt-6 flex flex-wrap gap-4">
                    <Link
                      href={`/industries/${v.slug}`}
                      className="inline-flex text-sm font-semibold text-lp-navy hover:text-lp-accent"
                    >
                      Full sector brief →
                    </Link>
                    <Link href="/contact" className="inline-flex text-sm font-semibold text-neutral-600 hover:text-lp-accent">
                      Speak with a sector lead →
                    </Link>
                  </div>
                </div>
                <div className="p-8 sm:p-10 lg:col-span-7">
                  <p className="text-xs font-semibold uppercase tracking-wider text-neutral-500">
                    Where we focus
                  </p>
                  <ul className="mt-4 grid gap-3 sm:grid-cols-3 lg:grid-cols-1 xl:grid-cols-3">
                    {v.focus.map((f) => (
                      <li
                        key={f}
                        className="border border-neutral-200 bg-neutral-50 px-4 py-4 text-sm text-neutral-800"
                      >
                        {f}
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            </section>
          </Reveal>
        ))}
      </div>
    </div>
  );
}
