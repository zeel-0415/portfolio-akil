import { describe, expect, it } from "vitest";
import { architectureContactMessage, buildArchitecturePlan, type ArchitectureInput } from "./architecture";

const brief: ArchitectureInput = {
  product: "Commerce",
  traffic: "Growing",
  deadline: "One month",
  priority: "Reliability",
};

describe("buildArchitecturePlan", () => {
  it("returns the same plan for the same constraints", () => {
    expect(buildArchitecturePlan(brief)).toEqual(buildArchitecturePlan({ ...brief }));
  });

  it("selects product- and scale-specific decisions", () => {
    const plan = buildArchitecturePlan({
      product: "AI-assisted app",
      traffic: "High volume",
      deadline: "Phased delivery",
      priority: "Scale",
    });

    expect(plan.stack).toContain("Python worker + queue");
    expect(plan.diagram).toEqual(["Frontend", "API", "Database", "Queue / cache", "Monitoring"]);
    expect(plan.decisions.join(" ")).toMatch(/CDN edge caching/i);
    expect(plan.tradeoffs.join(" ")).toMatch(/premature service separation/i);
  });

  it("creates a contact-ready brief without hidden scores", () => {
    const plan = buildArchitecturePlan(brief);
    const message = architectureContactMessage(brief, plan);

    expect(message).toContain("Product: Commerce");
    expect(message).toContain("Priority: Reliability");
    expect(message).not.toMatch(/score/i);
  });
});
