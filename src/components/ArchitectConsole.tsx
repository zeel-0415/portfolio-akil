import { useMemo, useState } from "react";
import { architectureContactMessage, buildArchitecturePlan, deadlines, priorities, productTypes, trafficLevels, type ArchitectureInput } from "../lib/architecture";
import { projects } from "../data/projects";
import styles from "./ArchitectConsole.module.css";

const roles = [
  { name: "Full-stack developer", slug: "powerdesk-crm", skills: ["Laravel", "React / Inertia", "MySQL", "API integrations"], question: "How do you keep CRM records and external events consistent?", evidence: "PowerDesk combines Laravel 11 and Inertia React with an outbox and webhook receiver." },
  { name: "Backend developer", slug: "powermax-commerce", skills: ["Laravel", "Webhooks", "Payments", "Production debugging"], question: "How would you handle a payment webhook arriving twice?", evidence: "Powermax work included payment integrations, duplicate-callback prevention and production incident resolution." },
  { name: "Frontend developer", slug: "brandfuel", skills: ["React", "JavaScript", "Responsive UI", "Bootstrap"], question: "How do you modernize an interface without breaking business workflows?", evidence: "Experience includes a storefront redesign migration and the BrandFuel Laravel and Bootstrap rebuild." },
] as const;
const nodeNotes = [
  "The user-facing interface: forms, loading states, accessible controls and clear error recovery.",
  "The server owns validation, permissions and business rules. Browser input is never trusted.",
  "Business records need transactions, indexes, backups and a clear ownership model.",
  "Slow work moves off the request path. Retries and duplicate-event handling need explicit rules.",
  "Logs, health checks and alerts make failures visible and help teams recover."
];
const initialInput: ArchitectureInput = { product: "Commerce", traffic: "Growing", deadline: "One month", priority: "Reliability" };

