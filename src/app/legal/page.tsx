import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: "Legal",
  description: "Privacy policy, terms of use, and cookie notice for USTechie.",
};

const policies = [
  {
    href: "/legal/privacy",
    title: "Privacy policy",
    summary:
      "Collection, use, disclosure, and protection of personal information across websites, marketing, events, and services—with international transfer and rights frameworks summarized for procurement reviews.",
  },
  {
    href: "/legal/terms",
    title: "Terms of use",
    summary:
      "Terms governing access to USTechie public websites, intellectual property, acceptable use, disclaimers, limitation of liability, and governing law.",
  },
  {
    href: "/legal/cookies",
    title: "Cookie notice",
    summary:
      "Categories of cookies and similar technologies, retention, choices, and how to contact us regarding tracking preferences.",
  },
];

export default function LegalHubPage() {
  return (
    <div className="min-h-[60vh] bg-white">
      <div className="mx-auto max-w-4xl px-4 py-16 sm:px-6 lg:px-8 lg:py-24">
        <p className="text-xs font-semibold uppercase tracking-[0.2em] text-lp-navy">Legal</p>
        <h1 className="mt-3 font-display text-3xl font-semibold text-neutral-900">Policies & notices</h1>
        <p className="mt-4 text-neutral-600">
          Each topic below opens a dedicated page with full policy text suitable for information security and
          legal review. For executed engagements, your master services agreement and data processing addendum
          take precedence where they differ.
        </p>

        <ul className="mt-14 space-y-6">
          {policies.map((p) => (
            <li key={p.href} className="border border-neutral-200 bg-neutral-50 p-8 transition hover:border-lp-navy">
              <Link href={p.href} className="group block">
                <h2 className="font-display text-xl font-semibold text-neutral-900 group-hover:text-lp-accent">
                  {p.title} →
                </h2>
                <p className="mt-3 text-sm leading-relaxed text-neutral-600">{p.summary}</p>
              </Link>
            </li>
          ))}
        </ul>

        <p className="mt-14 text-sm text-neutral-500">
          <Link href="/contact" className="font-medium text-lp-navy hover:underline">
            Contact us
          </Link>{" "}
          for legal or compliance correspondence.
        </p>
      </div>
    </div>
  );
}
