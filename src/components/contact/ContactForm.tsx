"use client";

import { useState } from "react";
import { Reveal } from "@/components/motion/Reveal";
import { site } from "@/lib/site-config";

const inputClass =
  "mt-2 w-full rounded-xl border border-lp-border bg-white px-4 py-3 text-lp-text outline-none transition focus:border-lp-accent focus:ring-2 focus:ring-lp-accent/25";

export function ContactForm() {
  const [sent, setSent] = useState(false);

  function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setSent(true);
  }

  return (
    <div className="mx-auto grid max-w-7xl gap-12 px-4 py-14 sm:px-6 lg:grid-cols-12 lg:px-8 lg:py-20">
      <div className="lg:col-span-5">
        <Reveal>
          <div className="rounded-3xl border border-lp-border bg-lp-surface p-8 shadow-sm">
            <h2 className="font-display text-lg font-semibold text-lp-navy">Direct lines</h2>
            <dl className="mt-6 space-y-4 text-sm">
              <div>
                <dt className="text-lp-muted">Email</dt>
                <dd className="mt-1">
                  <a
                    href={`mailto:${site.email}`}
                    className="font-medium text-lp-accent hover:text-lp-accent-strong"
                  >
                    {site.email}
                  </a>
                </dd>
              </div>
              <div>
                <dt className="text-lp-muted">Phone</dt>
                <dd className="mt-1 text-lp-navy">{site.phone}</dd>
              </div>
              <div>
                <dt className="text-lp-muted">Headquarters</dt>
                <dd className="mt-1 text-lp-text">{site.address}</dd>
              </div>
            </dl>
          </div>
        </Reveal>
      </div>

      <div className="lg:col-span-7">
        <Reveal delay={0.06}>
          <form
            onSubmit={handleSubmit}
            className="rounded-3xl border border-lp-border bg-lp-surface p-8 shadow-sm sm:p-10"
          >
            {sent ? (
              <p className="text-lg text-lp-navy">
                Thank you. We have received your note and will be in touch shortly.
              </p>
            ) : (
              <>
                <div className="grid gap-5 sm:grid-cols-2">
                  <label className="block text-sm">
                    <span className="text-lp-muted">First name</span>
                    <input required name="firstName" className={inputClass} />
                  </label>
                  <label className="block text-sm">
                    <span className="text-lp-muted">Last name</span>
                    <input required name="lastName" className={inputClass} />
                  </label>
                </div>
                <label className="mt-5 block text-sm">
                  <span className="text-lp-muted">Work email</span>
                  <input required type="email" name="email" className={inputClass} />
                </label>
                <label className="mt-5 block text-sm">
                  <span className="text-lp-muted">Company</span>
                  <input required name="company" className={inputClass} />
                </label>
                <label className="mt-5 block text-sm">
                  <span className="text-lp-muted">How can we help?</span>
                  <textarea required name="message" rows={5} className={inputClass} />
                </label>
                <button
                  type="submit"
                  className="mt-8 w-full rounded-full bg-lp-accent py-3 text-sm font-semibold text-white transition hover:bg-lp-accent-strong sm:w-auto sm:px-10"
                >
                  Submit
                </button>
                <p id="privacy" className="mt-6 scroll-mt-28 text-xs text-lp-muted">
                  By submitting, you agree to our processing of information under applicable privacy laws.
                  We never sell personal data. See our{" "}
                  <a href="/legal/privacy" className="font-medium text-lp-navy underline hover:text-lp-accent">
                    privacy policy
                  </a>{" "}
                  and client engagement terms for confidentiality commitments.
                </p>
              </>
            )}
          </form>
        </Reveal>
      </div>
    </div>
  );
}
