import type { Metadata } from "next";
import Link from "next/link";
import { Reveal } from "@/components/motion/Reveal";

export const metadata: Metadata = {
  title: "Careers",
  description:
    "Join USTechie—hybrid roles across cloud, data, AI, security, and experience practices worldwide.",
};

const openings = [
  {
    title: "Principal Cloud Architect",
    location: "New York · London · Remote (US)",
    team: "Cloud & platform",
  },
  {
    title: "Senior ML Engineer — Generative AI",
    location: "San Francisco · Toronto",
    team: "Data & AI",
  },
  {
    title: "Managing Director, Financial Services",
    location: "Singapore · Hong Kong",
    team: "Industries",
  },
  {
    title: "Product Designer, Design Systems",
    location: "Berlin · Remote (EU)",
    team: "Customer experience",
  },
  {
    title: "Detection Engineer",
    location: "Washington DC · Remote (US)",
    team: "Cybersecurity",
  },
];

const benefits = [
  "Learning stipend and conference budget",
  "Sabbatical after six years of service",
  "Inclusive parental leave globally",
  "Mental health coverage without stigma",
  "Employee resource groups with executive sponsors",
];

export default function CareersPage() {
  return (
    <div className="bg-lp-void">
      <section className="relative overflow-hidden border-b border-lp-border bg-lp-surface">
        <div className="pointer-events-none absolute inset-0 mesh-gradient" />
        <div className="relative mx-auto max-w-7xl px-4 py-20 sm:px-6 lg:px-8 lg:py-28">
          <Reveal>
            <p className="text-xs font-semibold uppercase tracking-[0.2em] text-lp-accent">Careers</p>
            <h1 className="mt-4 max-w-3xl font-display text-4xl font-semibold tracking-tight text-lp-navy sm:text-5xl">
              Do the best work of your career—with people who raise the bar
            </h1>
            <p className="mt-6 max-w-2xl text-lg text-lp-muted">
              We hire for craft, curiosity, and judgment. You will work across industries, learn from
              peers who have operated at scale, and own outcomes—not tickets.
            </p>
          </Reveal>
          <div className="mt-10 flex flex-wrap gap-3">
            <Link
              href="/contact"
              className="rounded-full bg-lp-accent px-6 py-3 text-sm font-semibold text-white shadow-md hover:bg-lp-accent-strong"
            >
              Talent community
            </Link>
            <a
              href="#open-roles"
              className="rounded-full border-2 border-lp-navy px-6 py-3 text-sm font-semibold text-lp-navy hover:border-lp-accent hover:text-lp-accent"
            >
              See open roles
            </a>
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8 lg:py-20">
        <Reveal>
          <h2 className="font-display text-2xl font-semibold text-lp-navy">Life at USTechie</h2>
          <p className="mt-3 max-w-2xl text-lp-muted">
            Hybrid-by-design: meaningful in-person weeks for synthesis, deep focus time protected on
            calendars, and tooling that does not fight you.
          </p>
        </Reveal>
        <ul className="mt-8 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
          {benefits.map((b, i) => (
            <Reveal key={b} delay={i * 0.04}>
              <li className="rounded-xl border border-lp-border bg-lp-surface px-4 py-3 text-sm text-lp-text shadow-sm">
                {b}
              </li>
            </Reveal>
          ))}
        </ul>
      </section>

      <section id="open-roles" className="scroll-mt-28 border-t border-white/10 bg-lp-navy py-16 text-white lg:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <Reveal>
            <h2 className="font-display text-3xl font-semibold">Open roles</h2>
            <p className="mt-2 text-white/70">
              Roles update weekly. Don&apos;t see a fit? Our talent team reviews general applications
              monthly.
            </p>
          </Reveal>
          <div className="mt-10 divide-y divide-white/10 rounded-2xl border border-white/10 bg-white/5 backdrop-blur">
            {openings.map((job, i) => (
              <Reveal key={job.title} delay={i * 0.03}>
                <Link
                  href="/contact"
                  className="flex flex-col gap-1 px-6 py-5 transition hover:bg-white/10 sm:flex-row sm:items-center sm:justify-between"
                >
                  <div>
                    <p className="font-display text-lg font-semibold text-white">{job.title}</p>
                    <p className="text-sm text-white/65">{job.location}</p>
                  </div>
                  <span className="text-xs font-semibold uppercase tracking-wider text-lp-accent">
                    {job.team}
                  </span>
                </Link>
              </Reveal>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
