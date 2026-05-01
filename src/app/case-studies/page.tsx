import type { Metadata } from "next";
import Link from "next/link";
import { Reveal } from "@/components/motion/Reveal";
import { FullBleedSection } from "@/components/enterprise/FullBleedSection";
import { bg } from "@/lib/visuals";

export const metadata: Metadata = {
  title: "Case studies",
  description:
    "Selected USTechie programs across financial services, healthcare, retail, energy, and public sector—with measurable outcomes.",
};

const studies = [
  {
    sector: "Financial services",
    title: "Core-adjacent payments modernization",
    client: "Top-20 global bank",
    problem:
      "Batch-oriented reconciliation could not meet real-time settlement windows; audit evidence was manually assembled each month.",
    built: "Streaming pipelines on multi-region Kubernetes, immutable audit logs, policy-as-code for privileged access, and automated failover drills with board reporting.",
    outcomes: [
      "60% reduction in end-to-end transaction latency",
      "Zero severity-1 defects across phased cutover",
      "Monthly compliance packs generated in hours instead of weeks",
    ],
  },
  {
    sector: "Retail & e-commerce",
    title: "Cloud unit economics at scale",
    client: "Fortune 100 omnichannel retailer",
    problem:
      "Cloud spend grew faster than gross margin; engineering lacked shared visibility into workload cost drivers.",
    built: "FinOps operating model, commitment optimization, tagging enforcement, golden-path templates for new services, and executive dashboards tied to unit economics.",
    outcomes: [
      "38% reduction in annualized cloud run-rate within two quarters",
      "Faster release cadence for peak trading events",
      "Single source of truth for finance and engineering leadership",
    ],
  },
  {
    sector: "Healthcare technology",
    title: "Digital front door at national scale",
    client: "National health platform operator",
    problem:
      "Patient-facing channel could not sustain peak enrollment periods without reliability regressions.",
    built: "Resilience redesign, autoscaling tied to journey-level SLOs, chaos experiments in non-prod, and observability mapped to clinical workflows.",
    outcomes: [
      "10M+ concurrent users sustained through seasonal peaks",
      "SLO adherence above target for authentication and scheduling APIs",
      "Reduced mean time to detect critical incidents by half",
    ],
  },
  {
    sector: "Energy & utilities",
    title: "OT/IT segmentation and SOC uplift",
    client: "Integrated utility (generation, transmission, distribution)",
    problem:
      "Regulators required demonstrable segmentation between operational technology and corporate IT with improved detection coverage.",
    built: "Zero trust segmentation design, passive and active monitoring, detection-as-code, and evidence automation aligned to sector frameworks.",
    outcomes: [
      "Audit-ready evidence across 11 critical sites",
      "Mean time to contain high-severity incidents improved materially",
      "Unified runbooks for IT and OT incident command",
    ],
  },
  {
    sector: "Public sector",
    title: "Digital services modernization",
    client: "Large state government agency",
    problem:
      "Legacy citizen portals could not meet accessibility, performance, or security baselines for mandated deadlines.",
    built: "Composable architecture on cloud landing zone, WCAG-aligned design system, continuous accessibility testing in CI, and zero trust access patterns.",
    outcomes: [
      "WCAG 2.1 AA conformance verified by third party",
      "Citizen satisfaction scores up double digits post-launch",
      "Reduced operating cost per digital transaction",
    ],
  },
  {
    sector: "Technology & media",
    title: "Global developer platform reliability",
    client: "B2B SaaS unicorn approaching IPO",
    problem:
      "SLA credits were rising; on-call fatigue threatened roadmap delivery ahead of S-1 readiness.",
    built: "SLO program with error budgets, incident retros tied to product priorities, capacity planning tied to revenue forecasts, and executive reliability reviews.",
    outcomes: [
      "99.95% external API availability over trailing twelve months",
      "Material reduction in customer-impacting incidents",
      "IPO readiness narrative supported by operational metrics",
    ],
  },
];

