/** Index card + dedicated landing content for each industry vertical. */

export type IndustryIndexCard = {
  indexAnchorId: string;
  slug: string;
  name: string;
  headline: string;
  copy: string;
  focus: string[];
};

export type IndustryLanding = {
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

const financial: IndustryLanding = {
  slug: "financial-services",
  metaTitle: "Financial services",
  metaDescription:
    "Payments, risk, core modernization, and open banking for banks, insurers, and market infrastructure—with regulatory-grade delivery.",
  eyebrow: "Industries",
  title: "Financial services: resilience, latency, and regulatory clarity",
  subtitle:
    "We help banks, insurers, asset managers, and market operators modernize platforms that sit at the intersection of customer trust, systemic risk, and competitive differentiation—without freezing innovation during supervisory review.",
  stats: [
    { value: "40+", label: "active programs in banking & markets" },
    { value: "15+", label: "jurisdictions with delivered change" },
    { value: "99.99%", label: "availability targets we design toward" },
    { value: "24/7", label: "follow-the-sun for critical paths" },
  ],
  sections: [
    {
      heading: "Where capital markets and retail banking converge",
      paragraphs: [
        "Financial institutions no longer separate “digital channels” from core ledgers and risk engines. Payments modernization, real-time fraud scoring, and customer self-service all depend on the same data contracts and operational discipline.",
        "USTechie pairs former operators from tier-one banks with engineers who have shipped multi-region active-active designs. We translate Basel, PCI, and regional open-banking requirements into architecture boards that engineering leads can execute—not slide decks that sit outside the SDLC.",
      ],
    },
    {
      heading: "Payments, treasury, and cash management",
      paragraphs: [
        "Batch reconciliation and end-of-day windows are incompatible with instant settlement expectations and embedded finance partnerships. We design event-driven core-adjacent services that preserve auditability while shrinking latency.",
        "Our delivery patterns include immutable audit logs, policy-as-code for privileged access, deterministic replay for investigations, and automated evidence packs for internal audit and external examiners.",
      ],
    },
    {
      heading: "Risk, finance data, and model governance",
      paragraphs: [
        "Risk data platforms must reconcile front-office velocity with controlled aggregation for finance and regulatory reporting. We implement lineage-first lakehouse patterns, feature stores with explicit ownership, and ML governance where models touch credit or market decisions.",
        "When model risk management is involved, we align model inventory, validation gates, and production monitoring so the same metadata satisfies both engineering retrospectives and second-line review.",
      ],
    },
    {
      heading: "Open banking, APIs, and partner ecosystems",
      paragraphs: [
        "API products are now revenue and distribution channels—not just compliance endpoints. We help institutions define tiering, throttling, and developer experiences that match retail-grade expectations while preserving fraud controls.",
        "Security architecture spans OAuth/OIDC patterns, fine-grained consent, dynamic client registration where permitted, and continuous abuse detection tied to SOCs that already run payment fraud playbooks.",
      ],
    },
    {
      heading: "Core modernization without big-bang failure modes",
      paragraphs: [
        "Strangler patterns, bounded contexts around customer journeys, and strangler-friendly data synchronization are our default—not multi-year freezes. We sequence cutovers with executive dashboards tied to customer impact and operational risk, not vanity deployment counts.",
        "Testing includes chaos experiments on failover paths, capacity models tied to stress scenarios, and operational runbooks co-owned with your command centers before production traffic shifts.",
      ],
    },
    {
      heading: "Supervisory engagement and evidence by design",
      paragraphs: [
        "Regulators and internal audit teams increasingly ask for continuous evidence: who changed what, when, and under which control. We embed decision logs, segregation-of-duties checks in pipelines, and exportable control mappings into delivery artifacts from week one.",
        "That discipline reduces the “evidence scramble” before examinations and makes post-incident reviews faster—because telemetry and approvals were structured for scrutiny, not assembled after the fact.",
      ],
    },
    {
      heading: "Commercial model and mobilization",
      paragraphs: [
        "Programs are led by managing directors accountable to your CIO or business sponsor, with blended pods that include domain SMEs, security architects, SREs, and change leads. Commercial structures align to outcomes and milestones—not open-ended time and materials without exit criteria.",
        "We are happy to structure joint steering forums, third-party attestation support, and knowledge-transfer milestones so your teams own steady-state operations on a defined timeline.",
      ],
    },
  ],
  highlights: [
    {
      title: "Latency and resilience under audit",
      body: "SLOs tied to settlement windows and customer journeys; postmortems that feed both engineering backlogs and risk committee updates.",
    },
    {
      title: "Vendor-neutral architecture",
      body: "We recommend hyperscaler and ISV choices against your constraints—not alliance quotas. Reference patterns are portable where you need optionality.",
    },
    {
      title: "Executive transparency",
      body: "Fortnightly executive readouts with explicit tradeoffs, burn-down of architectural debt, and FinOps visibility shared with finance leadership.",
    },
    {
      title: "Global delivery with onshore accountability",
      body: "Architecture and security decisions stay close to your stakeholders; scale engineering follows a governance model you can defend to supervisors.",
    },
  ],
};

const health: IndustryLanding = {
  slug: "healthcare-life-sciences",
  metaTitle: "Healthcare & life sciences",
  metaDescription:
    "Clinical data platforms, payer–provider interoperability, revenue cycle, and compliant AI—with HIPAA, GDPR, and emerging FDA expectations baked into engineering.",
  eyebrow: "Industries",
  title: "Healthcare & life sciences: interoperability with privacy as a first-class constraint",
  subtitle:
    "From national health platforms to specialty biotech, we align clinical workflows, revenue operations, and research data pipelines with privacy engineering that your security and legal teams can defend together.",
  stats: [
    { value: "FHIR-first", label: "integration patterns we standardize on" },
    { value: "SOC 2 · HIPAA", label: "common attestation paths we support" },
    { value: "RWE", label: "real-world evidence pipelines delivered" },
    { value: "24×7", label: "patient-journey SLO programs" },
  ],
  sections: [
    {
      heading: "Clinical data without compromising the bedside experience",
      paragraphs: [
        "Clinicians tolerate friction poorly; patients expect retail-grade digital experiences. That tension forces platform choices that are secure by default yet fast in the moments that matter—scheduling, results delivery, and care navigation.",
        "We design APIs and event streams so downstream analytics and operational reporting consume the same governed contracts that power the front door—reducing duplicate pipelines that historically drift and leak PHI boundaries.",
      ],
    },
    {
      heading: "Payer, provider, and life sciences perspectives",
      paragraphs: [
        "Payers focus on authorization accuracy, fraud prevention, and member engagement within regulatory guardrails. Providers prioritize EHR integration, workforce burnout reduction, and revenue integrity. Life sciences teams need reproducible pipelines for trials and pharmacovigilance.",
        "USTechie staffs blended pods with domain SMEs from each segment so requirements sessions do not devolve into generic “healthcare” language that misses operational nuance.",
      ],
    },
    {
      heading: "HIPAA, GDPR, and cross-border data strategy",
      paragraphs: [
        "Data residency and subprocessors are board-level topics. We document flows, encryption postures, key management boundaries, and break-glass procedures in formats procurement and information security teams expect.",
        "When AI is introduced for clinical decision support or operational automation, we implement evaluation harnesses, human-in-the-loop workflows, and logging that supports safety monitoring—not retrofitted after incidents.",
      ],
    },
    {
      heading: "Revenue cycle, claims, and operational intelligence",
      paragraphs: [
        "Denials management and prior authorization automation require both accurate models and transparent rules for appeals. We connect workflow engines to telemetry so finance and clinical operations see the same truth.",
        "Batch modernization to streaming patterns is sequenced to protect cash posting windows and month-end close—never as a surprise to CFO stakeholders.",
      ],
    },
    {
      heading: "Research platforms and evidence generation",
      paragraphs: [
        "RWE and trial operations demand provenance, reproducibility, and access controls that survive scientific and regulatory scrutiny. We implement catalog-first patterns with explicit dataset ownership and publication-grade audit trails where needed.",
        "Integration with CRO systems, EDC platforms, and lab instruments is treated as long-lived product work—not one-off project plumbing.",
      ],
    },
    {
      heading: "Reliability during enrollment and seasonal peaks",
      paragraphs: [
        "Open enrollment and public health campaigns create predictable spikes that still break poorly architected systems. We map SLOs to patient journeys, run game days, and tie autoscaling policies to measured headroom—not guesswork.",
        "Incident command playbooks include privacy-preserving communications templates and clinical escalation paths agreed with your medical leadership in advance.",
      ],
    },
  ],
  highlights: [
    {
      title: "Accessibility and inclusive design",
      body: "WCAG-aligned design systems and continuous accessibility testing in CI for public-facing health programs.",
    },
    {
      title: "Identity for members and workforce",
      body: "Step-up authentication, delegated administration for clinics, and federation patterns that survive mergers.",
    },
    {
      title: "Legacy encirclement",
      body: "Strangler routes off mainframe and packaged EHR dependencies with explicit data contract governance.",
    },
    {
      title: "Responsible AI in clinical operations",
      body: "Governance layers that connect model outputs to policy, monitoring, and human review where outcomes affect care or billing.",
    },
  ],
};

const techMedia: IndustryLanding = {
  slug: "technology-media",
  metaTitle: "Technology, media & telecom",
  metaDescription:
    "B2B platforms, consumer-scale reliability, trust & safety, and monetization systems—for companies where downtime is headline risk.",
  eyebrow: "Industries",
  title: "Technology, media & telecom: platforms the world routes through",
  subtitle:
    "Product-led growth with enterprise-grade SLAs. We help platform teams balance velocity, unit economics, and global compliance—especially where content, data, and law intersect.",
  stats: [
    { value: "99.95%+", label: "external API targets we routinely design" },
    { value: "S-1", label: "readiness supported with operational metrics" },
    { value: "Edge", label: "global traffic patterns we optimize" },
    { value: "T&S", label: "trust & safety engineering at scale" },
  ],
  sections: [
    {
      heading: "When your product is infrastructure for other builders",
      paragraphs: [
        "Developer-facing APIs are judged on consistency, latency, and honest status communication as much as on features. We help product and platform engineering teams implement SLO programs, customer-facing error budgets, and pricing telemetry that finance can trust.",
        "Documentation, SDK quality, and deprecation policy become part of the reliability story—because churn often follows developer experience failures, not single incidents.",
      ],
    },
    {
      heading: "Consumer scale without losing operational control",
      paragraphs: [
        "Virality and campaign spikes stress autoscaling, cache tiers, and payment flows simultaneously. We build capacity models tied to marketing calendars and revenue forecasts—not static load tests from last quarter.",
        "Observability is mapped to customer journeys so executives see availability the way users feel it, not only as infrastructure charts.",
      ],
    },
    {
      heading: "Trust, safety, and integrity engineering",
      paragraphs: [
        "Content moderation, abuse detection, and appeals workflows are software problems with legal and PR blast radius. We implement human-in-the-loop tooling, audit logs for enforcement actions, and model monitoring where classifiers gate distribution.",
        "Cross-functional governance connects policy, legal, and engineering with shared metrics and incident processes that survive leadership transitions.",
      ],
    },
    {
      heading: "Media rights, geo restrictions, and data residency",
      paragraphs: [
        "Streaming and publishing stacks must respect complex rights windows and regional law. We design configuration-driven entitlement systems and edge caching strategies that reduce cost while staying defensible when rights holders audit usage.",
        "Telemetry for consumption must be precise enough for royalties without over-collecting personal data—privacy engineering is part of the feature set.",
      ],
    },
    {
      heading: "Telecom-grade expectations on cloud-native stacks",
      paragraphs: [
        "Network functions and OSS/BSS modernization require discipline around state, upgrades, and rollback. We align GitOps practices, canary releases, and observability with operational runbooks inherited from carrier cultures.",
        "Partnership with network engineering teams ensures cloud designs respect latency, timing, and failover assumptions that differ from generic web workloads.",
      ],
    },
    {
      heading: "IPO and M&A technical diligence",
      paragraphs: [
        "We support S-1 narratives with trailing operational metrics, control narratives for security questionnaires, and remediation roadmaps that are credible to buyers—not optimistic spreadsheets.",
        "Post-merger, we accelerate integration of identity, data platforms, and developer tooling with explicit sunset dates for duplicate stacks.",
      ],
    },
  ],
  highlights: [
    {
      title: "Reliability program leadership",
      body: "Error budgets, incident retros tied to product priorities, and executive reviews that connect uptime to revenue.",
    },
    {
      title: "FinOps for high-burn growth",
      body: "Unit economics visibility for engineering and finance; commitment planning aligned to realistic growth curves.",
    },
    {
      title: "Global compliance",
      body: "GDPR, youth safety, and sector-specific rules embedded in architecture—not bolted on before launch.",
    },
    {
      title: "Developer experience",
      body: "Golden paths, service templates, and paved-road security that reduce toil for product squads.",
    },
  ],
};

const publicSector: IndustryLanding = {
  slug: "public-sector",
  metaTitle: "Public sector",
  metaDescription:
    "Digital services modernization, zero trust, accessibility, and mission systems—for agencies where failure is measured in citizen trust and national resilience.",
  eyebrow: "Industries",
  title: "Public sector: mission systems with civilian-grade usability",
  subtitle:
    "Digital services modernization, zero trust for hybrid estates, and accessible service design for programs that serve millions—with delivery artifacts procurement teams and oversight bodies can follow.",
  stats: [
    { value: "WCAG 2.1 AA", label: "accessibility targets we engineer toward" },
    { value: "FedRAMP-style", label: "control narratives we help author" },
    { value: "Zero trust", label: "hybrid estate patterns delivered" },
    { value: "Citizen-first", label: "service design principles" },
  ],
  sections: [
    {
      heading: "Digital services that millions depend on",
      paragraphs: [
        "Citizens expect the same responsiveness from government portals that they receive from consumer brands—while agencies must meet accessibility, privacy, and security baselines that exceed many private-sector norms.",
        "We modernize on cloud landing zones with composable architectures, design systems tested for assistive technologies, and continuous accessibility checks in CI so regressions are caught before release—not in headlines.",
      ],
    },
    {
      heading: "Zero trust for hybrid estates",
      paragraphs: [
        "Agencies rarely get a greenfield. We map legacy applications, mainframe surrounds, and modern microservices to a phased zero-trust roadmap with explicit trust boundaries and evidence automation.",
        "Identity federation across contractors, state partners, and federal directories is designed for operational reality—including break-glass and audited administrative paths.",
      ],
    },
    {
      heading: "Procurement, oversight, and transparent delivery",
      paragraphs: [
        "We speak the language of IGCE, CLIN structures, and milestone-based acceptance where programs require it. Reporting connects engineering progress to mission outcomes and risk registers your PMO already maintains.",
        "When cleared environments are required, we align commercial teams with cleared engineering capacity and realistic velocity—no bait-and-switch staffing models.",
      ],
    },
    {
      heading: "Resilience and continuity under scrutiny",
      paragraphs: [
        "Continuity planning is tested with exercises that include communications templates, alternate processing sites, and data restoration drills—with documentation suitable for oversight bodies.",
        "Incident response integrates public information constraints and legal review paths agreed in advance so responders are not improvising during crises.",
      ],
    },
    {
      heading: "Data sharing across programs and jurisdictions",
      paragraphs: [
        "Interagency data sharing must balance utility with least privilege. We implement attribute-based access, de-identification pipelines where appropriate, and catalogs that make dataset purpose and lineage legible to oversight.",
        "Analytics programs connect to evidence requirements for policy evaluation without creating shadow IT copies of sensitive data.",
      ],
    },
    {
      heading: "Workforce and change at scale",
      paragraphs: [
        "Technology change in government succeeds when field offices and contractors are included in training and feedback loops. We plan certification paths, super-user networks, and feedback telemetry into product backlogs.",
        "Knowledge transfer milestones are explicit so agencies are not indefinitely dependent on a single vendor team.",
      ],
    },
  ],
  highlights: [
    {
      title: "Accessibility-first UX",
      body: "Design research with diverse users; automated and manual accessibility testing in the release path.",
    },
    {
      title: "Vendor-agnostic cloud",
      body: "Landing zones and patterns portable across approved clouds where policy allows multi-vendor strategies.",
    },
    {
      title: "Security operations uplift",
      body: "Detection engineering, SOAR playbooks, and metrics that leadership can interpret without jargon.",
    },
    {
      title: "Legacy integration",
      body: "API facades and event streams that modernize access to mainframe and packaged systems without risky big-bang replacements.",
    },
  ],
};

const retail: IndustryLanding = {
  slug: "retail-ecommerce",
  metaTitle: "Retail & e-commerce",
  metaDescription:
    "Omnichannel commerce, supply chain intelligence, pricing science, and peak-proof platforms—for retailers where every basis point of margin and every second of latency matters.",
  eyebrow: "Industries",
  title: "Retail & e-commerce: peak-proof commerce and supply chain intelligence",
  subtitle:
    "Omnichannel platforms, inventory and pricing science, and payment resilience under promotional load—with privacy-aware customer data platforms and global trade complexity handled as engineering concerns, not afterthoughts.",
  stats: [
    { value: "10M+", label: "concurrent user programs we have supported" },
    { value: "Peak", label: "seasonal readiness as a managed discipline" },
    { value: "CDP", label: "customer data platforms with consent lineage" },
    { value: "Payments", label: "fraud-resilient checkout modernization" },
  ],
  sections: [
    {
      heading: "When Black Friday is a capacity plan, not a hope",
      paragraphs: [
        "Promotional calendars, influencer drops, and regional holidays create traffic shapes that generic autoscaling cannot learn from a single load test. We build capacity models from historical telemetry, marketing forecasts, and third-party payment latency budgets.",
        "Checkout paths are instrumented end-to-end—including client-side performance—so reliability is measured where abandonment happens, not only at the edge of your data center.",
      ],
    },
    {
      heading: "Omnichannel inventory truth",
      paragraphs: [
        "Buy online, pick up in store, and ship-from-store programs fail when inventory signals lag or conflict. We implement event-driven synchronization with explicit conflict resolution rules and operational dashboards store managers trust.",
        "Fulfillment optimization connects to supplier lead times and transportation constraints so digital promises do not create in-aisle disappointment.",
      ],
    },
    {
      heading: "Pricing, promotions, and margin protection",
      paragraphs: [
        "Dynamic pricing and personalized offers require governance: audit trails for price changes, simulation environments for campaigns, and guardrails that prevent runaway discounting.",
        "We connect merchandising tools to FinOps signals so promotional spend is visible alongside cloud and payment processing costs in leadership reviews.",
      ],
    },
    {
      heading: "Customer data platforms and privacy regulation",
      paragraphs: [
        "Retailers operate under GDPR, CCPA/CPRA, and sector-specific rules while still competing on personalization. We design CDPs with consent lineage, purpose limitation in pipelines, and deletion workflows that engineering can execute reliably.",
        "Identity resolution is treated as a controlled capability with documented match rules and periodic human review where regulations require it.",
      ],
    },
    {
      heading: "Supply chain visibility and partner ecosystems",
      paragraphs: [
        "Supplier portals, EDI modernization, and control-tower analytics depend on trustworthy master data. We implement governance catalogs and exception workflows that operations teams adopt because they reduce manual reconciliation—not because compliance mandates them.",
        "When disruptions occur, scenario tooling connects inventory, transportation, and customer communications so decisions are faster and auditable.",
      ],
    },
    {
      heading: "Store technology and workforce tooling",
      paragraphs: [
        "Point-of-sale resilience, handheld devices, and back-of-house applications must survive intermittent connectivity. Offline-first patterns and sync conflict strategies are designed with store associates in the room—not only IT.",
        "Labor scheduling integrations respect local regulations and union agreements where applicable, encoded as configuration rather than tribal knowledge.",
      ],
    },
    {
      heading: "Commerce platform strategy",
      paragraphs: [
        "Whether you operate on a single SaaS commerce suite or a composable mesh, we define bounded contexts around customer journeys and isolate blast radius for releases. Migrations are sequenced with parallel running, reconciliation dashboards, and rollback drills.",
        "Marketplace and dropship models introduce third-party risk; we implement onboarding checks, SLA monitoring, and fraud controls tuned to your category.",
      ],
    },
  ],
  highlights: [
    {
      title: "Payment resilience",
      body: "Tokenization, network path diversity, and graceful degradation patterns that preserve authorization rates under stress.",
    },
    {
      title: "Search and discovery",
      body: "Relevance tuning with offline evaluation; observability for ranking changes tied to revenue experiments.",
    },
    {
      title: "Returns and reverse logistics",
      body: "Workflow automation that reduces cost-to-serve while keeping customer-facing policies honest and measurable.",
    },
    {
      title: "Global trade and tax",
      body: "Cross-border checkout, duty calculation integrations, and indirect tax engines validated against finance close processes.",
    },
  ],
};

export const industryLandings: IndustryLanding[] = [financial, health, techMedia, publicSector, retail];

const slugToIndexAnchor: Record<string, IndustryIndexCard["indexAnchorId"]> = {
  "financial-services": "financial",
  "healthcare-life-sciences": "health",
  "technology-media": "tech",
  "public-sector": "public",
  "retail-ecommerce": "retail",
};

export const industryIndexCards: IndustryIndexCard[] = industryLandings.map((L) => ({
  indexAnchorId: slugToIndexAnchor[L.slug],
  slug: L.slug,
  name:
    L.slug === "financial-services"
      ? "Financial services"
      : L.slug === "healthcare-life-sciences"
        ? "Healthcare & life sciences"
        : L.slug === "technology-media"
          ? "Technology, media & telecom"
          : L.slug === "public-sector"
            ? "Public sector"
            : "Retail & e-commerce",
  headline: L.title.split(": ")[1] ?? L.title,
  copy: L.subtitle,
  focus:
    L.slug === "financial-services"
      ? ["Payments & cash management", "Risk & finance data", "Open banking APIs"]
      : L.slug === "healthcare-life-sciences"
        ? ["FHIR-native platforms", "Real-world evidence pipelines", "Operational AI guardrails"]
        : L.slug === "technology-media"
          ? ["Developer platforms", "Edge & CDN strategy", "Trust & safety tooling"]
          : L.slug === "public-sector"
            ? ["Cloud landing zones", "Identity federation", "Accessibility-first UX"]
            : ["Commerce platforms", "Supply chain visibility", "Customer data platforms"],
}));

export function getIndustryLandingBySlug(slug: string): IndustryLanding | undefined {
  return industryLandings.find((x) => x.slug === slug);
}

export function getAllIndustrySlugs(): string[] {
  return industryLandings.map((x) => x.slug);
}
