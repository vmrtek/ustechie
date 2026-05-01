/** Dedicated capability landings (footer: Cloud & platform, Data & AI, etc.). */

export type CapabilityLanding = {
  slug: string;
  metaTitle: string;
  metaDescription: string;
  eyebrow: string;
  title: string;
  subtitle: string;
  stats: { value: string; label: string }[];
  sections: { heading: string; paragraphs: string[] }[];
  highlights: { title: string; body: string }[];
};

const cloud: CapabilityLanding = {
  slug: "cloud-platform",
  metaTitle: "Cloud & platform engineering",
  metaDescription:
    "Landing zones, Kubernetes at scale, hybrid connectivity, platform engineering, and SRE—with FinOps and compliance embedded from day one.",
  eyebrow: "Capabilities",
  title: "Cloud & platform engineering for enterprises that cannot afford fragile foundations",
  subtitle:
    "We design and operate cloud-native platforms where governance accelerates teams instead of blocking them—multi-account foundations, paved-road developer experiences, and reliability programs measured in customer journeys, not vanity uptime charts.",
  stats: [
    { value: "Multi-cloud", label: "patterns where strategy requires optionality" },
    { value: "GitOps", label: "default promotion model for platform changes" },
    { value: "SRE", label: "embedded with product and security stakeholders" },
    { value: "FinOps", label: "guardrails engineers act on weekly" },
  ],
  sections: [
    {
      heading: "Landing zones that survive audits and reorganizations",
      paragraphs: [
        "A landing zone is not a Terraform repo you run once—it is the contract between finance, security, and engineering about how accounts, networks, and identities behave as the estate grows. We implement organization policies, centralized logging, and network patterns that scale to hundreds of workloads without bespoke exceptions.",
        "Control Tower, Azure Policy, organization-level guardrails, and policy-as-code in CI mean drift is detected before it becomes an incident—or an audit finding.",
      ],
    },
    {
      heading: "Kubernetes and container platforms at real enterprise scale",
      paragraphs: [
        "Clusters multiply quickly without a platform team that owns upgrades, add-ons, and tenant isolation. We define cluster lifecycle, progressive delivery, and multi-tenant boundaries with explicit SLOs for the control plane and data plane.",
        "Service mesh adoption is staged: start with workload identity and observability, expand to mTLS where blast radius justifies complexity, and keep escape hatches for legacy protocols that cannot move overnight.",
      ],
    },
    {
      heading: "Hybrid connectivity and edge patterns",
      paragraphs: [
        "ExpressRoute, Direct Connect, Cloud Interconnect, and VPN fallbacks are designed with failure modes your network team can rehearse. DNS strategy, private endpoints, and egress control are documented as architecture decisions—not tribal knowledge in a wiki.",
        "Retail, manufacturing, and regulated workloads often need edge compute. We align edge clusters to the same GitOps and security baselines as core regions so operations teams do not maintain two mental models.",
      ],
    },
    {
      heading: "Platform engineering as an economic engine",
      paragraphs: [
        "Golden paths reduce bespoke infrastructure and make FinOps actionable: engineers choose templates that already include tagging, autoscaling tied to SLOs, and cost ceilings appropriate to the service tier.",
        "Developer portals expose service ownership, API catalogs, and self-service within policy—so platform teams stop being ticket routers and become product owners for internal customers.",
      ],
    },
    {
      heading: "Reliability engineering tied to revenue and risk",
      paragraphs: [
        "Error budgets connect reliability investment to product priorities. Chaos experiments and failover drills produce evidence for boards and regulators—not checkbox theater.",
        "Incident retrospectives feed a prioritized backlog shared with security and finance when outages have compliance or monetary impact.",
      ],
    },
    {
      heading: "Migration and modernization without big-bang cutovers",
      paragraphs: [
        "Mainframe surrounds, VMware estates, and packaged applications move through strangler patterns with explicit data contract governance. Cutover windows are rehearsed with rollback criteria your executives can understand in one page.",
        "We sequence work so early milestones deliver measurable value—often security or cost—while larger refactorings continue in parallel.",
      ],
    },
  ],
  highlights: [
    {
      title: "Capacity and economics",
      body: "Commit modeling, rightsizing, and autoscaling policies tied to measured demand—not spreadsheet guesses.",
    },
    {
      title: "Identity and access",
      body: "Workload identity, just-in-time admin, and break-glass patterns that auditors can trace end-to-end.",
    },
    {
      title: "Backup and disaster recovery",
      body: "RPO/RTO targets aligned to business capabilities; tested restores with documented runbooks.",
    },
    {
      title: "Sustainability reporting",
      body: "Where required, carbon signals and workload placement guidance integrated into architectural decisions.",
    },
  ],
};

