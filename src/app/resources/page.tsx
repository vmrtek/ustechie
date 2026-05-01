import type { Metadata } from "next";
import Link from "next/link";
import { Reveal } from "@/components/motion/Reveal";

export const metadata: Metadata = {
  title: "Resources",
  description:
    "USTechie resource hub—case studies, methodology, trust center, partners, and thought leadership.",
};

const tiles = [
  {
    title: "Case studies",
    desc: "Production outcomes across financial services, retail, healthcare, energy, public sector, and technology.",
    href: "/case-studies",
  },
  {
    title: "Methodology",
    desc: "Discover–Architect–Build–Operate with governance rituals your committees can inspect.",
    href: "/methodology",
  },
  {
    title: "Trust center",
    desc: "Security posture, attestations, responsible disclosure, and engagement confidentiality.",
    href: "/trust",
  },
  {
    title: "Partners",
    desc: "Hyperscaler and ISV ecosystem composed for optionality—not single-vendor lock-in.",
    href: "/partners",
  },
  {
    title: "Technologies",
    desc: "Deep catalog across cloud, data, AI, delivery, observability, integration, and enterprise systems.",
    href: "/technologies",
  },
  {
    title: "Insights",
    desc: "Frameworks and research for CIOs, CISOs, and architecture boards.",
    href: "/insights",
  },
  {
    title: "Services",
    desc: "Capability definitions with execution depth and business outcomes.",
    href: "/services",
  },
  {
    title: "Industries",
    desc: "Sector models with regulatory and domain expertise embedded in delivery.",
    href: "/industries",
  },
];

export default function ResourcesPage() {
  return (
    <div className="min-h-screen bg-white">
      <section className="border-b border-neutral-200 bg-neutral-50 py-16 lg:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <p className="text-xs font-semibold uppercase tracking-[0.2em] text-lp-navy">Resources</p>
          <h1 className="mt-3 font-display text-4xl font-semibold tracking-tight text-neutral-900 sm:text-5xl">
            Everything procurement and technical teams need to start
          </h1>
          <p className="mt-6 max-w-3xl text-lg text-neutral-600">
            Navigate to deep content across case evidence, delivery methodology, alliance ecosystem, security
            posture, and ongoing research. For formal RFP responses and security questionnaires, contact your
            USTechie account team or use the link below.
          </p>
          <Link
            href="/contact"
            className="mt-8 inline-flex bg-lp-navy px-8 py-3 text-sm font-semibold text-white hover:bg-lp-sky"
          >
            Request RFP materials
          </Link>
        </div>
      </section>

      <div className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8 lg:py-24">
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {tiles.map((t, i) => (
            <Reveal key={t.href} delay={i * 0.03}>
              <Link
                href={t.href}
                className="group flex h-full flex-col border border-neutral-200 bg-neutral-50 p-6 transition hover:border-lp-navy hover:bg-white"
              >
                <h2 className="font-display text-lg font-semibold text-neutral-900 group-hover:text-lp-navy">
                  {t.title}
                </h2>
                <p className="mt-3 flex-1 text-sm leading-relaxed text-neutral-600">{t.desc}</p>
                <span className="mt-4 text-sm font-semibold text-lp-navy">Open →</span>
              </Link>
            </Reveal>
          ))}
        </div>
      </div>
    </div>
  );
}
