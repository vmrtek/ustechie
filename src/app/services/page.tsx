import type { Metadata } from "next";
import Link from "next/link";
import { Reveal } from "@/components/motion/Reveal";

export const metadata: Metadata = {
  title: "Services",
  description:
    "Cloud, data, AI, cybersecurity, and product engineering—from strategy through managed operations—for global enterprises.",
};

const practices = [
  {
    id: "cloud",
    title: "Cloud & platform engineering",
    positioning: "Design and operate cloud-native platforms for scale and resilience.",
    execution:
      "Landing zones, multi-account governance, Kubernetes at scale, developer platforms, and SRE operating models with customer-facing SLOs and error budgets.",
    outcome: "Predictable releases, defensible unit economics, and infrastructure your auditors can trace.",
    bullets: ["Multi-cloud architecture", "Platform engineering", "Reliability engineering (SRE)"],
  },
  {
    id: "data",
    title: "Data & AI",
    positioning: "Turn fragmented data into decision intelligence.",
    execution:
      "Lakehouse platforms, streaming pipelines, governed feature stores, and production ML with evaluation harnesses, lineage, and cost controls tied to business KPIs.",
    outcome: "Faster decisions, compliant AI in production, and measurable return on analytics investments.",
    bullets: ["Data platforms (lakehouse, pipelines)", "AI / ML systems", "Real-time analytics"],
  },
  {
    id: "security",
    title: "Cybersecurity",
    positioning: "Secure systems without slowing innovation.",
    execution:
      "Zero Trust roadmaps, identity modernization, detection engineering, and continuous compliance evidence integrated into CI/CD—not afterthought penetration reports.",
    outcome: "Fewer material incidents, defensible posture for regulators, and security that engineers do not bypass.",
    bullets: ["Zero Trust architecture", "Threat detection & response", "Compliance & governance"],
  },
  {
    id: "product",
    title: "Product & experience engineering",
    positioning: "Build digital products that perform at scale.",
    execution:
      "Service-oriented architectures, API ecosystems, performance engineering, and accessible UX—aligned to revenue, cost-to-serve, and reliability targets.",
    outcome: "Channels that survive peak demand, integrations that reduce manual work, and experiences boards can stand behind.",
    bullets: ["Scalable architectures", "API ecosystems", "UX and performance engineering"],
  },
];

const practiceDeepDive: Record<string, string> = {
  cloud: "/capabilities/cloud-platform",
  data: "/capabilities/data-ai",
  security: "/capabilities/cybersecurity",
  product: "/capabilities/product-experience",
};

const caseStudies = [
  {
    client: "Global financial institution",
    problem: "Payments modernization blocked by latency, audit gaps, and regional divergence.",
    built: "Event-driven core-adjacent services, policy-as-code access, multi-region active-active design.",
    outcome: "60% latency reduction; zero severity-1 incidents at cutover; audit evidence automated monthly.",
    metric: "60%",
    metricLabel: "latency improvement",
  },
  {
    client: "Fortune 100 retailer",
    problem: "Cloud run-rate outpacing revenue; engineering lacked shared cost accountability.",
    built: "FinOps operating model, commitment optimization, golden paths with automated guardrails.",
    outcome: "38% annual cloud spend reduction in two quarters while release frequency increased.",
    metric: "38%",
    metricLabel: "cloud cost reduction",
  },
  {
    client: "Healthcare technology platform",
    problem: "Digital channel reliability ceiling near 3M concurrent users.",
    built: "Resilience redesign, autoscaling tied to SLOs, observability mapped to patient journeys.",
    outcome: "Sustained 10M+ peak users with SLO adherence through seasonal peaks.",
    metric: "10M+",
    metricLabel: "peak users sustained",
  },
];

