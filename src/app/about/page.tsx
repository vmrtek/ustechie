import type { Metadata } from "next";
import Link from "next/link";
import { GlobalDeliveryBand } from "@/components/enterprise/GlobalDeliveryBand";
import { Reveal } from "@/components/motion/Reveal";

export const metadata: Metadata = {
  title: "About",
  description:
    "Global technology consulting firm—leadership, values, delivery model, and scale trusted by enterprises and governments.",
};

const leaders = [
  {
    name: "Amelia Roth",
    title: "Chief Executive Officer",
    bio: "Former CTO of a Fortune 50 bank; leads firm strategy and executive client relationships.",
  },
  {
    name: "David Mensah",
    title: "President & COO",
    bio: "Scaled delivery centers across three continents; obsessed with predictability and craft.",
  },
  {
    name: "Priya Nandakumar",
    title: "Chief Technology Officer",
    bio: "Architect of our platform engineering methodology; publishes on reliability and AI safety.",
  },
];

const values = [
  {
    title: "Legitimacy over theater",
    body: "We earn trust through transparent tradeoffs, documented assumptions, and accountable delivery—not buzzwords.",
  },
  {
    title: "Partnership, not staff aug",
    body: "We embed with your teams, transfer skills, and leave playbooks that survive our exit.",
  },
  {
    title: "Global delivery, local context",
    body: "Hybrid pods pair onshore leadership with high-trust engineering centers worldwide.",
  },
];

export default function AboutPage() {
  return (
    <div className="bg-lp-void">
      <section className="border-b border-lp-border bg-lp-surface">
        <div className="mx-auto max-w-7xl px-4 py-20 sm:px-6 lg:px-8 lg:py-28">
          <Reveal>
            <p className="text-xs font-semibold uppercase tracking-[0.2em] text-lp-accent">About</p>
            <h1 className="mt-4 max-w-3xl font-display text-4xl font-semibold tracking-tight text-lp-navy sm:text-5xl">
              Built for the decade of compound technical debt
            </h1>
            <p className="mt-6 max-w-2xl text-lg text-lp-muted">
              USTechie was founded on a simple premise: enterprises deserve advisors who can still read a
              packet capture, refactor a service, and explain the capex impact in the same meeting. Today
              we are more than four thousand practitioners advising and building alongside clients in the
              Americas, Europe, and Asia-Pacific.
            </p>
          </Reveal>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8 lg:py-24">
        <div className="grid gap-10 lg:grid-cols-2 lg:gap-16">
          <Reveal>
            <h2 className="font-display text-2xl font-semibold text-lp-navy sm:text-3xl">Our model</h2>
            <p className="mt-4 text-lp-muted">
              We organize around outcomes—revenue resilience, cost of change, risk reduction—not around
              vendor SKUs. Each program is led by a managing director accountable to an executive sponsor,
              supported by a blended pod of strategists, engineers, designers, and change experts.
            </p>
            <p className="mt-4 text-lp-muted">
              Our alliances with hyperscalers and independent software vendors are deep but non-exclusive:
              we recommend what fits your constraints, not what fills a quota.
            </p>
          </Reveal>
          <Reveal delay={0.08}>
            <div className="rounded-3xl border border-lp-border bg-lp-surface p-8 shadow-sm">
              <dl className="grid grid-cols-2 gap-6">
                <div>
                  <dt className="text-xs font-semibold uppercase tracking-wider text-lp-muted">
                    Founded
                  </dt>
                  <dd className="mt-2 font-display text-3xl font-semibold text-lp-navy">2009</dd>
                </div>
                <div>
                  <dt className="text-xs font-semibold uppercase tracking-wider text-lp-muted">
                    Practitioners
                  </dt>
                  <dd className="mt-2 font-display text-3xl font-semibold text-lp-navy">4,100+</dd>
                </div>
                <div>
                  <dt className="text-xs font-semibold uppercase tracking-wider text-lp-muted">Offices</dt>
                  <dd className="mt-2 font-display text-3xl font-semibold text-lp-navy">27</dd>
                </div>
                <div>
                  <dt className="text-xs font-semibold uppercase tracking-wider text-lp-muted">
                    Certifications
                  </dt>
                  <dd className="mt-2 font-display text-3xl font-semibold text-lp-navy">12k+</dd>
                </div>
              </dl>
            </div>
          </Reveal>
        </div>
      </section>

      <section className="border-t border-lp-border bg-lp-navy py-16 text-white lg:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <Reveal>
            <h2 className="font-display text-3xl font-semibold">Values</h2>
          </Reveal>
          <div className="mt-10 grid gap-6 md:grid-cols-3">
            {values.map((v, i) => (
              <Reveal key={v.title} delay={i * 0.06}>
                <div className="h-full rounded-2xl border border-white/10 bg-white/5 p-6 backdrop-blur">
                  <h3 className="font-display text-lg font-semibold text-white">{v.title}</h3>
                  <p className="mt-3 text-sm leading-relaxed text-white/70">{v.body}</p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <GlobalDeliveryBand />

      <section id="leadership" className="scroll-mt-28 mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8 lg:py-24">
        <Reveal>
          <h2 className="font-display text-3xl font-semibold text-lp-navy">Leadership</h2>
          <p className="mt-3 max-w-2xl text-lp-muted">
            A small subset of our executive committee—reach out via your account lead to connect with
            practice leads.
          </p>
          <p className="mt-4">
            <Link href="/leadership" className="text-sm font-semibold text-lp-sky hover:text-lp-accent">
              Full leadership overview →
            </Link>
          </p>
        </Reveal>
        <div className="mt-10 grid gap-6 lg:grid-cols-3">
          {leaders.map((l, i) => (
            <Reveal key={l.name} delay={i * 0.06}>
              <div className="rounded-2xl border border-lp-border bg-lp-surface p-6 shadow-sm">
                <div className="flex h-14 w-14 items-center justify-center rounded-full bg-lp-navy font-display text-lg font-bold text-white">
                  {l.name
                    .split(" ")
                    .map((n) => n[0])
                    .join("")}
                </div>
                <h3 className="mt-4 font-display text-lg font-semibold text-lp-navy">{l.name}</h3>
                <p className="text-sm text-lp-accent">{l.title}</p>
                <p className="mt-3 text-sm text-lp-muted">{l.bio}</p>
              </div>
            </Reveal>
          ))}
        </div>
        <Reveal>
          <div className="mt-12 text-center">
            <Link href="/contact" className="text-sm font-semibold text-lp-sky hover:text-lp-accent">
              Media & speaking inquiries →
            </Link>
          </div>
        </Reveal>
      </section>
    </div>
  );
}
