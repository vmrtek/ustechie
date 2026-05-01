import type { Metadata } from "next";
import Link from "next/link";
import { Reveal } from "@/components/motion/Reveal";
import { FullBleedSection } from "@/components/enterprise/FullBleedSection";
import { alliancePartners } from "@/lib/alliances";
import { bg } from "@/lib/visuals";

export const metadata: Metadata = {
  title: "Partners",
  description:
    "USTechie alliance ecosystem—hyperscalers, ISVs, and security leaders—to accelerate outcomes without vendor lock-in.",
};

const principles = [
  {
    title: "Architectural independence",
    body: "We maintain certifications and delivery playbooks across AWS, Azure, and Google Cloud so recommendations follow your constraints—not a quota.",
  },
  {
    title: "Joint go-to-market where it helps",
    body: "Structured programs with software vendors when they shorten time-to-value; always with transparent commercial terms for clients.",
  },
  {
    title: "Security-first partnerships",
    body: "Deep relationships with identity, CNAPP, SIEM, and observability leaders so controls land in engineering workflows, not shelfware.",
  },
];

export default function PartnersPage() {
  return (
    <div className="bg-lp-void">
      <FullBleedSection
        imageSrc={bg.glassOffice}
        imageAlt="Open office with glass walls and collaborative workspace"
        overlayStrength={74}
      >
        <p className="text-xs font-semibold uppercase tracking-[0.22em] text-white/80">Partners</p>
        <h1 className="mt-4 max-w-4xl font-display text-4xl font-semibold leading-tight text-white sm:text-5xl lg:text-6xl">
          An ecosystem engineered for optionality
        </h1>
        <p className="mt-6 max-w-2xl text-lg text-white/85">
          Hyperscalers, data platforms, security leaders, and enterprise software vendors—composed into
          architectures your CIO and CISO can defend, with commercial clarity for procurement and finance.
        </p>
      </FullBleedSection>

      <section className="border-b border-neutral-200 bg-white py-16 lg:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl">
            <h2 className="font-display text-2xl font-semibold text-neutral-900 sm:text-3xl">How we work with alliances</h2>
            <p className="mt-4 text-lg text-neutral-600">
              USTechie invests continuously in certifications, specialized practices, and reusable assets across
              the partner landscape. That depth reduces learning curves on your programs and improves negotiation
              leverage when enterprise agreements are in play.
            </p>
          </div>
          <div className="mt-12 grid gap-8 lg:grid-cols-3">
            {principles.map((p, i) => (
              <Reveal key={p.title} delay={i * 0.05}>
                <div className="h-full border border-neutral-200 bg-neutral-50 p-6">
                  <h3 className="font-display text-lg font-semibold text-neutral-900">{p.title}</h3>
                  <p className="mt-3 text-sm leading-relaxed text-neutral-600">{p.body}</p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <section className="bg-neutral-50 py-16 lg:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <h2 className="font-display text-2xl font-semibold text-neutral-900">Alliance & technology names</h2>
          <p className="mt-3 max-w-2xl text-neutral-600">
            Representative of breadth—not an exhaustive list of every OEM relationship. Your account team can
            share the latest certification matrix and partner scorecards.
          </p>
          <div className="mt-10 flex flex-wrap gap-x-6 gap-y-3">
            {alliancePartners.map((name) => (
              <span key={name} className="text-sm font-semibold text-lp-navy">
                {name}
              </span>
            ))}
          </div>
          <Link href="/technologies" className="mt-12 inline-flex text-sm font-semibold text-lp-navy hover:text-lp-accent">
            Explore technology depth by domain →
          </Link>
        </div>
      </section>

      <FullBleedSection
        imageSrc={bg.handshakeAbstract}
        imageAlt="Team collaboration representing partnership and delivery"
        overlayStrength={72}
      >
        <h2 className="max-w-3xl font-display text-3xl font-semibold text-white sm:text-4xl">
          Co-innovate on your next platform wave
        </h2>
        <p className="mt-4 max-w-2xl text-lg text-white/80">
          Joint business cases, funded proofs of concept, and migration factories—structured so benefits accrue
          to your P&amp;L, not only to vendor milestones.
        </p>
        <Link href="/contact" className="mt-8 inline-flex border border-white px-8 py-3 text-sm font-semibold text-white hover:bg-white/10">
          Speak with alliances leadership
        </Link>
      </FullBleedSection>
    </div>
  );
}
