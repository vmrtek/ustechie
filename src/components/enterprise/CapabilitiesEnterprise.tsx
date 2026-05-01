import Link from "next/link";

const capabilities = [
  {
    title: "Cloud & platform engineering",
    lead: "Design and operate cloud-native platforms for scale and resilience.",
    outcomes: "Lower operational risk, predictable releases, and unit economics finance can defend.",
    bullets: ["Multi-cloud architecture", "Platform engineering", "Reliability engineering (SRE)"],
  },
  {
    title: "Data & AI",
    lead: "Turn fragmented data into decision intelligence.",
    outcomes: "Faster decisions, governed AI in production, and measurable ROI on analytics investments.",
    bullets: ["Data platforms (lakehouse, pipelines)", "AI / ML systems", "Real-time analytics"],
  },
  {
    title: "Cybersecurity",
    lead: "Secure systems without slowing innovation.",
    outcomes: "Fewer material incidents, audit-ready evidence, and security embedded in delivery—not bolted on.",
    bullets: ["Zero Trust architecture", "Threat detection & response", "Compliance & governance"],
  },
  {
    title: "Product & experience engineering",
    lead: "Build digital products that perform at scale.",
    outcomes: "Revenue resilience, lower cost-to-serve, and experiences that hold up under peak demand.",
    bullets: ["Scalable architectures", "API ecosystems", "UX and performance engineering"],
  },
];

const hrefFor = (title: string) => {
  if (title.startsWith("Cloud")) return "/capabilities/cloud-platform";
  if (title.startsWith("Data")) return "/capabilities/data-ai";
  if (title.startsWith("Cyber")) return "/capabilities/cybersecurity";
  return "/capabilities/product-experience";
};

export function CapabilitiesEnterprise() {
  return (
    <section className="border-t border-neutral-200 bg-white py-20 lg:py-28">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="max-w-3xl">
          <p className="text-xs font-semibold uppercase tracking-[0.2em] text-lp-navy">What we do</p>
          <h2 className="mt-3 font-display text-3xl font-semibold tracking-tight text-neutral-900 sm:text-4xl">
            Capabilities that bridge strategy and run-state
          </h2>
          <p className="mt-4 text-lg text-neutral-600">
            Each practice is led at managing-director level with engineering depth beneath it—so CIOs and
            boards get accountability, not activity.
          </p>
        </div>
        <div className="mt-14 grid gap-8 lg:grid-cols-2">
          {capabilities.map((c) => (
            <article
              key={c.title}
              className="flex flex-col border border-neutral-200 bg-neutral-50/80 p-8 lg:p-10"
            >
              <h3 className="font-display text-xl font-semibold text-neutral-900">{c.title}</h3>
              <p className="mt-3 text-base font-medium text-neutral-800">{c.lead}</p>
              <p className="mt-4 text-sm leading-relaxed text-neutral-600">{c.outcomes}</p>
              <ul className="mt-6 space-y-2 border-t border-neutral-200 pt-6 text-sm text-neutral-700">
                {c.bullets.map((b) => (
                  <li key={b} className="flex gap-2">
                    <span className="mt-2 h-1 w-1 shrink-0 rounded-full bg-lp-accent" aria-hidden />
                    {b}
                  </li>
                ))}
              </ul>
              <Link
                href={hrefFor(c.title)}
                className="mt-8 inline-flex text-sm font-semibold text-lp-navy hover:text-lp-accent"
              >
                View capability detail →
              </Link>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
