export type TechCategory = {
  id: string;
  title: string;
  description: string;
  items: { name: string; detail: string }[];
};

export const techCategories: TechCategory[] = [
  {
    id: "cloud",
    title: "Cloud & infrastructure",
    description:
      "Landing zones through fleet operations—multi-account governance, Kubernetes at scale, hybrid connectivity, and FinOps embedded in engineering workflows.",
    items: [
      { name: "AWS", detail: "Organizations, Control Tower, EKS, Lambda, Transit Gateway, Outposts" },
      { name: "Microsoft Azure", detail: "AKS, Arc, Entra ID, Defender, ExpressRoute, Fabric" },
      { name: "Google Cloud", detail: "GKE, Anthos, VPC-SC, Chronicle, Apigee, BigQuery Omni" },
      { name: "IBM Cloud / Red Hat OpenShift", detail: "OpenShift clusters, RHEL hardening, hybrid integration" },
      { name: "Oracle Cloud Infrastructure", detail: "Exadata Cloud, Dedicated Region, DR patterns" },
      { name: "Terraform · OpenTofu · Pulumi", detail: "Modules, policy-as-code, drift detection, CI validation" },
      { name: "Cross-cloud networking", detail: "Private connectivity, DNS strategy, egress control" },
      { name: "Capacity & economics", detail: "Commit modeling, rightsizing, autoscaling tied to SLOs" },
    ],
  },
  {
    id: "data",
    title: "Data, analytics & AI",
    description:
      "Lakehouse platforms, real-time pipelines, governed analytics, and production ML—including LLM applications with evaluation harnesses and lineage.",
    items: [
      { name: "Snowflake", detail: "Data sharing, Snowpark, Horizon governance, workload optimization" },
      { name: "Databricks", detail: "Unity Catalog, Delta Live Tables, MLflow, Mosaic" },
      { name: "Google BigQuery · Looker", detail: "Semantic models, embedded analytics, cost controls" },
      { name: "Kafka · Confluent · Flink", detail: "Event meshes, stream processing, CDC at scale" },
      { name: "dbt · Airflow · Dagster", detail: "Analytics engineering, orchestration SLAs, data contracts" },
      { name: "Collibra · Alation · Informatica", detail: "Catalogs, MDM, data quality gates in CI" },
      { name: "OpenAI · Anthropic · Azure OpenAI", detail: "RAG, eval suites, red-teaming, cost governance" },
      { name: "Vertex AI · SageMaker · Azure ML", detail: "Feature stores, batch & online inference, GPU economics" },
    ],
  },
  {
    id: "delivery",
    title: "Software delivery, platforms & security",
    description:
      "Platform engineering, secure SDLC, identity modernization, and client stacks that balance velocity with posture—GitOps, supply chain integrity, and developer experience.",
    items: [
      { name: "Kubernetes · Helm · Argo CD · Flux", detail: "GitOps, progressive delivery, multi-cluster policy" },
      { name: "GitHub · GitLab · Azure DevOps", detail: "Advanced security, secret scanning, SARIF in CI" },
      { name: "Jenkins · Tekton · Cloud Build", detail: "Pipelines, signed artifacts, promotion patterns" },
      { name: "Next.js · React · Angular · TypeScript", detail: "Design systems, accessibility, edge & SSR" },
      { name: "Okta · Entra ID · Ping · ForgeRock", detail: "CIAM, workforce SSO, step-up auth, session risk" },
      { name: "SPIFFE · SPIRE · Istio · Linkerd", detail: "Workload identity, mTLS, progressive mesh adoption" },
      { name: "Snyk · Wiz · Prisma Cloud", detail: "SCA, container & IaC scanning, CSPM remediation loops" },
      { name: "SonarQube · Checkmarx · Semgrep", detail: "SAST quality gates, secure coding metrics" },
    ],
  },
  {
    id: "observability",
    title: "Observability & operations",
    description:
      "Telemetry design, SLO programs, incident command, and cost-aware observability—so leaders see reliability the same way engineering does.",
    items: [
      { name: "Datadog · Dynatrace · New Relic", detail: "APM, RUM, synthetic checks, unified executive views" },
      { name: "Splunk · Elastic · Chronicle", detail: "SIEM correlation, SOAR playbooks, detection content" },
      { name: "Prometheus · Grafana · Thanos", detail: "Metrics at scale, long-term retention, HA pairs" },
      { name: "OpenTelemetry", detail: "Vendor-neutral instrumentation standards across stacks" },
      { name: "PagerDuty · Opsgenie · ServiceNow", detail: "On-call, major incident process, postmortems" },
      { name: "Cilium · eBPF", detail: "Network observability, runtime security signals" },
    ],
  },
  {
    id: "integration",
    title: "Integration, APIs & automation",
    description:
      "API products, event-driven integration, and low-code where it earns its place—always with versioning, throttling, and consumer governance.",
    items: [
      { name: "MuleSoft · Boomi · webMethods", detail: "ESB modernization, API-led connectivity" },
      { name: "Apigee · Kong · AWS API Gateway", detail: "Gateways, quotas, developer portals, monetization" },
      { name: "Confluent · Amazon MSK · Azure Event Hubs", detail: "Streaming integration, schema governance" },
      { name: "Workato · Make · Power Automate", detail: "Orchestrated automations with enterprise guardrails" },
      { name: "Camunda · Temporal", detail: "Durable workflows, saga patterns, human tasks" },
      { name: "GraphQL · gRPC · REST", detail: "Contract testing, versioning, backward compatibility" },
    ],
  },
  {
    id: "enterprise",
    title: "Enterprise applications & data stores",
    description:
      "Package implementations, upgrades, and surround architectures for ERP, CRM, HCM, and the databases that underpin them—performance, resilience, and compliance by design.",
    items: [
      { name: "SAP S/4HANA · BTP", detail: "Brownfield conversions, extensions, clean core discipline" },
      { name: "Oracle EBS · Fusion Cloud", detail: "Integrations, customizations retirement, test automation" },
      { name: "Salesforce · Vlocity / Industries", detail: "Data model hardening, release management, Health Cloud" },
      { name: "ServiceNow", detail: "ITSM, SecOps, GRC, CMDB accuracy programs" },
      { name: "Workday · SuccessFactors", detail: "Integrations, reporting, security role design" },
      { name: "PostgreSQL · Oracle · SQL Server", detail: "HA topologies, patching, performance baselines" },
      { name: "MongoDB · Cassandra · Redis", detail: "Sharding, cache tiers, backup & DR drills" },
      { name: "Neo4j · Amazon Neptune", detail: "Graph models for identity, fraud, and knowledge graphs" },
    ],
  },
];
