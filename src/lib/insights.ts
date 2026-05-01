export type InsightArticle = {
  slug: string;
  title: string;
  subtitle: string;
  category: string;
  date: string;
  readTime: string;
  author: string;
  role: string;
  heroGradient: string;
  sections: { heading: string; body: string[] }[];
};

export const insights: InsightArticle[] = [
  {
    slug: "responsible-ai-at-scale",
    title: "Responsible AI at enterprise scale",
    subtitle:
      "A practical operating model for governance, observability, and human-in-the-loop decisions when models touch revenue and risk.",
    category: "Artificial intelligence",
    date: "2026-03-18",
    readTime: "22 min read",
    author: "Maya Chen",
    role: "Managing Director, Data & AI",
    heroGradient: "from-[#f40707]/25 via-[#1800ad]/15 to-transparent",
    sections: [
      {
        heading: "Why governance is now a product concern",
        body: [
          "When AI shifts from experiments to workflows, the failure modes change. Latency regressions, silent drift, and ambiguous accountability become board-level topics—not because models are novel, but because they are embedded in customer journeys and financial controls.",
          "USTechie treats responsible AI as an engineering discipline with clear owners: model risk, platform reliability, and experience design share a single roadmap. That alignment is what makes scale possible without slowing teams down.",
        ],
      },
      {
        heading: "The three layers we implement with clients",
        body: [
          "First, a policy layer mapped to your regulatory reality—what can be automated, what requires review, and what must never be automated. Second, an observability layer that connects model outputs to business KPIs, not just technical metrics. Third, a human workflow layer that is fast enough for operators to trust.",
          "We have seen the strongest outcomes when these layers ship incrementally: start with high-volume, low-risk decisions, instrument everything, then expand scope as confidence compounds.",
        ],
      },
      {
        heading: "What changes in procurement and vendor management",
        body: [
          "Enterprise buyers now evaluate AI vendors on incident response, data lineage, and update cadence. We help clients build scorecards that translate legal requirements into engineering acceptance criteria—so security, legal, and product can sign the same document with different lenses, but one outcome.",
        ],
      },
      {
        heading: "Documentation that survives audits and staff turnover",
        body: [
          "Model cards, data sheets, and system cards are only useful if they connect to deployment metadata and owners who still work at the company. We implement living documentation in the same repositories and catalogs that engineers already use—versioned alongside code and reviewed in release gates.",
          "When auditors or regulators ask “who approved this behavior change,” the answer should be retrievable in minutes from change management systems—not reconstructed from email threads.",
        ],
      },
      {
        heading: "Safety monitoring beyond the first launch",
        body: [
          "Production language models drift with upstream weight updates, prompt template edits, and retrieval corpus changes. Safety monitoring must include regression suites for toxic outputs, jailbreak attempts, and domain-specific failure modes such as hallucinated citations in regulated advice.",
          "We design canary deployments for prompt and retrieval changes with automatic rollback when offline eval suites or online guardrails breach thresholds agreed with risk owners.",
        ],
      },
      {
        heading: "Human-in-the-loop that operators will actually use",
        body: [
          "Review queues fail when they are slow, poorly prioritized, or disconnected from incentives. We design workflows with SLAs, sampling strategies for spot checks, and feedback loops that improve models rather than becoming permanent manual Band-Aids.",
          "Where automation replaces human steps, we require explicit sign-off from operations leadership and document residual risk in language non-technical approvers understand.",
        ],
      },
      {
        heading: "Cost governance for inference at scale",
        body: [
          "Token-based pricing can surprise finance when adoption spikes. We implement budgets, per-tenant quotas, caching of repeated contexts, and smaller specialist models where quality permits—each change measured against customer experience metrics, not only cost.",
          "Chargeback models connect usage to business units so growth in AI spend is debated with the same rigor as infrastructure run-rate.",
        ],
      },
      {
        heading: "Third-party models and data processing agreements",
        body: [
          "When using hosted foundation models, data processing boundaries, retention policies, and subprocessors must align with your privacy notices and customer contracts. We translate vendor DPAs into network controls, key management patterns, and logging requirements engineers implement—not PDFs filed away.",
          "Fine-tuning on customer data introduces additional lineage requirements; we isolate training environments and evidence destruction procedures where contracts require them.",
        ],
      },
      {
        heading: "Sector-specific expectations: finance, health, and public sector",
        body: [
          "Financial services firms face model risk management frameworks that predate LLMs but still apply when models influence credit or market decisions. Healthcare organizations must navigate FDA guidance, state practice laws, and HIPAA simultaneously for clinical decision support.",
          "Public sector programs add accessibility, fairness, and transparency obligations that shape not only model choice but also user interface design and appeal pathways when automated decisions affect benefits or eligibility.",
        ],
      },
      {
        heading: "Incident response when models misbehave",
        body: [
          "AI incidents are still incidents: they need severity levels, customer communications templates, and regulatory notification analysis under time pressure. We integrate AI failure modes into existing cyber and operational incident processes rather than creating a siloed “AI SWAT team” disconnected from your SOC.",
          "Postmortems capture not only technical root cause but also governance gaps: missing eval coverage, unclear ownership, or approval workflows that were bypassed under deadline pressure.",
        ],
      },
      {
        heading: "Roadmap: from pilot to portfolio",
        body: [
          "Enterprises that succeed treat responsible AI as a portfolio of controls maturing on different timelines: high-volume customer chat may reach production-grade monitoring first; high-stakes underwriting automation follows only after evidence compounds.",
          "We help CIOs and chief risk officers sequence investment so early wins fund credibility for harder journeys—rather than promising enterprise-wide transformation in a single fiscal year.",
        ],
      },
      {
        heading: "How USTechie mobilizes with you",
        body: [
          "Engagements typically pair a managing director accountable to your executive sponsor with a technical lead who owns architecture decisions and a workstream for governance artifacts. We embed with your product, security, and legal teams in the same tools and ceremonies you already run.",
          "Deliverables include policy mappings, evaluation harnesses, observability dashboards, and training for internal reviewers—so our exit does not collapse the program.",
        ],
      },
    ],
  },
  {
    slug: "cloud-economics-2026",
    title: "Cloud economics in 2026: FinOps meets platform engineering",
    subtitle:
      "How leading organizations align unit economics with developer velocity—and where the budget leaks hide.",
    category: "Cloud & platform",
    date: "2026-02-04",
    readTime: "9 min read",
    author: "Jordan Okonkwo",
    role: "Principal, Cloud Transformation",
    heroGradient: "from-[#1800ad]/25 via-[#f40707]/10 to-transparent",
    sections: [
      {
        heading: "The shift from visibility to accountability",
        body: [
          "FinOps matured from dashboards to guardrails. The next step is tying spend decisions to product outcomes: which services fund growth experiments, which are pure technical debt, and which are compliance overhead that should be centralized.",
          "Platform engineering becomes the economic engine when golden paths reduce bespoke infrastructure. We partner with finance and engineering leadership to model scenarios that engineers can act on weekly—not quarterly.",
        ],
      },
      {
        heading: "Where savings compound",
        body: [
          "Rightsizing without developer trust fails. We focus on autoscaling policies tied to SLOs, commit use optimization with realistic growth curves, and decommissioning zombie environments that linger after launches.",
        ],
      },
    ],
  },
  {
    slug: "zero-trust-for-regulated-workloads",
    title: "Zero trust for regulated workloads",
    subtitle:
      "Design patterns that satisfy auditors without turning every deploy into a ticket storm.",
    category: "Cybersecurity",
    date: "2026-01-21",
    readTime: "11 min read",
    author: "Elena Vasquez",
    role: "Lead, Security Architecture",
    heroGradient: "from-[#f40707]/20 via-[#1800ad]/20 to-transparent",
    sections: [
      {
        heading: "Zero trust is an architecture, not a SKU",
        body: [
          "Buying a zero-trust suite does not remove the need to segment identities, workloads, and data flows. We map trust boundaries to business capabilities so controls map to what auditors actually test.",
          "The goal is continuous verification with evidence: who accessed what, under which policy, with which approvals—automated and exportable.",
        ],
      },
      {
        heading: "Developer experience under control",
        body: [
          "Security wins when it is the path of least resistance. We implement short-lived credentials, policy-as-code in CI/CD, and service identities that remove shared secrets from day-to-day work.",
        ],
      },
    ],
  },
];

export function getInsightBySlug(slug: string): InsightArticle | undefined {
  return insights.find((a) => a.slug === slug);
}

export function getAllInsightSlugs(): string[] {
  return insights.map((a) => a.slug);
}