export default function ServicesPage() {
  return (
    <div className="bg-lp-void">
      <section className="border-b border-neutral-200 bg-white">
        <div className="mx-auto max-w-7xl px-4 py-20 sm:px-6 lg:px-8 lg:py-28">
          <Reveal>
            <p className="text-xs font-semibold uppercase tracking-[0.2em] text-lp-navy">Services</p>
            <h1 className="mt-4 max-w-3xl font-display text-4xl font-semibold tracking-tight text-neutral-900 sm:text-5xl">
              Capabilities for mission-critical transformation
            </h1>
            <p className="mt-6 max-w-2xl text-lg text-neutral-600">
              USTechie delivers at the pace boards expect and the depth CIOs require—architecture, engineering,
              security, and change leadership in one accountable chain.
            </p>
          </Reveal>
        </div>
      </section>

      <section className="mx-auto max-w-7xl space-y-16 px-4 py-20 sm:px-6 lg:space-y-20 lg:px-8 lg:py-28">
        {practices.map((p, i) => (
          <Reveal key={p.id} delay={i * 0.04}>
            <article
              id={p.id}
              className="scroll-mt-28 border border-neutral-200 bg-white p-8 sm:p-10 lg:grid lg:grid-cols-12 lg:gap-12 lg:p-12"
            >
              <div className="lg:col-span-4">
                <h2 className="font-display text-2xl font-semibold text-neutral-900 sm:text-3xl">
                  <Link href={practiceDeepDive[p.id]} className="hover:text-lp-accent">
                    {p.title}
                  </Link>
                </h2>
                <p className="mt-4 text-base font-medium text-neutral-800">{p.positioning}</p>
                <Link
                  href={practiceDeepDive[p.id]}
                  className="mt-3 inline-flex text-sm font-semibold text-lp-navy hover:text-lp-accent"
                >
                  Dedicated capability brief →
                </Link>
              </div>
              <div className="mt-8 space-y-6 lg:col-span-8 lg:mt-0">
                <div>
                  <p className="text-xs font-semibold uppercase tracking-wider text-neutral-500">Execution depth</p>
                  <p className="mt-2 text-sm leading-relaxed text-neutral-600">{p.execution}</p>
                </div>
                <div>
                  <p className="text-xs font-semibold uppercase tracking-wider text-neutral-500">Business outcome</p>
                  <p className="mt-2 text-sm leading-relaxed text-neutral-600">{p.outcome}</p>
                </div>
                <ul className="grid gap-2 sm:grid-cols-3">
                  {p.bullets.map((b) => (
                    <li key={b} className="border border-neutral-200 bg-neutral-50 px-3 py-3 text-sm text-neutral-800">
                      {b}
                    </li>
                  ))}
                </ul>
                <Link href="/contact" className="inline-flex text-sm font-semibold text-lp-navy hover:text-lp-accent">
                  Engage this practice →
                </Link>
              </div>
            </article>
          </Reveal>
        ))}
      </section>

      <section id="work" className="scroll-mt-28 border-t border-neutral-200 bg-neutral-900 py-20 text-white lg:py-28">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <Reveal>
            <p className="text-xs font-semibold uppercase tracking-[0.2em] text-white/60">Case studies</p>
            <h2 className="mt-3 font-display text-3xl font-semibold sm:text-4xl">Selected outcomes</h2>
            <p className="mt-4 max-w-2xl text-white/70">
              Structured as we present to steering committees: context, constraint, delivery, and measured
              results.
            </p>
          </Reveal>
          <div className="mt-14 space-y-10">
            {caseStudies.map((c) => (
              <Reveal key={c.client}>
                <article className="border border-white/10 bg-white/5 p-8 lg:grid lg:grid-cols-12 lg:gap-10 lg:p-10">
                  <div className="lg:col-span-3">
                    <p className="text-xs font-semibold uppercase tracking-wider text-white/50">Client context</p>
                    <p className="mt-2 font-display text-lg font-semibold">{c.client}</p>
                    <div className="mt-8 border-t border-white/10 pt-6">
                      <p className="font-display text-4xl font-semibold text-white">{c.metric}</p>
                      <p className="mt-1 text-xs font-medium uppercase tracking-wider text-white/50">
                        {c.metricLabel}
                      </p>
                    </div>
                  </div>
                  <div className="mt-8 space-y-6 text-sm leading-relaxed text-white/75 lg:col-span-9 lg:mt-0 lg:grid lg:grid-cols-3 lg:gap-8 lg:space-y-0">
                    <div>
                      <p className="text-xs font-semibold uppercase tracking-wider text-white/50">Problem</p>
                      <p className="mt-2">{c.problem}</p>
                    </div>
                    <div>
                      <p className="text-xs font-semibold uppercase tracking-wider text-white/50">What we built</p>
                      <p className="mt-2">{c.built}</p>
                    </div>
                    <div>
                      <p className="text-xs font-semibold uppercase tracking-wider text-white/50">Outcome</p>
                      <p className="mt-2">{c.outcome}</p>
                    </div>
                  </div>
                </article>
              </Reveal>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
