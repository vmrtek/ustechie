/** Long-form company pages (leadership, global delivery). */

export type CompanyLongPage = {
  metaTitle: string;
  metaDescription: string;
  eyebrow: string;
  title: string;
  subtitle: string;
  stats: { value: string; label: string }[];
  sections: { heading: string; paragraphs: string[] }[];
  highlights: { title: string; body: string }[];
};

export const leadershipPage: CompanyLongPage = {
  metaTitle: "Leadership",
  metaDescription:
    "Executive committee, governance model, and how USTechie aligns global delivery with client accountability.",
  eyebrow: "Company",
  title: "Leadership accountable to outcomes—not org charts",
  subtitle:
    "USTechie is led by operators who have run engineering, security, and P&L at global scale. Our executive committee sets quality bars, risk appetite, and investment priorities that every client program inherits—so you are not dependent on individual heroics.",
  stats: [
    { value: "MD-led", label: "programs with named executive sponsors" },
    { value: "27", label: "offices across regions" },
    { value: "4,100+", label: "practitioners under unified methodologies" },
    { value: "12k+", label: "professional certifications maintained" },
  ],
  sections: [
    {
      heading: "Governance from the executive committee to your backlog",
      paragraphs: [
        "Major programs receive oversight from practice leaders who can escalate resourcing, methodology exceptions, and risk decisions in days—not procurement cycles. That governance is visible to you through steering forums and written decision logs.",
        "We do not hide junior-heavy staffing behind senior names in proposals. Team composition is reviewed at mobilization and at major phase gates with transparency you can verify.",
      ],
    },
    {
      heading: "Executive committee and functional leadership",
      paragraphs: [
        "Beyond the public-facing executives below, regional managing partners lead Americas, EMEA, and APAC with P&L accountability for quality and client satisfaction—not only revenue.",
        "Chief Technology, Chief Information Security, and Chief People Officers set firm-wide standards for architecture reviews, secure SDLC minimums, and talent progression that affect every engagement.",
      ],
    },
    {
      heading: "Client executive sponsors and escalation",
      paragraphs: [
        "When programs touch board-level risk, we assign partners who have led comparable transformations elsewhere—with authority to bring specialized squads (red team, SRE, data governance) without renegotiating commercial basics.",
        "Escalation paths to the CEO office exist for material incidents, ethics concerns, or strategic misalignment. Those paths are documented in statements of work for enterprise clients.",
      ],
    },
    {
      heading: "Research, alliances, and intellectual property discipline",
      paragraphs: [
        "Our technology labs publish reference architectures and benchmarks under licenses clients can reuse. Alliance relationships with hyperscalers and ISVs are deep but non-exclusive—we do not quota-sell.",
        "IP created on client engagements is assigned per contract; default templates favor client ownership of bespoke work product while allowing USTechie to retain generalized methodologies.",
      ],
    },
    {
      heading: "Ethics, independence, and conflicts",
      paragraphs: [
        "We maintain independence policies for auditors, government integrity rules where we serve public sector clients, and gift/entertainment limits aligned to your procurement standards.",
        "When we detect conflicts of interest between client programs, we disclose and remediate before work begins—not after issues surface in delivery.",
      ],
    },
    {
      heading: "Succession and knowledge continuity",
      paragraphs: [
        "Key person risk is mitigated with documented shadowing, paired leadership on large accounts, and playbooks that survive partner transitions. Your account team maintains continuity maps reviewed quarterly.",
      ],
    },
  ],
  highlights: [
    {
      title: "Amelia Roth — CEO",
      body: "Former CTO of a Fortune 50 bank; sets firm strategy and chairs the executive risk council.",
    },
    {
      title: "David Mensah — President & COO",
      body: "Scaled delivery centers across three continents; owns operational predictability and client satisfaction metrics.",
    },
    {
      title: "Priya Nandakumar — CTO",
      body: "Architect of platform engineering methodology; publishes on reliability and AI safety; sponsors technical standards.",
    },
    {
      title: "Connect",
      body: "For media, speaking, or board-level introductions, route through your account lead or contact@ustechie.com with context—we respond within two business days for qualified inquiries.",
    },
  ],
};