export default function ArchitectConsole() {
  const [input, setInput] = useState<ArchitectureInput>(initialInput);
  const [mode, setMode] = useState<"build" | "hire">("build");
  const [role, setRole] = useState(0);
  const [node, setNode] = useState(0);
  const [step, setStep] = useState(-1);
  const [copied, setCopied] = useState("");
  const plan = useMemo(() => buildArchitecturePlan(input), [input]);
  const selectedRole = roles[role];
  const project = projects.find(project => project.slug === selectedRole.slug)!;
  const update = <K extends keyof ArchitectureInput>(key: K, value: ArchitectureInput[K]) => {
    setInput(current => ({ ...current, [key]: value }));
    setStep(-1); setCopied("");
  };
  const discuss = () => {
    const message = mode === "hire"
      ? "I'd like to discuss a " + selectedRole.name + " opportunity. Relevant work: " + project.title
      : architectureContactMessage(input, plan);
    try { sessionStorage.setItem("architectureBrief", message); } catch { /* Live event works without storage. */ }
    window.dispatchEvent(new CustomEvent("architecture:discuss", { detail: { message } }));
    window.location.hash = "contact";
    // Contact is deferred; scroll its placeholder to mount it before finding its anchor.
    const revealContact = () => {
      const contact = document.getElementById("contact");
      if (contact) contact.scrollIntoView({ behavior: matchMedia("(prefers-reduced-motion: reduce)").matches ? "instant" : "smooth" });
      else window.scrollTo({ top: document.body.scrollHeight, behavior: "instant" });
    };
    revealContact();
  };
  const copy = async () => {
    try { await navigator.clipboard.writeText(architectureContactMessage(input, plan)); setCopied("Brief copied"); }
    catch { setCopied("Copy unavailable. Use Discuss this plan to include the brief in the contact form."); }
  };

  return <section id="architecture" className={styles.section} aria-labelledby="architecture-title">
    <div className={styles.container}>
      <div className={styles.intro}><p className={styles.eyebrow}>Explore how I work</p><h2 id="architecture-title">Your idea. My approach.</h2><p>Build a brief, explore the system, or find the experience that matters for your team.</p></div>
      <div className={styles.mode} aria-label="Choose an exploration mode">
        <button type="button" aria-pressed={mode === "build"} onClick={() => setMode("build")}>⌘ <span>Build a product<small>Explore architecture decisions</small></span></button>
        <button type="button" aria-pressed={mode === "hire"} onClick={() => setMode("hire")}>◎ <span>Hiring / HR<small>Find relevant skills & experience</small></span></button>
      </div>
      {mode === "build" ? <div className={styles.lab}>
        <aside className={styles.controls}><div className={styles.controlHeading}><h3>Shape the brief</h3><button type="button" onClick={() => {setInput(initialInput); setNode(0); setStep(-1);setCopied("");}}>Reset</button></div>
          <Choice label="Product type" value={input.product} options={productTypes} onChange={v => update("product",v)} />
          <Choice label="Traffic" value={input.traffic} options={trafficLevels} onChange={v => update("traffic",v)} />
          <Choice label="Deadline" value={input.deadline} options={deadlines} onChange={v => update("deadline",v)} />
          <Choice label="Priority" value={input.priority} options={priorities} onChange={v => update("priority",v)} />
          <p className={styles.note}>An illustrative delivery plan—not a quote or a claim about an existing system.</p>
        </aside>
        <div className={styles.output}>
          <div className={styles.outputHeader}><div><p className={styles.eyebrow}>Architecture Lab</p><h3>{input.product} foundation</h3></div><span>{input.deadline} · {input.priority}</span></div>
          <div className={styles.flow} aria-label="Explore system layers">{plan.diagram.map((label,i) => <button type="button" key={label} aria-pressed={node === i} onClick={() => setNode(i)}><span aria-hidden="true">{["◉","⌘","▤","⇄","◷"][i]}</span>{label}<small>{i === step ? "Request here" : "Explore layer"}</small></button>)}</div>
          <div className={styles.inspector} aria-live="polite"><strong>{plan.diagram[node]}</strong><p>{nodeNotes[node]}</p><span>{plan.stack[node]}</span></div>
          <div className={styles.simulator}><div><strong>Follow a request</strong><p role="status">{step < 0 ? "Step through an illustrative request journey." : ["A visitor submits an action.","The API validates the request and permissions.","The database reads or stores the business record.","Background work is queued where needed.","Logs and metrics record the result."][step]}</p></div><button type="button" onClick={() => { const next = (step+1)%5;setStep(next);setNode(next); }}>{step < 0 ? "Start walkthrough" : step === 4 ? "Replay" : "Next step"} →</button></div>
          <div className={styles.plan}><h4>Your suggested stack</h4><ul>{plan.stack.map(item => <li key={item}>{item}</li>)}</ul></div>
          <div className={styles.details}><details open><summary>Why these decisions?</summary><ul>{plan.decisions.map(item => <li key={item}>{item}</li>)}</ul></details><details><summary>What are the trade-offs?</summary><ul>{plan.tradeoffs.map(item => <li key={item}>{item}</li>)}</ul></details></div>
          <div className={styles.actions}><button type="button" onClick={discuss}>Discuss this plan ↗</button><button type="button" onClick={copy}>Copy brief</button></div><p className={styles.note} role="status">{copied}</p>
        </div>
      </div> : <div className={styles.hiring}>
        <div><p className={styles.eyebrow}>A quick recruiter walkthrough</p><h3>What role are you hiring for?</h3><div className={styles.roles}>{roles.map((item,i) => <button key={item.name} type="button" aria-pressed={role === i} onClick={() => setRole(i)}>{item.name} <span aria-hidden="true">↗</span></button>)}</div><a href="/dev.pdf" download>Download Resume ↓</a><p className={styles.note}>Mumbai, India · Open to opportunities</p></div>
        <div className={styles.roleDetail} aria-live="polite"><span className={styles.eyebrow}>Relevant experience</span><h3>{project.title}</h3><p>{selectedRole.evidence}</p><ul className={styles.tags}>{selectedRole.skills.map(skill => <li key={skill}>{skill}</li>)}</ul><a className={styles.projectLink} href={project.liveUrl} target="_blank" rel="noreferrer"><img src={project.image} alt={project.imageAlt} width="1440" height="1000" /><span>Explore the public website ↗</span></a><details><summary>An interview conversation starter</summary><p>{selectedRole.question}</p></details><div className={styles.actions}><button type="button" onClick={discuss}>Discuss this role ↗</button><a href="mailto:mulaniakil154@gmail.com?subject=Interview%20invitation">Email an invitation</a></div></div>
      </div>}
    </div>
  </section>;
}

function Choice<T extends string>({label,value,options,onChange}:{label:string;value:T;options:readonly T[];onChange:(value:T)=>void}) {
  return <fieldset className={styles.choiceGroup}><legend>{label}</legend><div className={styles.choiceRow}>{options.map(option => <button type="button" key={option} aria-pressed={option===value} onClick={() => onChange(option)}>{option}</button>)}</div></fieldset>;
}

