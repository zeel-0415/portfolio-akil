import styles from "./EvidenceStrip.module.css";

const evidence = [
  ["Production", "Laravel commerce maintenance"],
  ["Integrations", "Payments, ERP, TMS & analytics"],
  ["Experience", "Full-time role + two internships"],
  ["Education", "B.Sc. Computer Science · 2025"],
] as const;

const EvidenceStrip = () => (
  <aside className={styles.strip} aria-label="Verified profile highlights">
    <div className={styles.inner}>
      {evidence.map(([label, detail]) => (
        <div className={styles.item} key={label}>
          <span>{label}</span>
          <strong>{detail}</strong>
        </div>
      ))}
    </div>
  </aside>
);

export default EvidenceStrip;
