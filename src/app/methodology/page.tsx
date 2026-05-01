import type { Metadata } from "next";
import Link from "next/link";
import { Reveal } from "@/components/motion/Reveal";
import { FullBleedSection } from "@/components/enterprise/FullBleedSection";
import { bg } from "@/lib/visuals";

export const metadata: Metadata = {
  title: "Methodology",
  description:
    "USTechie delivery methodology—governance, architecture rituals, engineering excellence, and run-state operations for global programs.",
};

const phases = [
  {
    name: "Discover",
    summary: "Align business outcomes, risk appetite, and technical reality before scope hardens.",
    activities: [
      "Executive workshops with measurable decision criteria",
      "Current-state architecture and dependency mapping",
      "Regulatory and security constraint register",
      "Economic model for TCO and benefit tracking",
    ],
  },
  {
    name: "Architect",
    summary: "Produce a future-state blueprint that procurement, risk, and engineering can sign together.",
    activities: [
      "Reference architectures with control mapping",
      "Sequenced migration or build waves with cutover criteria",
      "Non-functional requirements tied to SLOs",
      "Vendor-neutral options where competition improves outcomes",
    ],
  },
  {
    name: "Build",
    summary: "Engineer with integrated security, FinOps, and change leadership—no black-box phases.",
    activities: [
      "Integrated pods across US and EU time zones",
      "Automated testing, progressive delivery, and feature flags where appropriate",
      "Continuous compliance evidence and architecture decision records",
      "Transparent burn-rate and milestone reporting",
    ],
  },
  {
    name: "Operate",
    summary: "Transition to SRE-led operations with knowledge transfer and measurable reliability.",
    activities: [
      "Runbooks, incident command, and error-budget governance",
      "Optimization backlog tied to customer and cost metrics",
      "Skills transfer and certification paths for your teams",
      "Exit criteria that do not leave you dependent on augmentation",
    ],
  },
];

const rituals = [
  "Weekly steering with transparent RAG status on scope, risk, and economics",
  "Architecture review board with written decisions and traceability to requirements",
  "Security champions embedded in delivery squads—not parallel waterfall security",
  "FinOps checkpoints at each release wave tied to forecast vs. actual",
  "Post-incident learning shared with executives when severity thresholds are crossed",
];

export default function MethodologyPage() {
  return (
    <div className="bg-lp-void">
      <FullBleedSection
        imageSrc={bg.meetingWide}
        imageAlt="Executive strategy meeting with presentation display"
        overlayStrength={76}
      >
        <p className="text-xs font-semibold uppercase tracking-[0.22em] text-white/80">Methodology</p>
        <h1 className="mt-4 max-w-4xl font-display text-4xl font-semibold leading-tight text-white sm:text-5xl lg:text-6xl">
          Delivery discipline you can inspect
        </h1>
        <p className="mt-6 max-w-2xl text-lg text-white/85">
          Global programs fail in the seams between strategy decks and production tickets. USTechie&apos;s
          methodology keeps accountability, architecture, and economics visible from kickoff through
          run-state.
        </p>
      </FullBleedSection>

      <section className="border-b border-neutral-200 bg-white py-16 lg:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl">
            <h2 className="font-display text-2xl font-semibold text-neutral-900 sm:text-3xl">Operating cadence</h2>
            <p className="mt-4 text-lg text-neutral-600">
              The rituals below are non-negotiable on large programs. They create a paper trail boards and
              regulators expect—without drowning teams in ceremony.
            </p>
          </div>
          <ul className="mt-10 max-w-4xl space-y-3 text-neutral-800">
            {rituals.map((r) => (
              <li key={r} className="flex gap-3 border-l-2 border-lp-navy pl-4 text-sm leading-relaxed sm:text-base">
                {r}
              </li>
            ))}
          </ul>
        </div>
      </section>

      <div className="mx-auto max-w-7xl space-y-12 px-4 py-16 sm:px-6 lg:space-y-16 lg:px-8 lg:py-24">
        {phases.map((p, i) => (
          <Reveal key={p.name} delay={i * 0.04}>
            <article className="border border-neutral-200 bg-white p-8 lg:p-10">
              <div className="flex flex-wrap items-baseline gap-3">
                <span className="font-display text-sm font-bold text-lp-accent">{String(i + 1).padStart(2, "0")}</span>
                <h2 className="font-display text-2xl font-semibold text-neutral-900">{p.name}</h2>
              </div>
              <p className="mt-3 text-lg text-neutral-700">{p.summary}</p>
              <ul className="mt-6 grid gap-3 sm:grid-cols-2">
                {p.activities.map((a) => (
                  <li key={a} className="flex gap-2 text-sm text-neutral-600">
                    <span className="mt-2 h-1 w-1 shrink-0 rounded-full bg-lp-navy" aria-hidden />
                    {a}
                  </li>
                ))}
              </ul>
            </article>
          </Reveal>
        ))}
      </div>

      <section className="border-t border-neutral-200 bg-neutral-50 py-16 lg:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <h2 className="font-display text-2xl font-semibold text-neutral-900">Global delivery model</h2>
          <p className="mt-4 max-w-3xl text-neutral-600">
            Onshore partners own architecture decisions, security exceptions, and executive communication.
            Distributed engineering centers provide scale and follow-the-sun coverage. The model is tuned
            per client—for example, higher onshore ratios for highly regulated workloads, or blended pods for
            product engineering at velocity.
          </p>
          <Link href="/global-delivery" className="mt-8 inline-flex text-sm font-semibold text-lp-navy hover:text-lp-accent">
            Read more on global delivery →
          </Link>
        </div>
      </section>

      <FullBleedSection imageSrc={bg.nightCity} imageAlt="City lights at night representing global reach" overlayStrength={80}>
        <h2 className="max-w-3xl font-display text-3xl font-semibold text-white sm:text-4xl">
          Bring us a program charter—we will respond with a delivery plan you can audit
        </h2>
        <p className="mt-4 max-w-2xl text-lg text-white/80">
          Including resourcing model, governance calendar, risk register template, and exit criteria for each wave.
        </p>
        <Link href="/contact" className="mt-8 inline-flex bg-white px-8 py-3 text-sm font-semibold text-neutral-900 hover:bg-neutral-200">
          Request a methodology walkthrough
        </Link>
      </FullBleedSection>
    </div>
  );
}
