import type { Metadata } from "next";
import { ContactForm } from "@/components/contact/ContactForm";
import { Reveal } from "@/components/motion/Reveal";

export const metadata: Metadata = {
  title: "Contact",
  description: "Reach USTechie for briefings, RFPs, and partnership inquiries.",
};

export default function ContactPage() {
  return (
    <div className="bg-lp-void">
      <section className="border-b border-lp-border bg-lp-surface">
        <div className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8 lg:py-20">
          <Reveal>
            <p className="text-xs font-semibold uppercase tracking-[0.2em] text-lp-accent">Contact</p>
            <h1 className="mt-4 max-w-2xl font-display text-4xl font-semibold tracking-tight text-lp-navy sm:text-5xl">
              Tell us what you are trying to change
            </h1>
            <p className="mt-4 max-w-xl text-lg text-lp-muted">
              A partner will respond within two business days. For active client escalations, use your
              established channel.
            </p>
          </Reveal>
        </div>
      </section>

      <ContactForm />
    </div>
  );
}
