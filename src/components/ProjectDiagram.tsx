import styles from "./ProjectDiagram.module.css";

const diagrams: Record<string, string[]> = {
  "powermax-commerce": ["Storefront", "Laravel commerce core", "Payments · ERP · Shipping", "MySQL · Orders · Inventory"],
  "powerdesk-crm": ["Support workspace", "Laravel 11 · Outbox events", "Wify TMS · Webhooks", "MySQL persistence"],
  brandfuel: ["Content workflow", "Laravel · Roles · CMS", "Blogs · Services · FAQs", "MySQL · Git · cPanel"],
  celestiq: ["Scientific inputs", "Physics-informed modeling", "Model inference", "Exoplanet analysis"],
};

export default function ProjectDiagram({ slug, label }: { slug: string; label: string }) {
  return (
    <svg className={styles.diagram} viewBox="0 0 320 240" role="img" aria-label={label}>
      <path className={styles.connection} d="M160 56v128" />
      {diagrams[slug].map((text, index) => (
        <g key={text}>
          <rect className={index === 1 ? styles.core : styles.node} x="28" y={16 + index * 56} width="264" height="40" rx="10" />
          <text x="160" y={41 + index * 56} textAnchor="middle">{text}</text>
        </g>
      ))}
    </svg>
  );
}
