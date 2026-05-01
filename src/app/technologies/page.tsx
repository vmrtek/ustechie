import type { Metadata } from "next";
import Link from "next/link";
import { Reveal } from "@/components/motion/Reveal";
import { EditorialImageBand } from "@/components/enterprise/EditorialImageBand";
import { PartnerMarquee } from "@/components/enterprise/PartnerMarquee";
import { technologyEditorialImages } from "@/lib/media";
import { techSlugByCategoryId } from "@/lib/tech-landings-data";
import { techCategories } from "@/lib/technologies";

export const metadata: Metadata = {
  title: "Technologies",
  description:
    "Reference architectures, alliance ecosystems, and delivery patterns for cloud, data, AI, and secure engineering at enterprise scale.",
};

const labHighlights = [
  {
    title: "Reference blueprints",
    body: "Terraform modules, Kubernetes baselines, and golden paths we tailor to your control framework—accelerating first value without bypassing governance.",
  },
  {
    title: "AI evaluation discipline",
    body: "Offline and online evaluation, safety regressions, and model registry integration aligned to emerging regulatory expectations.",
  },
  {
    title: "Security evidence by design",
    body: "Detection-as-code, attack-path mapping, and evidence packs produced continuously—not assembled before audits.",
  },
];

export default function TechnologiesPage() {
  return (
    <div className="bg-lp-void">
      <section className="border-b border-neutral-200 bg-white">
        <div className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8 lg:py-24">
          <Reveal>
            <p className="text-xs font-semibold uppercase tracking-[0.2em] text-lp-navy">Technologies</p>
            <h1 className="mt-4 max-w-4xl font-display text-4xl font-semibold tracking-tight text-neutral-900 sm:text-5xl">
              Platforms and patterns proven at enterprise scale
            </h1>
            <p className="mt-6 max-w-2xl text-lg text-neutral-600">
              We compose hyperscaler services, independent software, and open technologies into architectures
              your CIO, CISO, and finance leadership can defend—then operate them with SRE discipline.
            </p>
            <div className="mt-8 flex flex-wrap gap-4">
              <Link
                href="/contact"
                className="inline-flex min-h-[48px] items-center justify-center bg-lp-navy px-8 text-sm font-semibold text-white transition hover:bg-lp-sky"
              >
                Request an architecture review
              </Link>
              <Link
                href="/services"
                className="inline-flex min-h-[48px] items-center justify-center border border-neutral-300 bg-white px-8 text-sm font-semibold text-neutral-900 transition hover:border-lp-navy"
              >
                Map to services
              </Link>
            </div>
          </Reveal>
        </div>
      </section>

      <PartnerMarquee />

      <section className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8 lg:py-24">
        <Reveal>
          <h2 className="font-display text-2xl font-semibold text-neutral-900 sm:text-3xl">
            Engineering lab assets
          </h2>
          <p className="mt-3 max-w-2xl text-neutral-600">
            Reusable assets shorten time-to-value; every program concludes with documentation and capability
            transfer your teams own.
          </p>
        </Reveal>
        <div className="mt-10 grid gap-6 lg:grid-cols-3">
          {labHighlights.map((item, i) => (
            <Reveal key={item.title} delay={i * 0.05}>
              <div className="h-full border border-neutral-200 bg-white p-6">
                <h3 className="font-display text-lg font-semibold text-neutral-900">{item.title}</h3>
                <p className="mt-3 text-sm leading-relaxed text-neutral-600">{item.body}</p>
              </div>
            </Reveal>
          ))}
        </div>
      </section>

      <section className="border-y border-neutral-200 bg-white py-16 lg:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <Reveal>
            <h2 className="font-display text-2xl font-semibold text-neutral-900 sm:text-3xl">
              Delivery in context
            </h2>
            <p className="mt-3 max-w-2xl text-neutral-600">
              Executive operations, integrated squads, and infrastructure at scale—imagery representative of
              how we work with clients.
            </p>
            <div className="mt-10">
              <EditorialImageBand items={technologyEditorialImages} />
            </div>
          </Reveal>
        </div>
      </section>

      <div className="mx-auto max-w-7xl space-y-16 px-4 py-16 sm:px-6 lg:space-y-24 lg:px-8 lg:py-24">
        {techCategories.map((cat, i) => (
          <Reveal key={cat.id} delay={i * 0.03}>
            <section id={cat.id} className="scroll-mt-28 border border-neutral-200 bg-white p-8 sm:p-10 lg:p-12">
              <h2 className="font-display text-2xl font-semibold text-neutral-900 sm:text-3xl">
                <Link href={`/technologies/${techSlugByCategoryId[cat.id]}`} className="hover:text-lp-accent">
                  {cat.title}
                </Link>
              </h2>
              <p className="mt-3 max-w-3xl text-neutral-600">{cat.description}</p>
              <Link
                href={`/technologies/${techSlugByCategoryId[cat.id]}`}
                className="mt-3 inline-flex text-sm font-semibold text-lp-navy hover:text-lp-accent"
              >
                Full technology area brief →
              </Link>
              <ul className="mt-8 grid gap-4 sm:grid-cols-2">
                {cat.items.map((row) => (
                  <li key={row.name} className="border border-neutral-200 bg-neutral-50 px-5 py-4">
                    <p className="font-display text-base font-semibold text-neutral-900">{row.name}</p>
                    <p className="mt-1 text-sm text-neutral-600">{row.detail}</p>
                  </li>
                ))}
              </ul>
            </section>
          </Reveal>
        ))}
      </div>

      <section className="border-t border-neutral-200 bg-neutral-900 py-16 text-white lg:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <Reveal>
            <h2 className="font-display text-2xl font-semibold sm:text-3xl">Vendor-agnostic assessment</h2>
            <p className="mt-3 max-w-2xl text-white/75">
              We inventory your toolchain, map debt to business risk, and sequence investment with TCO bands—
              not a single-vendor bill of materials.
            </p>
            <Link
              href="/contact"
              className="mt-8 inline-flex min-h-[48px] items-center justify-center bg-white px-8 text-sm font-semibold text-neutral-900 transition hover:bg-neutral-200"
            >
              Schedule a discovery workshop
            </Link>
          </Reveal>
        </div>
      </section>
    </div>
  );
}