const dataAi: CapabilityLanding = {
  slug: "data-ai",
  metaTitle: "Data & AI",
  metaDescription:
    "Lakehouse platforms, streaming analytics, governed ML, and production LLM systems—with lineage, evaluation, and cost controls your risk committee can review.",
  eyebrow: "Capabilities",
  title: "Data & AI: from fragmented sources to governed intelligence in production",
  subtitle:
    "We build data platforms and AI systems where lineage, quality, and evaluation are as important as model accuracy—because your regulators, customers, and finance partners will ask for proof, not demos.",
  stats: [
    { value: "Lakehouse", label: "patterns across major vendors" },
    { value: "RAG", label: "production patterns with eval harnesses" },
    { value: "Lineage", label: "by design—not retrofitted" },
    { value: "MLflow", label: "registry & promotion gates we implement" },
  ],
  sections: [
    {
      heading: "Analytics platforms that CFOs and engineers share",
      paragraphs: [
        "The failure mode of many analytics programs is duplicate pipelines, conflicting metrics, and a data team that becomes a bottleneck. We implement semantic layers, data contracts in CI, and ownership models that make producers accountable for quality—not consumers for detective work.",
        "Snowflake, Databricks, BigQuery, and Fabric are composed with cost controls tied to workload tiers and query patterns finance can interpret.",
      ],
    },
    {
      heading: "Streaming and real-time operational intelligence",
      paragraphs: [
        "Kafka, Flink, and CDC patterns connect operational systems to analytics without batch windows that hide fraud or inventory truth. Schema evolution and compatibility rules prevent silent breakage when producers change.",
        "Backpressure, dead-letter handling, and replay strategies are designed before peak events—not discovered during them.",
      ],
    },
    {
      heading: "Feature stores and production ML",
      paragraphs: [
        "Training-serving skew erodes trust in models. We align offline stores, online serving, and monitoring so drift is detected with business context—not only statistical tests disconnected from outcomes.",
        "Model promotion includes performance on holdout slices, fairness checks where applicable, and rollback criteria tied to customer-facing metrics.",
      ],
    },
    {
      heading: "LLM applications with enterprise discipline",
      paragraphs: [
        "Retrieval-augmented generation requires document governance, chunking strategies, and evaluation suites that track answer quality over time. We implement safety filters, human escalation paths, and cost governance so token spend does not surprise finance mid-quarter.",
        "Red-teaming and adversarial testing are part of the release path—not optional consulting add-ons.",
      ],
    },
    {
      heading: "Governance catalogs and privacy",
      paragraphs: [
        "Collibra, Alation, and open-source catalogs are wired into developer workflows so metadata is captured when systems change—not months later. PII tagging propagates to access policies and retention jobs.",
        "Cross-border transfers and subprocessors are documented with technical controls that match legal agreements.",
      ],
    },
    {
      heading: "Operating model for data products",
      paragraphs: [
        "We stand up product trio governance for critical datasets: owner, steward, and consumer representatives with SLAs for freshness and incident response.",
        "Roadmaps connect data investments to revenue hypotheses, risk reduction, and regulatory deadlines so prioritization debates happen with shared facts.",
      ],
    },
  ],
  highlights: [
    {
      title: "Evaluation harnesses",
      body: "Offline metrics, online A/B, and human review loops scaled to your risk appetite.",
    },
    {
      title: "Data quality in CI",
      body: "Great expectations-style gates and anomaly detection on critical pipelines.",
    },
    {
      title: "GPU economics",
      body: "Right-sized inference, batching strategies, and reserved capacity where models are steady-state.",
    },
    {
      title: "MLOps maturity",
      body: "Registry, deployment automation, and monitoring aligned to model risk management expectations.",
    },
  ],
};

