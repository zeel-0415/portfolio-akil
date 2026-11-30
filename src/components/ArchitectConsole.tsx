import { useMemo, useState } from "react";
import {
  architectureContactMessage,
  buildArchitecturePlan,
  deadlines,
  priorities,
  productTypes,
  trafficLevels,
  type ArchitectureInput,
} from "../lib/architecture";
import styles from "./ArchitectConsole.module.css";

const ArchitectConsole = () => {
  const [input, setInput] = useState<ArchitectureInput>({
    product: "Commerce",
    traffic: "Growing",
    deadline: "One month",
    priority: "Reliability",
  });
  const plan = useMemo(() => buildArchitecturePlan(input), [input]);

  const update = <Key extends keyof ArchitectureInput>(key: Key, value: ArchitectureInput[Key]) => {
    setInput((current) => ({ ...current, [key]: value }));
  };

  const discussArchitecture = () => {
    const message = architectureContactMessage(input, plan);
    try {
      window.sessionStorage.setItem("architectureBrief", message);
    } catch {
      // Storage can be unavailable in strict privacy modes; the event still handles the handoff.
    }
    window.dispatchEvent(
      new CustomEvent("architecture:discuss", {
        detail: { message },
      }),
    );
    window.location.hash = "contact";
  };

  return (
    <section id="architecture" className={styles.section} aria-labelledby="architecture-title">
      <div className={styles.container}>
        <div className={styles.intro}>
          <p className={styles.eyebrow}>Interactive system design</p>
          <h2 id="architecture-title">Architecture Lab</h2>
          <p>
            Change the constraints to see how I would shape a practical full-stack delivery plan. Every result is
            deterministic—no generated claims or hidden scoring.
          </p>
        </div>

        <div className={styles.lab}>
          <div className={styles.controls} aria-label="Architecture constraints">
            <ChoiceGroup
              label="Product type"
              value={input.product}
              options={productTypes}
              onChange={(value) => update("product", value)}
            />
            <ChoiceGroup
              label="Traffic"
              value={input.traffic}
              options={trafficLevels}
              onChange={(value) => update("traffic", value)}
            />
            <ChoiceGroup
              label="Deadline"
              value={input.deadline}
              options={deadlines}
              onChange={(value) => update("deadline", value)}
            />
            <ChoiceGroup
              label="Priority"
              value={input.priority}
              options={priorities}
              onChange={(value) => update("priority", value)}
            />
          </div>

          <div className={styles.output} aria-live="polite">
            <div className={styles.outputHeader}>
              <div>
                <p className={styles.outputLabel}>Recommended plan</p>
                <h3>{input.product} foundation</h3>
              </div>
              <span>{plan.summary}</span>
            </div>

            <div className={styles.flow} aria-label={`System flow: ${plan.diagram.join(" to ")}`}>
              {plan.diagram.map((node, index) => (
                <div className={styles.flowItem} key={node}>
                  <span>{node}</span>
                  {index < plan.diagram.length - 1 && <b aria-hidden="true">→</b>}
                </div>
              ))}
            </div>

            <div className={styles.outputGrid}>
              <ResultList title="Stack plan" items={plan.stack} ordered />
              <ResultList title="Key decisions" items={plan.decisions} />
              <ResultList title="Trade-offs" items={plan.tradeoffs} />
            </div>

            <button className={styles.discussButton} type="button" onClick={discussArchitecture}>
              Discuss this architecture <span aria-hidden="true">↗</span>
            </button>
          </div>
        </div>
      </div>
    </section>
  );
};

type ChoiceGroupProps<T extends string> = {
  label: string;
  value: T;
  options: readonly T[];
  onChange: (value: T) => void;
};

const ChoiceGroup = <T extends string>({ label, value, options, onChange }: ChoiceGroupProps<T>) => (
  <fieldset className={styles.choiceGroup}>
    <legend>{label}</legend>
    <div className={styles.choiceRow}>
      {options.map((option) => (
        <button
          key={option}
          type="button"
          className={value === option ? styles.choiceActive : styles.choice}
          aria-pressed={value === option}
          onClick={() => onChange(option)}
        >
          {option}
        </button>
      ))}
    </div>
  </fieldset>
);

type ResultListProps = { title: string; items: string[]; ordered?: boolean };

const ResultList = ({ title, items, ordered = false }: ResultListProps) => {
  const List = ordered ? "ol" : "ul";
  return (
    <div className={styles.resultBlock}>
      <h4>{title}</h4>
      <List>
        {items.map((item) => (
          <li key={item}>{item}</li>
        ))}
      </List>
    </div>
  );
};

export default ArchitectConsole;
