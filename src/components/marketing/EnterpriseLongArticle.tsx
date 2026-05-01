import type { ReactNode } from "react";
import Link from "next/link";
import { Reveal } from "@/components/motion/Reveal";

export type LongArticleSection = {
  heading: string;
  paragraphs: string[];
};

export type RelatedLink = { href: string; label: string };

type Props = {
  eyebrow: string;
  title: string;
  subtitle: string;
  sections: LongArticleSection[];
  highlights?: { title: string; body: string }[];
  stats?: { value: string; label: string }[];
  relatedLinks?: RelatedLink[];
  primaryCta?: { href: string; label: string };
  secondaryCta?: { href: string; label: string };
  /** Renders after the stats band (e.g. platform grid) — optional. */
  belowStats?: ReactNode;
};

export function EnterpriseLongArticle({
  eyebrow,
  title,
  subtitle,
  sections,
  highlights,
  stats,
  relatedLinks,
  primaryCta,
  secondaryCta,
  belowStats,
}: Props) {
  return (
    <div className="bg-lp-void">
      <header className="border-b border-neutral-200 bg-white">
        <div className="mx-auto max-w-4xl px-4 py-16 sm:px-6 lg:px-8 lg:py-24">
          <Reveal>
            <p className="text-xs font-semibold uppercase tracking-[0.2em] text-lp-navy">{eyebrow}</p>
            <h1 className="mt-4 font-display text-4xl font-semibold leading-tight tracking-tight text-neutral-900 sm:text-5xl">
              {title}
            </h1>
            <p className="mt-6 text-lg leading-relaxed text-neutral-600">{subtitle}</p>
            {(primaryCta || secondaryCta) && (
              <div className="mt-10 flex flex-wrap gap-4">
                {primaryCta && (
                  <Link
                    href={primaryCta.href}
                    className="inline-flex min-h-[48px] items-center justify-center bg-lp-navy px-8 text-sm font-semibold text-white transition hover:bg-lp-sky"
                  >
                    {primaryCta.label}
                  </Link>
                )}
                {secondaryCta && (
                  <Link
                    href={secondaryCta.href}
                    className="inline-flex min-h-[48px] items-center justify-center border border-neutral-300 bg-white px-8 text-sm font-semibold text-neutral-900 transition hover:border-lp-navy"
                  >
                    {secondaryCta.label}
                  </Link>
                )}
              </div>
            )}
          </Reveal>
        </div>
      </header>

      {stats && stats.length > 0 && (
        <section className="border-b border-neutral-200 bg-neutral-900 py-12 text-white lg:py-16">
          <div className="mx-auto grid max-w-7xl gap-8 px-4 sm:grid-cols-2 sm:px-6 lg:grid-cols-4 lg:px-8">
            {stats.map((s, i) => (
              <Reveal key={s.label} delay={i * 0.05}>
                <div>
                  <p className="font-display text-3xl font-semibold text-white sm:text-4xl">{s.value}</p>
                  <p className="mt-2 text-sm text-white/70">{s.label}</p>
                </div>
              </Reveal>
            ))}
          </div>
        </section>
      )}

      {belowStats}

      <div className="mx-auto max-w-4xl bg-white px-4 py-16 sm:px-6 lg:px-8 lg:py-24">
        {sections.map((sec, i) => (
          <Reveal key={sec.heading} delay={i * 0.02}>
            <section className="mb-14 border-b border-neutral-100 pb-14 last:mb-0 last:border-0 last:pb-0">
              <h2 className="font-display text-2xl font-semibold text-neutral-900">{sec.heading}</h2>
              <div className="mt-5 space-y-4 text-base leading-relaxed text-neutral-600">
                {sec.paragraphs.map((p, j) => (
                  <p key={j}>{p}</p>
                ))}
              </div>
            </section>
          </Reveal>
        ))}

        {highlights && highlights.length > 0 && (
          <Reveal>
            <div className="mt-6 grid gap-6 sm:grid-cols-2">
              {highlights.map((h) => (
                <div key={h.title} className="border border-neutral-200 bg-neutral-50 p-6">
                  <h3 className="font-display text-lg font-semibold text-neutral-900">{h.title}</h3>
                  <p className="mt-3 text-sm leading-relaxed text-neutral-600">{h.body}</p>
                </div>
              ))}
            </div>
          </Reveal>
        )}

        {relatedLinks && relatedLinks.length > 0 && (
          <Reveal>
            <div className="mt-16 border border-neutral-200 bg-neutral-50 p-8">
              <h3 className="font-display text-lg font-semibold text-neutral-900">Related</h3>
              <ul className="mt-4 grid gap-2 sm:grid-cols-2">
                {relatedLinks.map((l) => (
                  <li key={l.href}>
                    <Link href={l.href} className="text-sm font-semibold text-lp-navy hover:text-lp-accent">
                      {l.label} →
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          </Reveal>
        )}
      </div>
    </div>
  );
}