export default function CaseStudiesPage() {
  return (
    <div className="bg-lp-void">
      <FullBleedSection
        imageSrc={bg.skyline}
        imageAlt="Modern glass office towers at dusk representing global enterprise scale"
        overlayStrength={78}
      >
        <p className="text-xs font-semibold uppercase tracking-[0.22em] text-white/80">Case studies</p>
        <h1 className="mt-4 max-w-4xl font-display text-4xl font-semibold leading-tight tracking-tight text-white sm:text-5xl lg:text-6xl">
          Proof from production—not slide decks
        </h1>
        <p className="mt-6 max-w-2xl text-lg leading-relaxed text-white/85">
          A representative set of programs where we owned architecture, delivery, and run-state outcomes
          alongside CIO, CISO, and CFO stakeholders. Detailed references available under NDA.
        </p>
        <div className="mt-10 flex flex-wrap gap-4">
          <Link
            href="/contact"
            className="inline-flex bg-white px-8 py-3 text-sm font-semibold text-neutral-900 hover:bg-neutral-200"
          >
            Request references
          </Link>
          <Link
            href="/services"
            className="inline-flex border border-white/50 px-8 py-3 text-sm font-semibold text-white hover:bg-white/10"
          >
            View services
          </Link>
        </div>
      </FullBleedSection>

      <section className="border-b border-neutral-200 bg-white py-16 lg:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <p className="max-w-4xl text-lg leading-relaxed text-neutral-600">
            Each engagement below follows the same narrative structure we use in steering committees:{" "}
            <strong className="font-semibold text-neutral-900">context</strong>,{" "}
            <strong className="font-semibold text-neutral-900">constraint</strong>,{" "}
            <strong className="font-semibold text-neutral-900">what we built</strong>, and{" "}
            <strong className="font-semibold text-neutral-900">measured outcomes</strong>. Where numbers are
            shown, they were reviewed with client finance and engineering leadership.
          </p>
        </div>
      </section>

      <div className="mx-auto max-w-7xl space-y-12 px-4 py-16 sm:px-6 lg:space-y-16 lg:px-8 lg:py-24">
        {studies.map((s, i) => (
          <Reveal key={s.title} delay={i * 0.03}>
            <article className="border border-neutral-200 bg-white p-8 shadow-sm lg:p-12">
              <div className="flex flex-wrap items-center gap-3">
                <span className="rounded-sm bg-lp-navy/10 px-2 py-1 text-xs font-semibold uppercase tracking-wider text-lp-navy">
                  {s.sector}
                </span>
              </div>
              <h2 className="mt-4 font-display text-2xl font-semibold text-neutral-900 sm:text-3xl">{s.title}</h2>
              <p className="mt-1 text-sm font-medium text-neutral-500">{s.client}</p>
              <div className="mt-8 grid gap-8 lg:grid-cols-3">
                <div>
                  <p className="text-xs font-semibold uppercase tracking-wider text-neutral-500">Problem</p>
                  <p className="mt-2 text-sm leading-relaxed text-neutral-700">{s.problem}</p>
                </div>
                <div>
                  <p className="text-xs font-semibold uppercase tracking-wider text-neutral-500">What we built</p>
                  <p className="mt-2 text-sm leading-relaxed text-neutral-700">{s.built}</p>
                </div>
                <div>
                  <p className="text-xs font-semibold uppercase tracking-wider text-neutral-500">Outcomes</p>
                  <ul className="mt-2 space-y-2 text-sm font-medium text-neutral-800">
                    {s.outcomes.map((o) => (
                      <li key={o} className="flex gap-2">
                        <span className="mt-2 h-1 w-1 shrink-0 rounded-full bg-lp-accent" aria-hidden />
                        {o}
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            </article>
          </Reveal>
        ))}
      </div>

      <FullBleedSection
        imageSrc={bg.architectureLines}
        imageAlt="Abstract architectural lines suggesting structure and engineering discipline"
        overlayStrength={76}
      >
        <h2 className="max-w-3xl font-display text-3xl font-semibold text-white sm:text-4xl">
          Need a briefing tailored to your architecture board?
        </h2>
        <p className="mt-4 max-w-2xl text-lg text-white/80">
          We will assemble a partner-led session with solution architects who have delivered comparable
          programs—no generic sales narrative.
        </p>
        <Link href="/contact" className="mt-8 inline-flex bg-lp-accent px-8 py-3 text-sm font-semibold text-white hover:bg-lp-accent-strong">
          Schedule a briefing
        </Link>
      </FullBleedSection>
    </div>
  );
}
