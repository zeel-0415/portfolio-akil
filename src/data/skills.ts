export type Skill = {
  name: string;
  primary?: boolean;
  qualifier?: "Familiar" | "Project-based";
};

export type SkillGroup = {
  title: string;
  description: string;
  skills: Skill[];
};

export const skillGroups: SkillGroup[] = [
  {
    title: "Frontend",
    description: "Responsive interfaces and application workflows connected to production backends.",
    skills: [
      { name: "JavaScript", primary: true },
      { name: "React.js", primary: true },
      { name: "Inertia.js" },
      { name: "HTML5" },
      { name: "CSS3" },
      { name: "Bootstrap" },
    ],
  },
  {
    title: "Backend",
    description: "Business logic, authentication, webhooks and maintainable server-side applications.",
    skills: [
      { name: "PHP", primary: true },
      { name: "Laravel", primary: true },
      { name: "Node.js" },
      { name: "Flask" },
      { name: "Django" },
      { name: "Java" },
    ],
  },
  {
    title: "Databases",
    description: "Relational data modeling, query-backed features and application persistence.",
    skills: [
      { name: "MySQL", primary: true },
      { name: "SQL", primary: true },
      { name: "SQLite" },
      { name: "MongoDB" },
    ],
  },
  {
    title: "Integrations & DevOps",
    description: "Production integrations, deployment support, analytics and incident troubleshooting.",
    skills: [
      { name: "REST APIs", primary: true },
      { name: "Webhooks" },
      { name: "GoKwik" },
      { name: "Razorpay" },
      { name: "Vinculum ERP" },
      { name: "Prozo / Proship" },
      { name: "Wify TMS" },
      { name: "GA4 & GTM" },
      { name: "Git & GitHub" },
      { name: "Postman" },
      { name: "Linux & Apache" },
      { name: "Cloudflare" },
      { name: "cPanel" },
      { name: "AWS", qualifier: "Familiar" },
      { name: "Docker", qualifier: "Familiar" },
      { name: "CI/CD", qualifier: "Familiar" },
    ],
  },
  {
    title: "AI / ML",
    description: "Project-based exploration through code analysis and physics-informed problem solving.",
    skills: [
      { name: "Python" },
      { name: "TensorFlow", qualifier: "Project-based" },
      { name: "AST & NLP", qualifier: "Project-based" },
      { name: "AI/ML Basics", qualifier: "Project-based" },
    ],
  },
];
