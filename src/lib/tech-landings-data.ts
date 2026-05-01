/** URL slugs for dedicated technology area pages (footer + deep links). */

export const techSlugByCategoryId: Record<string, string> = {
  cloud: "cloud-infrastructure",
  data: "data-ai",
  delivery: "delivery-security",
  observability: "observability",
  integration: "integration-apis",
  enterprise: "enterprise-systems",
};

export const techCategoryIdBySlug: Record<string, string> = Object.fromEntries(
  Object.entries(techSlugByCategoryId).map(([id, slug]) => [slug, id]),
);

export type TechLandingExtra = {
  intro: string;
  sections: { heading: string; paragraphs: string[] }[];
  highlights: { title: string; body: string }[];
  stats: { value: string; label: string }[];
};

export const techLandingExtras: Record<string, TechLandingExtra> = {
  cloud: {
    intro:
      "Hyperscaler services are commodities; competitive advantage comes from how accounts, networks, identities, and economics are orchestrated as a coherent estate. This page summarizes how USTechie delivers cloud and infrastructure depth at Fortune 500 scale—with references you can trace to statements of work and architecture decisions.",
    stats: [
      { value: "LZ", label: "landing zone patterns across AWS · Azure · GCP" },
      { value: "IaC", label: "Terraform / OpenTofu / Pulumi at enterprise rigor" },
      { value: "K8s", label: "multi-cluster lifecycle & tenant isolation" },
      { value: "FinOps", label: "unit economics embedded in engineering rituals" },
    ],
    sections: [
      {
        heading: "Account vending and guardrails that scale past the first ten teams",
        paragraphs: [
          "Early cloud adopters often outgrow hand-provisioned accounts. We implement vending pipelines with mandatory guardrails: centralized logging, network segmentation defaults, KMS strategies, and break-glass procedures that auditors can follow.",
          "Service Control Policies, Azure Management Groups, and organization policies are expressed as versioned code reviewed like application changes.",
        ],
      },
      {
        heading: "Network design for hybrid and multi-region reality",
        paragraphs: [
          "Transit gateways, hub-and-spoke, and DNS strategies are documented with failure modes and tested failover. Private connectivity to data centers and SaaS providers is budgeted with redundancy classes matched to workload tier.",
          "Egress control is not an afterthought: inspected paths, domain allow lists where appropriate, and anomaly detection for unexpected destinations.",
        ],
      },
      {
        heading: "Kubernetes operations as a product",
        paragraphs: [
          "Cluster provisioning, add-on compatibility matrices, and upgrade windows are owned by a platform team with SLOs. Tenant teams receive namespaces or virtual clusters with quotas, network policies, and observability defaults pre-wired.",
          "Progressive delivery with Argo CD or Flux includes promotion policies, signed artifacts, and rollback drills rehearsed with application owners.",
        ],
      },
      {
        heading: "Database and data store resilience on cloud",
        paragraphs: [
          "Managed relational engines, global databases, and cache tiers are sized with HA topologies appropriate to RPO/RTO. Patching windows and blue/green cutovers are coordinated with dependent applications—not imposed as opaque maintenance.",
          "Backup encryption, cross-region copies, and restore testing produce evidence for ransomware readiness programs.",
        ],
      },
      {
        heading: "Sustainability and carbon-aware placement",
        paragraphs: [
          "Where clients commit to science-based targets, we surface carbon signals in architectural decisions: region selection, batch scheduling windows, and rightsizing that reduces idle compute.",
          "Reporting connects engineering changes to sustainability KPIs leadership already tracks.",
        ],
      },
    ],
    highlights: [
      { title: "Outposts & hybrid", body: "Consistent operations where latency or data gravity requires proximity." },
      { title: "Oracle Dedicated Region", body: "Patterns for packaged applications with strict locality requirements." },
      { title: "IBM OpenShift", body: "Enterprise Linux consistency and regulated-industry deployments." },
      { title: "Exit planning", body: "Portability choices documented so multi-cloud is strategy—not accident." },
    ],
  },
  data: {
    intro:
      "Data platforms and AI systems fail in the gap between experimentation and production: lineage breaks, costs spike, and models drift without owners. We implement vendor stacks as governed products—with engineering, risk, and finance aligned on the same metrics.",
    stats: [
      { value: "Unity", label: "Databricks governance patterns" },
      { value: "Horizon", label: "Snowflake policy experiences" },
      { value: "CDC", label: "Debezium / streaming mesh integrations" },
      { value: "Evals", label: "LLM quality & safety harnesses" },
    ],
    sections: [
      {
        heading: "Lakehouse economics and workload isolation",
        paragraphs: [
          "Warehouse workloads compete with ML training for budget and cluster capacity. We separate workloads with governance policies, autoscaling tuned to queue depth, and chargeback views that engineering managers recognize.",
          "Storage tiering, compaction strategies, and incremental processing reduce scan costs without hiding data freshness risks from downstream consumers.",
        ],
      },
      {
        heading: "Real-time meshes and operational analytics",
        paragraphs: [
          "Event meshes connect CRM, ERP, and digital channels to analytics without brittle point-to-point integrations. Schema registries and compatibility rules prevent silent contract breaks when producers evolve.",
          "Flink and Spark Streaming jobs include state recovery drills and backfill strategies for late-arriving data.",
        ],
      },
      {
        heading: "Analytics engineering and the semantic layer",
        paragraphs: [
          "dbt projects with CI testing, environments, and promotion gates mirror application delivery discipline. Looker, Tableau, and Power BI semantic models are versioned with ownership tied to finance and business domains.",
          "Metric definitions are centralized so executive dashboards stop arguing about denominators.",
        ],
      },
      {
        heading: "ML platforms and responsible production inference",
        paragraphs: [
          "SageMaker, Vertex, and Azure ML are composed with feature stores, batch and online inference patterns, and GPU reservation strategies aligned to traffic curves.",
          "Human review queues, bias testing where applicable, and model cards are integrated into release approvals—not paper exercises.",
        ],
      },
      {
        heading: "OpenAI, Anthropic, and Azure OpenAI in the enterprise",
        paragraphs: [
          "Enterprise agreements, data processing boundaries, and logging requirements are translated into network and key management designs engineers can implement.",
          "Prompt injection defenses, retrieval grounding, and cost alerts protect both users and budgets.",
        ],
      },
    ],
    highlights: [
      { title: "Collibra / Alation", body: "Catalog workflows embedded in developer tools." },
      { title: "MDM", body: "Golden record strategies tied to customer and product domains." },
      { title: "Data contracts", body: "Producer SLAs enforced in CI with consumer notifications." },
      { title: "Privacy engineering", body: "Tokenization, masking, and purpose limitation in pipelines." },
    ],
  },
  delivery: {
    intro:
      "Software delivery and platform security converge: the same pipelines that ship features must enforce identity, supply chain integrity, and policy. We modernize developer platforms so velocity and posture improve together.",
    stats: [
      { value: "GitOps", label: "promotion & rollback discipline" },
      { value: "SAST/SCA", label: "noise-tuned quality gates" },
      { value: "IDP", label: "internal developer platforms adopted" },
      { value: "Mesh", label: "Istio / Linkerd staged rollouts" },
    ],
    sections: [
      {
        heading: "Platform engineering that developers actually adopt",
        paragraphs: [
          "Internal developer platforms fail when they ignore discovery, docs, and support SLAs. We treat platform capabilities as products with roadmaps informed by DORA metrics and developer surveys—not only architecture ideals.",
          "Golden paths include testing harnesses, local development parity, and paved-road security defaults that reduce custom snowflakes.",
        ],
      },
      {
        heading: "Secure SDLC without ticket storms",
        paragraphs: [
          "Policy-as-code in CI enforces branching rules, secret scanning, and dependency updates with exception workflows that security and engineering co-own.",
          "Advanced security features in GitHub and GitLab are configured with SARIF ingestion into the backlog with severity-based SLAs.",
        ],
      },
      {
        heading: "Client stacks and modern web delivery",
        paragraphs: [
          "Next.js, React, and Angular applications ship with performance budgets, accessibility checks, and edge deployment strategies appropriate to your traffic geography.",
          "Design systems are versioned; breaking changes propagate with codemods and migration windows.",
        ],
      },
      {
        heading: "Service mesh adoption staged to reduce risk",
        paragraphs: [
          "Istio and Linkerd rollouts begin with observability and identity, expand to mTLS for sensitive namespaces, and document escape hatches for legacy protocols.",
          "Mesh upgrades are rehearsed in shadow environments with fault injection validating SLOs.",
        ],
      },
    ],
    highlights: [
      { title: "SPIFFE / SPIRE", body: "Workload identity without shared secrets." },
      { title: "Supply chain", body: "SLSA-oriented provenance and signed artifacts." },
      { title: "Secrets", body: "Vault, cloud KMS, and short-lived credentials patterns." },
      { title: "Developer portals", body: "Backstage or equivalent with ownership metadata." },
    ],
  },
  observability: {
    intro:
      "Observability is how executives and engineers agree on what “good” looks like in production. We design telemetry, SLOs, and incident processes so reliability investments map to customer journeys and financial outcomes.",
    stats: [
      { value: "SLO", label: "programs tied to journeys—not vanity metrics" },
      { value: "MTTR", label: "reduction via runbooks & ownership clarity" },
      { value: "OTel", label: "vendor-neutral instrumentation standards" },
      { value: "SIEM", label: "detection content with stable schemas" },
    ],
    sections: [
      {
        heading: "Telemetry design before vendor consolidation",
        paragraphs: [
          "Standardizing on OpenTelemetry avoids lock-in while still feeding commercial APM. We define cardinality budgets, sampling strategies, and naming conventions that survive multi-year estates.",
          "Business context—tenant, journey step, revenue segment—is attached consistently so incidents can be triaged with customer impact in minutes.",
        ],
      },
      {
        heading: "Executive views that engineers do not distrust",
        paragraphs: [
          "Dashboards for leadership aggregate SLO burn, customer-impacting incidents, and remediation investments without hiding uncomfortable trends.",
          "Synthetic checks and RUM complement server-side metrics so blind spots at the edge are visible.",
        ],
      },
      {
        heading: "Security operations telemetry alignment",
        paragraphs: [
          "Splunk, Elastic, and Chronicle pipelines share correlation IDs with application traces where investigations benefit—without violating least privilege.",
          "Detection engineers receive structured logs with stable schemas so content development accelerates.",
        ],
      },
      {
        heading: "Cost-aware observability",
        paragraphs: [
          "Log volume and high-cardinality metrics can exceed production infrastructure cost. We implement tiering, tail sampling, and retention policies aligned to regulatory needs and investigation reality.",
          "Chargeback or showback models make team-level accountability possible.",
        ],
      },
    ],
    highlights: [
      { title: "PagerDuty / Opsgenie", body: "On-call health metrics and escalation policies." },
      { title: "ServiceNow", body: "CMDB accuracy programs tied to incident workflows." },
      { title: "eBPF / Cilium", body: "Network observability for Kubernetes estates." },
      { title: "Postmortems", body: "Blameless culture with action item tracking to completion." },
    ],
  },
  integration: {
    intro:
      "Integration is where business semantics meet technical contracts. We implement API products, event meshes, and workflow engines with versioning, throttling, and governance that survive partner ecosystems and regulatory review.",
    stats: [
      { value: "API", label: "products with monetization telemetry" },
      { value: "Events", label: "schema governance at scale" },
      { value: "BPMN", label: "human tasks + automation boundaries" },
      { value: "iPaaS", label: "governed low-code where it earns its place" },
    ],
    sections: [
      {
        heading: "API lifecycle from design to deprecation",
        paragraphs: [
          "OpenAPI and AsyncAPI specifications live in repos with review gates. Consumer-driven contract tests protect backward compatibility when producers evolve.",
          "Developer portals expose sandboxes, keys, and usage analytics with abuse detection tuned to your threat model.",
        ],
      },
      {
        heading: "ESB modernization without losing operational truth",
        paragraphs: [
          "MuleSoft, Boomi, and webMethods estates are mapped to target architectures that reduce operational drag. Strangler routes retire monolithic buses while preserving traceability for finance and HR integrations.",
          "Cutover plans include parallel running, reconciliation reports, and rollback triggers finance approves.",
        ],
      },
      {
        heading: "Event-driven integration and ordering guarantees",
        paragraphs: [
          "Kafka topics, consumer groups, and idempotent handlers are designed with ordering and duplication expectations explicit. Schema evolution policies prevent silent consumer breaks.",
          "Dead-letter handling and replay tooling are tested before production incidents require them.",
        ],
      },
      {
        heading: "Durable workflows and human tasks",
        paragraphs: [
          "Camunda and Temporal implementations separate technical retries from business exceptions that need human judgment. Saga patterns coordinate distributed transactions without hiding partial failure states.",
          "SLAs for human steps are visible to operations teams alongside automated processing metrics.",
        ],
      },
    ],
    highlights: [
      { title: "GraphQL / gRPC", body: "When to use which; federation patterns with guardrails." },
      { title: "Low-code governance", body: "Workato / Power Automate with enterprise controls." },
      { title: "API gateways", body: "Kong, Apigee, AWS—quotas, mTLS, and WAF integration." },
      { title: "B2B protocols", body: "EDI modernization alongside JSON APIs." },
    ],
  },
  enterprise: {
    intro:
      "Package systems run revenue, payroll, and customer relationships. Surround architectures, clean core discipline, and database resilience determine whether upgrades are predictable events or multi-year crises.",
    stats: [
      { value: "S/4", label: "brownfield conversion patterns" },
      { value: "Salesforce", label: "release management & data model hardening" },
      { value: "ServiceNow", label: "CMDB & SecOps accuracy programs" },
      { value: "DBA", label: "HA · patching · performance baselines" },
    ],
    sections: [
      {
        heading: "SAP and Oracle programs with finance in the room",
        paragraphs: [
          "Chart of conversions, cutover dress rehearsals, and reconciliation sign-offs are planned with controllers—not only IT. Extensions move to BTP or cloud-native surrounds where clean core discipline applies.",
          "Test automation and data masking strategies protect production-like quality without exposing sensitive records.",
        ],
      },
      {
        heading: "Salesforce at enterprise complexity",
        paragraphs: [
          "Metadata pipelines, environment strategy, and performance under batch loads are engineered for large tenants. Industries clouds and Health Cloud implementations respect regulatory boundaries in data models.",
          "Integration back to ERP and data platforms uses governed APIs and bulk patterns that survive month-end peaks.",
        ],
      },
      {
        heading: "ServiceNow as a system of engagement for operations",
        paragraphs: [
          "CMDB accuracy programs connect discovery, ownership, and incident workflows so automation is trustworthy. SecOps and GRC modules align to control frameworks your auditors already use.",
          "Customization is managed to preserve upgrade paths and reduce technical debt.",
        ],
      },
      {
        heading: "Database resilience for systems of record",
        paragraphs: [
          "PostgreSQL, Oracle, and SQL Server HA topologies are chosen with explicit failover drills and patching cadences. Performance baselines detect regressions before customers feel them.",
          "NoSQL tiers for MongoDB, Cassandra, and Redis include sharding, backup, and restore testing appropriate to RPO targets.",
        ],
      },
    ],
    highlights: [
      { title: "Workday / SuccessFactors", body: "Integration and security role design at scale." },
      { title: "Graph databases", body: "Neo4j / Neptune for fraud and identity resolution." },
      { title: "Data migration", body: "Reconciliation tooling and cutover command centers." },
      { title: "Vendor management", body: "Roadmaps aligned to vendor release calendars and support tiers." },
    ],
  },
};