const security: CapabilityLanding = {
  slug: "cybersecurity",
  metaTitle: "Cybersecurity",
  metaDescription:
    "Zero Trust, identity modernization, detection engineering, and continuous compliance evidence integrated into how software is built and operated.",
  eyebrow: "Capabilities",
  title: "Cybersecurity: controls engineers do not bypass and boards can explain",
  subtitle:
    "Security wins when it is the path of least resistance. We implement architectures, pipelines, and SOC modernization that produce continuous evidence—so audits and post-incident reviews are faster, not more painful.",
  stats: [
    { value: "Zero Trust", label: "roadmaps tied to business capabilities" },
    { value: "Detection", label: "as-code with measurable coverage" },
    { value: "Identity", label: "workforce & customer CIAM patterns" },
    { value: "Shift-left", label: "without shifting blame to developers" },
  ],
  sections: [
    {
      heading: "Zero trust as architecture, not a SKU purchase",
      paragraphs: [
        "Segmentation maps to how your company actually delivers value—not generic vendor diagrams. We define trust boundaries per workload class, data sensitivity, and administrative paths so policies are explainable to auditors.",
        "Continuous verification includes workload identity, short-lived credentials, and policy-as-code enforced in deployment pipelines—not only network ACLs that rot.",
      ],
    },
    {
      heading: "Identity modernization for workforce and customers",
      paragraphs: [
        "Directory sprawl and fragile federation patterns are migration projects with user-visible risk. We sequence Entra ID, Okta, Ping, or ForgeRock transitions with rollback plans and communications tuned to help desks.",
        "Customer identity adds fraud, step-up authentication, and consent flows that must survive peak traffic and regulatory scrutiny.",
      ],
    },
    {
      heading: "Detection engineering and SOC uplift",
      paragraphs: [
        "Buying a SIEM does not create coverage. We implement detection-as-code, purple-team exercises, and metrics that leadership can interpret: mean time to detect, true positive rate, and backlog burn-down tied to business-critical assets.",
        "SOAR playbooks integrate with ITSM and incident command so automation augments humans instead of creating silent failures.",
      ],
    },
    {
      heading: "Application security in the SDLC",
      paragraphs: [
        "SAST, SCA, secrets scanning, and IaC policy gates are tuned to reduce noise—so developers fix what matters. SARIF ingestion and ticket routing connect findings to owners with SLAs.",
        "Penetration testing complements continuous testing; we help prioritize remediation by exploitability and business impact.",
      ],
    },
    {
      heading: "Cloud security posture and workload protection",
      paragraphs: [
        "CSPM findings mean nothing without remediation workflows tied to owners. We integrate Wiz, Prisma Cloud, and native controls with your CMDB and exception processes so risk acceptance is explicit and time-bound.",
        "Runtime protection and service mesh policies are adopted progressively with measured performance impact.",
      ],
    },
    {
      heading: "Compliance evidence as a byproduct of engineering",
      paragraphs: [
        "SOC 2, ISO, HIPAA, and PCI artifacts are generated from the same systems that run production: change records, access approvals, and test evidence in pipelines.",
        "Third-party risk questionnaires shorten when architecture documentation and control mappings are maintained continuously.",
      ],
    },
  ],
  highlights: [
    {
      title: "Attack path mapping",
      body: "Prioritize controls where adversaries actually traverse—not where checklists default.",
    },
    {
      title: "Executive cyber metrics",
      body: "Readable dashboards connecting control effectiveness to incident trends and investment asks.",
    },
    {
      title: "OT/IT segmentation",
      body: "Patterns for utilities and manufacturing where operational technology constraints dominate.",
    },
    {
      title: "Tabletop exercises",
      body: "Cross-functional simulations with communications and legal review paths rehearsed in advance.",
    },
  ],
};

