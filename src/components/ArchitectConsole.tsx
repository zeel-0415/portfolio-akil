import { useMemo, useState } from "react";
import { motion } from "framer-motion";
import styles from "./ArchitectConsole.module.css";

type ProductType = "SaaS" | "Marketplace" | "AI Tool";
type Scale = "Starter" | "Growth" | "High Scale";
type Deadline = "2 Weeks" | "1 Month" | "2+ Months";
type Priority = "Speed" | "Quality" | "Scalability";

const productPlans: Record<ProductType, { stack: string[]; architecture: string[] }> = {
  SaaS: {
    stack: ["React + TypeScript", "Node.js + Express", "PostgreSQL", "Redis cache"],
    architecture: ["Modular monolith", "Role-based auth", "Event logging", "CI/CD with staged deploys"],
  },
  Marketplace: {
    stack: ["React", "Node.js", "MongoDB", "Elastic search-ready schema"],
    architecture: ["Service-separated APIs", "Payment-safe workflows", "Queue jobs for order events", "Admin analytics"],
  },
  "AI Tool": {
    stack: ["React", "Python Flask/FastAPI", "Vector store", "GPU-ready async workers"],
    architecture: ["Prompt pipeline", "Fallback model strategy", "Rate limiting", "Usage telemetry"],
  },
};

const scalePlan: Record<Scale, string> = {
  Starter: "Single region deployment with monitored autoscale policies.",
  Growth: "Read replicas + background jobs + API response cache.",
  "High Scale": "Horizontal scaling, queue-first async tasks, CDN edge strategy.",
};

const deadlinePlan: Record<Deadline, string[]> = {
  "2 Weeks": ["MVP scope lock", "Core auth + dashboard", "Rapid QA + deploy"],
  "1 Month": ["MVP + analytics", "Performance hardening", "Production docs and handoff"],
  "2+ Months": ["Multi-phase rollout", "Test automation", "Observability + optimization cycle"],
};

const priorityFocus: Record<Priority, string> = {
  Speed: "Optimize for quickest launch with strict scope boundaries.",
  Quality: "Increase test coverage, defensive APIs, and stronger UX validation.",
  Scalability: "Design data flow and services for higher concurrent usage from day one.",
};

const ArchitectConsole = () => {
  const [product, setProduct] = useState<ProductType>("SaaS");
  const [scale, setScale] = useState<Scale>("Growth");
  const [deadline, setDeadline] = useState<Deadline>("1 Month");
  const [priority, setPriority] = useState<Priority>("Quality");

  const output = useMemo(() => {
    const base = productPlans[product];
    const score =
      (product === "AI Tool" ? 8 : 6) +
      (scale === "High Scale" ? 2 : scale === "Growth" ? 1 : 0) +
      (priority === "Scalability" ? 2 : priority === "Quality" ? 1 : 0);

    return {
      stack: base.stack,
      architecture: base.architecture,
      scaleNote: scalePlan[scale],
      sprintPlan: deadlinePlan[deadline],
      focus: priorityFocus[priority],
      fitScore: Math.min(10, score),
    };
  }, [product, scale, deadline, priority]);

  return (
    <section id="console" className={styles.section}>
      <div className={styles.container}>
        <div className={styles.headingWrap}>
          <h2>Architecture Decision Console</h2>
          <p>
            Interactive hiring artifact: choose business constraints and inspect how I design the solution.
          </p>
        </div>

        <div className={styles.layout}>
          <div className={styles.controls}>
            <Config title="Product Type" value={product} onChange={setProduct} options={["SaaS", "Marketplace", "AI Tool"]} />
            <Config title="Traffic Scale" value={scale} onChange={setScale} options={["Starter", "Growth", "High Scale"]} />
            <Config title="Deadline" value={deadline} onChange={setDeadline} options={["2 Weeks", "1 Month", "2+ Months"]} />
            <Config title="Priority" value={priority} onChange={setPriority} options={["Speed", "Quality", "Scalability"]} />
          </div>

          <motion.div
            className={styles.output}
            key={`${product}-${scale}-${deadline}-${priority}`}
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.25 }}
          >
            <div className={styles.score}>
              <span>Execution Fit Score</span>
              <strong>{output.fitScore}/10</strong>
            </div>

            <InfoBlock title="Recommended Stack" items={output.stack} />
            <InfoBlock title="Architecture Decisions" items={output.architecture} />
            <InfoBlock title="Delivery Plan" items={output.sprintPlan} />

            <p className={styles.note}>
              <strong>Scale note:</strong> {output.scaleNote}
            </p>
            <p className={styles.note}>
              <strong>Priority focus:</strong> {output.focus}
            </p>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

type ConfigProps<T extends string> = {
  title: string;
  value: T;
  onChange: (value: T) => void;
  options: T[];
};

const Config = <T extends string>({ title, value, onChange, options }: ConfigProps<T>) => (
  <div className={styles.controlGroup}>
    <h3>{title}</h3>
    <div className={styles.controlRow}>
      {options.map((option) => (
        <button
          key={option}
          className={`${styles.option} ${value === option ? styles.optionActive : ""}`}
          onClick={() => onChange(option)}
        >
          {option}
        </button>
      ))}
    </div>
  </div>
);

type InfoBlockProps = {
  title: string;
  items: string[];
};

const InfoBlock = ({ title, items }: InfoBlockProps) => (
  <div className={styles.infoBlock}>
    <h4>{title}</h4>
    <ul>
      {items.map((item) => (
        <li key={item}>{item}</li>
      ))}
    </ul>
  </div>
);

export default ArchitectConsole;
