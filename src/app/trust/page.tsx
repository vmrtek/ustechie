import type { Metadata } from "next";
import Link from "next/link";
import { Reveal } from "@/components/motion/Reveal";
import { FullBleedSection } from "@/components/enterprise/FullBleedSection";
import { bg } from "@/lib/visuals";

export const metadata: Metadata = {
  title: "Trust center",
  description:
    "Security, privacy, and compliance posture for USTechie client engagements—SOC 2, ISO alignment, and responsible disclosure.",
};

const commitments = [
  {
    title: "Information security & privacy",
    body: "USTechie maintains administrative, physical, and technical controls aligned to SOC 2 Trust Services Criteria and ISO/IEC 27001 practices. Client data is processed only as directed under contract; we do not sell personal data.",
  },
  {
    title: "Engagement confidentiality",
    body: "Standard mutual confidentiality terms, need-to-know access models, and secure collaboration workspaces. Dedicated clean rooms available for highly sensitive diligence.",
  },
  {
    title: "Supply chain integrity",
    body: "Laptop and device hardening, MDM enforcement, and software supply chain controls for our delivery toolchain—including signed commits and dependency scanning on reusable assets.",
  },
  {
    title: "Responsible disclosure",
    body: "If you believe you have found a security vulnerability in USTechie-managed infrastructure or this website, contact security@ustechie.com with encrypted details. We commit to timely triage and coordinated disclosure.",
  },
];

export default function TrustPage() {
  return (
    <div className="bg-lp-void">
      <FullBleedSection
        imageSrc={bg.serverHall}
        imageAlt="Data center server rows representing secure infrastructure"
        overlayStrength={82}
      >
        <p className="text-xs font-semibold uppercase tracking-[0.22em] text-white/80">Trust center</p>
        <h1 className="mt-4 max-w-4xl font-display text-4xl font-semibold leading-tight text-white sm:text-5xl lg:text-6xl">
          Security and integrity as table stakes
        </h1>
        <p className="mt-6 max-w-2xl text-lg text-white/85">
          Fortune 500 and government clients require evidence—not marketing claims. This page summarizes how
          USTechie operates; detailed artifacts are shared under NDA during procurement.
        </p>
      </FullBleedSection>

      <section className="border-b border-neutral-200 bg-white py-16 lg:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid gap-10 lg:grid-cols-12">
            <div className="lg:col-span-4">
              <h2 className="font-display text-2xl font-semibold text-neutral-900">Attestations</h2>
              <p className="mt-4 text-sm text-neutral-600">
                Certificates and audit reports are available to clients and prospects under NDA as part of vendor
                risk assessment.
              </p>
            </div>
            <ul className="space-y-4 lg:col-span-8">
              <li className="border border-neutral-200 bg-neutral-50 px-5 py-4 text-sm text-neutral-800">
                <strong className="font-semibold text-neutral-900">SOC 2 Type II</strong> — Security, availability,
                and confidentiality controls for service delivery environments.
              </li>
              <li className="border border-neutral-200 bg-neutral-50 px-5 py-4 text-sm text-neutral-800">
                <strong className="font-semibold text-neutral-900">ISO/IEC 27001</strong> — Information security
                management system aligned to international baseline.
              </li>
              <li className="border border-neutral-200 bg-neutral-50 px-5 py-4 text-sm text-neutral-800">
                <strong className="font-semibold text-neutral-900">HIPAA BAA readiness</strong> — For healthcare
                programs, we execute BAAs where we process PHI on behalf of covered entities.
              </li>
            </ul>
          </div>
        </div>
      </section>

      <div className="mx-auto max-w-7xl space-y-10 px-4 py-16 sm:px-6 lg:px-8 lg:py-24">
        {commitments.map((c, i) => (
          <Reveal key={c.title} delay={i * 0.04}>
            <article className="border border-neutral-200 bg-white p-8 lg:p-10">
              <h2 className="font-display text-xl font-semibold text-neutral-900">{c.title}</h2>
              <p className="mt-4 text-sm leading-relaxed text-neutral-600 sm:text-base">{c.body}</p>
            </article>
          </Reveal>
        ))}
      </div>

      <section className="border-t border-neutral-200 bg-neutral-50 py-14 lg:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <h2 className="font-display text-xl font-semibold text-neutral-900">Policies</h2>
          <p className="mt-3 text-neutral-600">
            Privacy, cookies, and terms for this website and general engagements are published in our legal
            center.
          </p>
          <Link href="/legal" className="mt-6 inline-flex text-sm font-semibold text-lp-navy hover:text-lp-accent">
            View legal policies →
          </Link>
        </div>
      </section>
    </div>
  );
}
