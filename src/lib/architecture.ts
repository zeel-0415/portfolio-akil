export const productTypes = ["Commerce", "Internal tool", "Content platform", "AI-assisted app"] as const;
export const trafficLevels = ["Early stage", "Growing", "High volume"] as const;
export const deadlines = ["Two weeks", "One month", "Phased delivery"] as const;
export const priorities = ["Delivery speed", "Reliability", "Scale"] as const;

export type ProductType = (typeof productTypes)[number];
export type TrafficLevel = (typeof trafficLevels)[number];
export type Deadline = (typeof deadlines)[number];
export type Priority = (typeof priorities)[number];

export type ArchitectureInput = {
  product: ProductType;
  traffic: TrafficLevel;
  deadline: Deadline;
  priority: Priority;
};

export type ArchitecturePlan = {
  summary: string;
  stack: string[];
  diagram: string[];
  decisions: string[];
  tradeoffs: string[];
};

const productPlans: Record<ProductType, Pick<ArchitecturePlan, "stack" | "decisions" | "tradeoffs">> = {
  Commerce: {
    stack: ["React + TypeScript storefront", "Laravel REST API", "MySQL", "Redis + queued jobs", "Sentry + structured logs"],
    decisions: [
      "Keep checkout state and order transitions inside one transactional Laravel boundary.",
      "Make payment and fulfilment webhooks idempotent before acknowledging them.",
    ],
    tradeoffs: ["A modular monolith is simpler to operate, but modules need clear ownership as the product grows."],
  },
  "Internal tool": {
    stack: ["React + Inertia UI", "Laravel application", "MySQL", "Queue + outbox worker", "Audit logs + health checks"],
    decisions: [
      "Use server-owned permissions and validation for every operational action.",
      "Use an outbox for external syncs so business records and integration events stay consistent.",
    ],
    tradeoffs: ["Inertia speeds up one-team delivery, but is less suitable when several independent clients need the same API."],
  },
  "Content platform": {
    stack: ["React-rendered interface", "Laravel CMS API", "MySQL", "Redis cache + image jobs", "Uptime + SEO monitoring"],
    decisions: [
      "Model reusable content blocks instead of storing page-shaped HTML.",
      "Cache public reads while keeping authoring and preview requests uncached.",
    ],
    tradeoffs: ["Structured content improves reuse and search, but needs a more intentional editor experience."],
  },
  "AI-assisted app": {
    stack: ["React + TypeScript workspace", "Laravel orchestration API", "MySQL + object storage", "Python worker + queue", "Cost, latency + error telemetry"],
    decisions: [
      "Keep model calls asynchronous when the user does not need an immediate response.",
      "Version prompts and store model metadata so outputs can be traced and evaluated.",
    ],
    tradeoffs: ["A separate Python worker adds deployment overhead, but isolates model workloads from the product API."],
  },
};

const trafficDecisions: Record<TrafficLevel, { decision: string; tradeoff: string }> = {
  "Early stage": {
    decision: "Start with one monitored application and database deployment, with backups and a clear scale-out path.",
    tradeoff: "This keeps infrastructure lean, but does not provide multi-region failover.",
  },
  Growing: {
    decision: "Move expensive work to queues, cache stable reads, and scale stateless application instances horizontally.",
    tradeoff: "Caching improves response time, but invalidation and job observability become operational responsibilities.",
  },
  "High volume": {
    decision: "Use CDN edge caching, isolated workers, database read capacity, rate limits, and tested failure recovery.",
    tradeoff: "Additional redundancy increases resilience and operating cost, so capacity should follow measured demand.",
  },
};

const deliveryDecisions: Record<Deadline, { decision: string; tradeoff: string }> = {
  "Two weeks": {
    decision: "Ship one end-to-end workflow first, using managed services and a locked MVP scope.",
    tradeoff: "Secondary workflows and deeper automation move to a documented follow-up release.",
  },
  "One month": {
    decision: "Deliver in weekly vertical slices, including automated critical-path tests and a production runbook.",
    tradeoff: "Balanced delivery leaves less room for speculative platform work before real usage data exists.",
  },
  "Phased delivery": {
    decision: "Separate discovery, core release, integration hardening, and optimization into measurable phases.",
    tradeoff: "Phasing lowers delivery risk, but needs stakeholder availability at each review gate.",
  },
};

const priorityDecisions: Record<Priority, { decision: string; tradeoff: string }> = {
  "Delivery speed": {
    decision: "Prefer a cohesive application, established libraries, and managed infrastructure over custom platform work.",
    tradeoff: "Fast delivery depends on keeping the first release deliberately narrow.",
  },
  Reliability: {
    decision: "Prioritize idempotency, audit trails, backups, health checks, and failure-path tests.",
    tradeoff: "Reliability work adds upfront effort but reduces costly manual recovery later.",
  },
  Scale: {
    decision: "Design stateless APIs, asynchronous boundaries, cacheable reads, and measurable capacity limits.",
    tradeoff: "Scale-ready boundaries are useful; premature service separation is not.",
  },
};

export function buildArchitecturePlan(input: ArchitectureInput): ArchitecturePlan {
  const product = productPlans[input.product];
  const traffic = trafficDecisions[input.traffic];
  const delivery = deliveryDecisions[input.deadline];
  const priority = priorityDecisions[input.priority];

  return {
    summary: `${input.product} · ${input.traffic.toLowerCase()} traffic · ${input.deadline.toLowerCase()} · ${input.priority.toLowerCase()}`,
    stack: product.stack,
    diagram: ["Frontend", "API", "Database", "Queue / cache", "Monitoring"],
    decisions: [...product.decisions, traffic.decision, delivery.decision, priority.decision],
    tradeoffs: [...product.tradeoffs, traffic.tradeoff, delivery.tradeoff, priority.tradeoff],
  };
}

export function architectureContactMessage(input: ArchitectureInput, plan: ArchitecturePlan) {
  return [
    "I'd like to discuss this architecture brief:",
    `Product: ${input.product}`,
    `Traffic: ${input.traffic}`,
    `Deadline: ${input.deadline}`,
    `Priority: ${input.priority}`,
    `Suggested stack: ${plan.stack.join(" → ")}`,
  ].join("\n");
}