const product: CapabilityLanding = {
  slug: "product-experience",
  metaTitle: "Product & experience engineering",
  metaDescription:
    "Service architectures, API ecosystems, performance engineering, and accessible UX—aligned to revenue, cost-to-serve, and reliability targets.",
  eyebrow: "Capabilities",
  title: "Product & experience engineering: digital channels that survive peak demand and scrutiny",
  subtitle:
    "We build customer-facing and workforce-facing products where performance, accessibility, and integration depth are competitive advantages—not technical debt to apologize for in board meetings.",
  stats: [
    { value: "API-first", label: "ecosystems with consumer governance" },
    { value: "WCAG", label: "accessibility engineered into release trains" },
    { value: "Core Web Vitals", label: "tied to revenue experiments where relevant" },
    { value: "Design systems", label: "shared across squads with versioning" },
  ],
  sections: [
    {
      heading: "Architecture that matches how your business sells and serves",
      paragraphs: [
        "Bounded contexts around customer journeys reduce coupling so teams can ship independently without breaking shared experiences. We document service boundaries, data ownership, and synchronous vs asynchronous integration choices with explicit tradeoffs.",
        "Strangler patterns retire legacy channels while preserving operational continuity—especially important when every minute of downtime has revenue and reputational cost.",
      ],
    },
    {
      heading: "API products and partner ecosystems",
      paragraphs: [
        "Versioning, deprecation policy, developer portals, and monetization telemetry are part of the product—not afterthoughts. We implement throttling, OAuth scopes, and abuse detection tuned to your category.",
        "Contract testing and consumer-driven tests prevent breaking partners silently during rapid iteration.",
      ],
    },
    {
      heading: "Performance engineering under real-world constraints",
      paragraphs: [
        "Caching, CDN strategy, database query plans, and client-side bundles are optimized with profiling tied to user journeys. We align performance work to conversion and cost metrics finance recognizes.",
        "Load testing scenarios include third-party payment and identity dependencies—not only your origin servers.",
      ],
    },
    {
      heading: "Accessible and inclusive experiences",
      paragraphs: [
        "Accessibility is validated in automated checks, manual audits with assistive technologies, and design reviews that include diverse users. Legal and brand risk decreases when accessibility is continuous—not a pre-launch scramble.",
        "Internationalization covers not only strings but also formats, RTL layouts, and regional compliance for content.",
      ],
    },
    {
      heading: "Mobile, web, and omnichannel consistency",
      paragraphs: [
        "Design tokens and shared component libraries keep experiences coherent across web, iOS, and Android while allowing platform-specific optimizations.",
        "Offline-first patterns and sync strategies are designed with operations teams when field reliability matters.",
      ],
    },
    {
      heading: "Product discovery with engineering honesty",
      paragraphs: [
        "We facilitate prioritization conversations where estimates include operational costs, security review time, and long-term ownership—not only story points for the next sprint.",
        "Roadmaps connect features to SLOs, run-cost forecasts, and compliance checkpoints so executives see integrated plans.",
      ],
    },
  ],
  highlights: [
    {
      title: "Edge and SSR",
      body: "Next.js, CDN, and regional deployment patterns tuned to latency-sensitive flows.",
    },
    {
      title: "Experimentation platforms",
      body: "Feature flags with governance; metrics pipelines that protect statistical rigor.",
    },
    {
      title: "B2B complexity",
      body: "Multi-tenant data isolation, delegated administration, and enterprise SSO patterns.",
    },
    {
      title: "Operational handover",
      body: "Runbooks, SLOs, and on-call readiness before marketing announces launches.",
    },
  ],
};

export const capabilityLandings: CapabilityLanding[] = [cloud, dataAi, security, product];

export function getCapabilityBySlug(slug: string): CapabilityLanding | undefined {
  return capabilityLandings.find((c) => c.slug === slug);
}

export function getAllCapabilitySlugs(): string[] {
  return capabilityLandings.map((c) => c.slug);
}