export const globalDeliveryPage: CompanyLongPage = {
  metaTitle: "Global delivery",
  metaDescription:
    "Follow-the-sun model, delivery centers, onshore accountability, and how USTechie blends scale with governance for enterprises and governments.",
  eyebrow: "Company",
  title: "Global delivery: scale without losing the thread",
  subtitle:
    "Clients choose USTechie when programs span continents, regulators, and time zones. Our delivery model pairs onshore accountability for architecture, security, and executive alignment with integrated global teams that improve velocity and economics—without opaque black boxes.",
  stats: [
    { value: "3", label: "major regions with integrated pods" },
    { value: "24/7", label: "coverage for critical run-state programs" },
    { value: "Hybrid", label: "onshore / nearshore / offshore mix per risk tier" },
    { value: "1 chain", label: "of command from MD to engineers" },
  ],
  sections: [
    {
      heading: "Why hybrid beats false choices",
      paragraphs: [
        "Pure offshore models fail sensitive architecture and security work; pure onshore models often cannot scale economically for large engineering programs. We design hybrid pods where decision rights, code ownership, and review gates are explicit in RACI matrices your PMO can adopt.",
        "Time zone overlap windows are scheduled for design reviews, incident command, and executive readouts—not left to chance.",
      ],
    },
    {
      heading: "Delivery centers and talent depth",
      paragraphs: [
        "Our centers maintain depth in cloud, data, cybersecurity, and enterprise packages with career paths that reduce attrition-driven churn on your account. Hiring bars, certification targets, and secure development training are firm-wide—not center-specific exceptions.",
        "Physical and logical access controls align to ISO 27001-style baselines with client-specific augmentations where contracts require them.",
      ],
    },
    {
      heading: "Follow-the-sun operations and incident command",
      paragraphs: [
        "For run-state programs, we staff handoffs with written state, open risks, and pending approvals so the next region does not rediscover overnight incidents. Major incident bridges include onshore leadership when customer communications or regulator touchpoints are involved.",
        "Postmortems are global documents with action owners and due dates tracked to completion in your ITSM where integrated.",
      ],
    },
    {
      heading: "Data residency, export control, and cleared work",
      paragraphs: [
        "Work product stays in approved regions and tenant boundaries per contract. Where export control or citizenship requirements apply, staffing plans are validated before mobilization—not mid-flight.",
        "We maintain cleared benches where programs require them, with realistic velocity expectations communicated during pursuit.",
      ],
    },
    {
      heading: "Commercial transparency across regions",
      paragraphs: [
        "Rate cards distinguish role tiers and geographies with the same role definitions used in staffing plans. Volume commitments, if any, tie to outcome milestones rather than undifferentiated hours.",
        "Transfer pricing and subcontractor disclosure meet Fortune 500 procurement templates we have reused across industries.",
      ],
    },
    {
      heading: "Travel, colocation, and hybrid work with clients",
      paragraphs: [
        "We plan onsite intensity around design spikes, security reviews, and change windows that benefit from whiteboard time—while protecting sustainability and cost expectations. Travel policies align to client site rules and safety requirements.",
        "Remote collaboration standards (documentation, async decision logs, recorded walkthroughs) ensure distributed teams do not degrade quality.",
      ],
    },
  ],
  highlights: [
    {
      title: "Language coverage",
      body: "Major European and Asian languages for delivery; English for architecture artifacts unless localized copies are contracted.",
    },
    {
      title: "Partner ecosystem",
      body: "Hyperscaler certified architects and package-certified consultants available without exclusive vendor lock-in.",
    },
    {
      title: "Quality assurance",
      body: "Independent design reviews and code quality sampling on programs above defined spend thresholds.",
    },
    {
      title: "Your next step",
      body: "Ask for a delivery model workshop—we map your risk tier, regulatory context, and velocity goals to a proposed pod structure before SOW signature.",
    },
  ],
};
