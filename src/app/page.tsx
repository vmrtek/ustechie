import Link from "next/link";
import Image from "next/image";
import { Hero } from "@/components/home/Hero";
import { MediaGallery } from "@/components/home/MediaGallery";
import { Reveal } from "@/components/motion/Reveal";
import { CapabilitiesEnterprise } from "@/components/enterprise/CapabilitiesEnterprise";
import { CaseStudiesEnterprise } from "@/components/enterprise/CaseStudiesEnterprise";
import { Differentiators } from "@/components/enterprise/Differentiators";
import { ExecutiveFinalCta } from "@/components/enterprise/ExecutiveFinalCta";
import { FullBleedSection } from "@/components/enterprise/FullBleedSection";
import { IndustriesPreview } from "@/components/enterprise/IndustriesPreview";
import { InsightsTeaserEnterprise } from "@/components/enterprise/InsightsTeaserEnterprise";
import { OperatingModel } from "@/components/enterprise/OperatingModel";
import { PartnerMarquee } from "@/components/enterprise/PartnerMarquee";
import { TrustScaleStrip } from "@/components/enterprise/TrustScaleStrip";
import { galleryGrid, splitShowcase } from "@/lib/media";
import { insights } from "@/lib/insights";
import { bg } from "@/lib/visuals";

export default function HomePage() {
  return (
    <>
      <Hero />
      <PartnerMarquee />
      <TrustScaleStrip />
      <CapabilitiesEnterprise />
      <OperatingModel />
      <Differentiators />
      <IndustriesPreview />

      <FullBleedSection
        imageSrc={bg.abstractEarth}
        imageAlt="Abstract view of Earth from space suggesting global reach and connectivity"
        overlayStrength={76}
      >
        <h2 className="max-w-3xl font-display text-3xl font-semibold leading-tight text-white sm:text-4xl lg:text-5xl">
          Programs measured in billions of transactions—and in trust regained after incidents
        </h2>
        <p className="mt-6 max-w-2xl text-lg leading-relaxed text-white/85">
          Whether you are consolidating vendors after M&amp;A, replacing a failing integrator, or standing up a
          new digital business unit, we bring the same governing discipline: explicit success measures,
          transparent economics, and engineering leads who stay through cutover.
        </p>
        <div className="mt-10 flex flex-wrap gap-4">
          <Link href="/case-studies" className="inline-flex bg-white px-8 py-3 text-sm font-semibold text-neutral-900 hover:bg-neutral-200">
            Read case studies
          </Link>
          <Link href="/methodology" className="inline-flex border border-white/50 px-8 py-3 text-sm font-semibold text-white hover:bg-white/10">
            See methodology
          </Link>
        </div>
      </FullBleedSection>

      <section className="border-y border-neutral-200 bg-white py-20 lg:py-28">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid gap-12 lg:grid-cols-2 lg:gap-16">
            <div>
              <h2 className="font-display text-2xl font-semibold text-neutral-900 sm:text-3xl">
                What boards and audit committees ask us to prove
              </h2>
              <p className="mt-4 text-neutral-600">
                We expect—and welcome—questions on segregation of duties, data residency, subcontractor controls,
                and exit planning. Our delivery artifacts include decision logs, test evidence, and control
                mappings that align to SOC 2, ISO, HIPAA, and sector-specific frameworks.
              </p>
            </div>
            <div className="space-y-4 text-neutral-600">
              <p>
                <strong className="text-neutral-900">Economic transparency:</strong> FinOps dashboards shared
                with finance and engineering leadership; no surprise invoices tied to opaque change requests.
              </p>
              <p>
                <strong className="text-neutral-900">Operational truth:</strong> SLOs and error budgets tied to
                customer journeys—not vanity metrics disconnected from revenue or risk.
              </p>
              <p>
                <strong className="text-neutral-900">Knowledge transfer:</strong> Runbooks, training plans, and
                certification paths so your teams can own systems after our exit criteria are met.
              </p>
              <Link href="/trust" className="inline-block pt-2 text-sm font-semibold text-lp-navy hover:text-lp-accent">
                Trust center →
              </Link>
            </div>
          </div>
        </div>
      </section>

      <section className="border-t border-neutral-200 bg-white py-20 lg:py-28">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <Reveal>
            <div className="max-w-3xl">
              <p className="text-xs font-semibold uppercase tracking-[0.2em] text-lp-navy">Evidence of delivery</p>
              <h2 className="mt-3 font-display text-3xl font-semibold tracking-tight text-neutral-900 sm:text-4xl">
                How we show up alongside your teams
              </h2>
              <p className="mt-4 text-lg text-neutral-600">
                Controlled environments, executive forums, and infrastructure at scale—photography from
                programs where outcomes are measured in production, not slides.
              </p>
            </div>
            <div className="mt-12">
              <MediaGallery items={galleryGrid} />
            </div>
          </Reveal>
        </div>
      </section>

      <CaseStudiesEnterprise />

      <section className="border-t border-neutral-200 bg-neutral-50 py-20 lg:py-28">
        <div className="mx-auto max-w-7xl space-y-16 px-4 sm:px-6 lg:space-y-24 lg:px-8">
          {splitShowcase.map((block, i) => (
            <Reveal key={block.title}>
              <div className="grid items-center gap-10 lg:grid-cols-2 lg:gap-16">
                <div className={i % 2 === 1 ? "lg:order-2" : ""}>
                  <h2 className="font-display text-2xl font-semibold text-neutral-900 sm:text-3xl">{block.title}</h2>
                  <p className="mt-4 text-lg leading-relaxed text-neutral-600">{block.body}</p>
                  <Link
                    href="/about"
                    className="mt-6 inline-flex text-sm font-semibold text-lp-navy hover:text-lp-accent"
                  >
                    Our firm →
                  </Link>
                </div>
                <div className={`relative overflow-hidden border border-neutral-200 bg-neutral-100 ${i % 2 === 1 ? "lg:order-1" : ""}`}>
                  <div className="relative aspect-[16/11]">
                    <Image
                      src={block.image.src}
                      alt={block.image.alt}
                      fill
                      className="object-cover"
                      sizes="(max-width: 1024px) 100vw, 50vw"
                    />
                  </div>
                </div>
              </div>
            </Reveal>
          ))}
        </div>
      </section>

      <FullBleedSection
        imageSrc={bg.architectureLines}
        imageAlt="Modern building facade lines suggesting engineering precision"
        overlayStrength={74}
      >
        <h2 className="max-w-3xl font-display text-3xl font-semibold text-white sm:text-4xl">
          Technology depth across six domains—and hundreds of named platforms
        </h2>
        <p className="mt-4 max-w-2xl text-lg text-white/80">
          From hyperscaler landing zones to observability, API ecosystems, and ERP surround architectures, our
          reference catalog is built for RFP defensibility and faster mobilization.
        </p>
        <Link href="/technologies" className="mt-8 inline-flex bg-lp-accent px-8 py-3 text-sm font-semibold text-white hover:bg-lp-accent-strong">
          Browse technology catalog
        </Link>
      </FullBleedSection>

      <InsightsTeaserEnterprise articles={insights.slice(0, 3)} />
      <ExecutiveFinalCta />
    </>
  );
}
