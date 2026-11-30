export const POWERMAX_END_DATE = "Nov 2026";

export type ExperienceEntry = {
  company: string;
  title: string;
  focus?: string;
  location: string;
  employmentType: "Full-time" | "Internship";
  dateLabel: string;
  startDate: string;
  endDate: string;
  featured?: boolean;
  highlights: string[];
  technologies: string[];
};

export const experience: ExperienceEntry[] = [
  {
    company: "Powermax Fitness (India) Pvt. Ltd.",
    title: "Web Developer",
    focus: "Full-Stack & E-commerce Development",
    location: "Mumbai, Maharashtra",
    employmentType: "Full-time",
    dateLabel: `Apr 2026 – ${POWERMAX_END_DATE}`,
    startDate: "2026-04",
    endDate: "2026-11",
    featured: true,
    highlights: [
      "Developed and maintained a live Laravel e-commerce platform covering product pages, cart, checkout, order management and the admin panel.",
      "Integrated GoKwik checkout and webhooks, Razorpay payments, Vinculum ERP order and per-product stock synchronization, and Prozo shipping estimates and tracking.",
      "Built webhook receivers with courier-to-order status mapping and duplicate-callback prevention for reliable cross-platform workflows.",
      "Built PowerDesk, an internal CRM and support system using Laravel 11 and Inertia React, including Wify TMS integration through an outbox pattern and webhook receiver.",
      "Implemented order-linked campaign attribution using UTM parameters, click IDs and first-touch cookies, with admin reporting and GA4 e-commerce tracking through Google Tag Manager.",
      "Resolved production incidents involving Apache worker exhaustion, Cloudflare 502/522 responses, WAF bot mitigation, cached CSRF/login failures and a session cart-ID bug.",
      "Led a page-by-page storefront redesign migration without changing backend business logic and removed duplicated CSS from campaign landing pages.",
      "Shipped a GLB product viewer, interactive calculators, rule-based recommendations, specification filters, customer reviews and a warranty page.",
      "Conducted technical SEO audits across product, category and shared templates while also supporting day-to-day IT requirements.",
    ],
    technologies: [
      "PHP",
      "Laravel",
      "React.js",
      "Inertia.js",
      "MySQL",
      "REST APIs",
      "Webhooks",
      "Apache",
      "Cloudflare",
    ],
  },
  {
    company: "Unified Mentor Private Limited",
    title: "Full Stack Developer Intern",
    location: "Mumbai, Maharashtra",
    employmentType: "Internship",
    dateLabel: "Jul 2025 – Oct 2025",
    startDate: "2025-07",
    endDate: "2025-10",
    highlights: [
      "Developed full-stack applications using React.js, Node.js and MySQL in an Agile team.",
      "Built and tested RESTful APIs with Postman and optimized database queries and caching for scalability.",
    ],
    technologies: ["React.js", "Node.js", "MySQL", "REST APIs", "Postman"],
  },
  {
    company: "Marqetrix Web Solutions",
    title: "Web Developer Intern",
    location: "Mumbai, Maharashtra",
    employmentType: "Internship",
    dateLabel: "Jan 2025 – Jun 2025",
    startDate: "2025-01",
    endDate: "2025-06",
    highlights: [
      "Built responsive web applications using HTML5, CSS3, JavaScript, PHP and Laravel.",
      "Improved page-load performance and on-page SEO while performing API testing and debugging.",
    ],
    technologies: ["PHP", "Laravel", "JavaScript", "HTML5", "CSS3"],
  },
];
