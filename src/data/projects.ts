export type ProjectCategory = "Professional" | "Full Stack" | "AI / ML";

export type Project = {
  slug: string;
  title: string;
  context: string;
  year: string;
  category: ProjectCategory;
  problem: string;
  approach: string;
  outcome: string;
  stack: string[];
  image: string;
  imageAlt: string;
  imageWidth?: number;
  imageHeight?: number;
  featured?: boolean;
  confidential?: boolean;
  github?: string;
  liveUrl?: string;
};

export const projects: Project[] = [
  {
    slug: "powermax-commerce",
    title: "Powermax E-commerce Platform",
    context: "Production commerce · Powermax Fitness",
    year: "2026",
    category: "Professional",
    problem:
      "Maintain and extend a live commerce platform spanning catalogue, cart, checkout, orders, inventory, shipping and analytics.",
    approach:
      "Developed Laravel features and integrated GoKwik, Razorpay, Vinculum ERP and Prozo through REST APIs and webhook workflows with duplicate-callback prevention.",
    outcome:
      "Supported production commerce workflows while resolving Apache, Cloudflare, CSRF, caching and session-related incidents.",
    stack: ["PHP", "Laravel", "MySQL", "REST APIs", "Webhooks", "Cloudflare"],
    image: "/projects/powermax-live.webp",
    imageAlt: "Powermax Fitness public storefront",
    featured: true,
    confidential: false,
    liveUrl: "https://powermaxfitness.net/",
  },
  {
    slug: "powerdesk-crm",
    title: "PowerDesk CRM",
    context: "Internal CRM & support system · Powermax Fitness",
    year: "2026",
    category: "Professional",
    problem:
      "Create an internal application that connects customer-support workflows with service-management events.",
    approach:
      "Built the application on Laravel 11 and Inertia React, integrating Wify TMS through an outbox pattern and webhook receiver.",
    outcome:
      "Delivered an internal CRM foundation for support operations and reliable cross-system event handling.",
    stack: ["Laravel 11", "Inertia.js", "React.js", "MySQL", "Outbox Pattern", "Webhooks"],
    image: "/projects/powerdesk-live.webp",
    imageAlt: "PowerDesk CRM public login screen",
    liveUrl: "https://crm.powermaxfitness.net/login",
    featured: true,
    confidential: true,
  },
  {
    slug: "brandfuel",
    title: "BrandFuel Website Rebuild",
    context: "CMS-based Laravel rebuild",
    year: "2026",
    category: "Full Stack",
    problem:
      "Replace a WordPress marketing site with a maintainable application and purpose-built content workflow.",
    approach:
      "Rebuilt it in Laravel, Bootstrap 5 and MySQL with role-based permissions, blogs, services, FAQs, rich-text editing, image uploads and SMTP password reset.",
    outcome:
      "Produced a custom CMS-backed application deployed to cPanel through a Git-based workflow.",
    stack: ["Laravel", "Bootstrap 5", "MySQL", "RBAC", "SMTP", "cPanel"],
    image: "/projects/brandfuel-live.webp",
    imageAlt: "BrandFuel public marketing website",
    liveUrl: "https://brandfuel.co.in/",
  },
  {
    slug: "codevisor",
    title: "CodeVisor",
    context: "AI-powered code analysis",
    year: "2024",
    category: "AI / ML",
    problem: "Make code optimization feedback available through an interactive web experience.",
    approach:
      "Combined AST and NLP analysis in a Python, TensorFlow and Flask service with a React.js frontend for real-time analysis.",
    outcome: "Built a working full-stack project that connects machine-learning analysis to a browser interface.",
    stack: ["Python", "TensorFlow", "Flask", "React.js", "AST", "NLP"],
    image: "/projects/codevisor.png",
    imageWidth: 413,
    imageHeight: 544,
    imageAlt: "CodeVisor code-analysis interface",
    github: "https://github.com/zeel-0415/CodeVisor",
  },
  {
    slug: "car-rental",
    title: "Car Rental Management System",
    context: "Database-backed rental operations",
    year: "2024",
    category: "Full Stack",
    problem: "Manage vehicles, rentals, payments and administrative workflows in one web application.",
    approach:
      "Designed a PHP and MySQL system with a normalized database, fleet management, payment processing and an admin dashboard.",
    outcome: "Delivered automated rental workflows backed by structured business logic and relational data.",
    stack: ["PHP", "MySQL", "JavaScript", "Database Design", "Admin Dashboard"],
    image: "/projects/car-rental.webp",
    imageAlt: "Car rental management system interface",
    github: "https://github.com/zeel-0415/Yasin_motors",
  },
  {
    slug: "celestiq",
    title: "Celestiq",
    context: "ISRO Bharatiya Antariksh Hackathon",
    year: "2026",
    category: "AI / ML",
    problem: "Explore exoplanet detection through a physics-informed artificial-intelligence approach.",
    approach: "Built a physics-informed AI platform as an entry for the ISRO Bharatiya Antariksh Hackathon 2026.",
    outcome: "Applied AI/ML fundamentals to a scientific problem in a hackathon setting.",
    stack: ["Python", "AI / ML", "Physics-informed Modeling"],
    image: "/projects/celestiq.svg",
    imageAlt: "Abstract visualization of orbital data for the Celestiq project",
  },
];
