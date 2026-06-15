export const navLinks = [
  { href: "#home", label: "Home" },
  { href: "#about", label: "About" },
  { href: "#skills", label: "Skills" },
  { href: "#projects", label: "Projects" },
  { href: "#services", label: "Services" },
  { href: "#experience", label: "Experience" },
  { href: "#blog", label: "Blog" },
  { href: "#contact", label: "Contact" },
];

export const typingRoles = [
  "Software Engineer",
  "SaaS Developer",
  "Backend Engineer",
  "Cloud Engineer",
  "DevOps Engineer",
  "Tech Entrepreneur",
];

export const stats = [
  { label: "Years Experience", value: 5, suffix: "+" },
  { label: "Projects Completed", value: 50, suffix: "+" },
  { label: "Technologies Mastered", value: 30, suffix: "+" },
  { label: "Happy Clients", value: 25, suffix: "+" },
];

export const skillCategories = [
  {
    name: "Frontend",
    skills: [
      { name: "React", level: 95 },
      { name: "Next.js", level: 92 },
      { name: "TypeScript", level: 90 },
      { name: "JavaScript", level: 95 },
      { name: "HTML", level: 98 },
      { name: "CSS", level: 92 },
      { name: "Tailwind", level: 94 },
    ],
  },
  {
    name: "Backend",
    skills: [
      { name: "Java", level: 90 },
      { name: "Kotlin", level: 85 },
      { name: "Spring Boot", level: 88 },
      { name: "Python", level: 87 },
      { name: "Node.js", level: 92 },
      { name: "Express", level: 90 },
    ],
  },
  {
    name: "Database",
    skills: [
      { name: "PostgreSQL", level: 90 },
      { name: "MySQL", level: 88 },
      { name: "MongoDB", level: 85 },
      { name: "Redis", level: 82 },
    ],
  },
  {
    name: "DevOps",
    skills: [
      { name: "Docker", level: 90 },
      { name: "Nginx", level: 85 },
      { name: "Linux", level: 88 },
      { name: "Git", level: 95 },
      { name: "GitHub Actions", level: 88 },
      { name: "DigitalOcean", level: 85 },
      { name: "CI/CD", level: 90 },
    ],
  },
  {
    name: "Cloud",
    skills: [
      { name: "AWS", level: 88 },
      { name: "Azure", level: 80 },
      { name: "Google Cloud", level: 78 },
    ],
  },
];

export type ProjectCategory = "All" | "SaaS" | "Healthcare" | "Cloud" | "Enterprise" | "ERP";

export interface Project {
  id: string;
  title: string;
  description: string;
  category: Exclude<ProjectCategory, "All">;
  technologies: string[];
  features: string[];
  githubUrl: string;
  liveUrl: string;
  gradient: string;
}

export const projects: Project[] = [
  {
    id: "ecommerce-saas",
    title: "Multi-Tenant eCommerce SaaS",
    description:
      "A comprehensive multi-tenant eCommerce platform enabling merchants to launch online stores with POS integration, subscription billing, and inventory management.",
    category: "SaaS",
    technologies: ["Next.js", "Spring Boot", "PostgreSQL", "Redis", "Stripe", "Docker"],
    features: [
      "POS Integration",
      "Subscription Plans",
      "Merchant Payment Methods",
      "Inventory Management",
      "Order Management",
    ],
    githubUrl: "https://github.com/ropykevin",
    liveUrl: "#",
    gradient: "from-blue-500 to-purple-600",
  },
  {
    id: "healthcare-platform",
    title: "Healthcare Management Platform",
    description:
      "End-to-end healthcare management system with patient records, appointment scheduling, billing, and telemedicine capabilities.",
    category: "Healthcare",
    technologies: ["React", "Node.js", "MongoDB", "AWS", "WebRTC"],
    features: [
      "Patient Records",
      "Appointment Scheduling",
      "Telemedicine",
      "Billing Integration",
      "Analytics Dashboard",
    ],
    githubUrl: "https://github.com/ropykevin",
    liveUrl: "#",
    gradient: "from-cyan-500 to-blue-600",
  },
  {
    id: "cloud-deployment",
    title: "Cloud Deployment Automation System",
    description:
      "Infrastructure-as-code platform automating cloud deployments with CI/CD pipelines, monitoring, and rollback capabilities.",
    category: "Cloud",
    technologies: ["Python", "Docker", "Kubernetes", "Terraform", "GitHub Actions"],
    features: [
      "IaC Templates",
      "Auto Scaling",
      "CI/CD Pipelines",
      "Monitoring & Alerts",
      "One-Click Rollback",
    ],
    githubUrl: "https://github.com/ropykevin",
    liveUrl: "#",
    gradient: "from-emerald-500 to-teal-600",
  },
  {
    id: "enterprise-api",
    title: "Enterprise API Platform",
    description:
      "Scalable API gateway and microservices platform with authentication, rate limiting, and comprehensive developer documentation.",
    category: "Enterprise",
    technologies: ["Java", "Spring Boot", "Kafka", "PostgreSQL", "Redis", "Nginx"],
    features: [
      "API Gateway",
      "OAuth 2.0 Auth",
      "Rate Limiting",
      "Developer Portal",
      "Real-time Analytics",
    ],
    githubUrl: "https://github.com/ropykevin",
    liveUrl: "#",
    gradient: "from-violet-500 to-purple-600",
  },
  {
    id: "business-erp",
    title: "Business ERP System",
    description:
      "Comprehensive ERP solution covering finance, HR, inventory, CRM, and reporting for growing businesses.",
    category: "ERP",
    technologies: ["Kotlin", "Spring Boot", "MySQL", "React", "Docker"],
    features: [
      "Financial Management",
      "HR & Payroll",
      "Inventory Control",
      "CRM Integration",
      "Custom Reports",
    ],
    githubUrl: "https://github.com/ropykevin",
    liveUrl: "#",
    gradient: "from-orange-500 to-red-600",
  },
];

export const projectCategories: ProjectCategory[] = ["All", "SaaS", "Healthcare", "Cloud", "Enterprise", "ERP"];

export const services = [
  {
    icon: "Globe",
    title: "Custom Web Development",
    description: "Modern, responsive web applications built with cutting-edge technologies and best practices.",
  },
  {
    icon: "Layers",
    title: "SaaS Development",
    description: "End-to-end SaaS platform development from architecture to deployment and scaling.",
  },
  {
    icon: "Server",
    title: "Backend Development",
    description: "Robust, scalable backend systems with clean architecture and optimized performance.",
  },
  {
    icon: "Plug",
    title: "API Development",
    description: "RESTful and GraphQL APIs with comprehensive documentation and security best practices.",
  },
  {
    icon: "Cloud",
    title: "Cloud Infrastructure",
    description: "Cloud architecture design, migration, and optimization on AWS, Azure, and GCP.",
  },
  {
    icon: "Box",
    title: "Docker & DevOps",
    description: "Containerization, CI/CD pipelines, and infrastructure automation for seamless deployments.",
  },
  {
    icon: "Database",
    title: "Database Design",
    description: "Efficient database schemas, optimization, and migration strategies for any scale.",
  },
  {
    icon: "MessageSquare",
    title: "Technical Consulting",
    description: "Expert guidance on architecture decisions, technology selection, and team scaling.",
  },
  {
    icon: "GraduationCap",
    title: "Software Training",
    description: "Hands-on training programs for teams on modern development practices and tools.",
  },
];

export const experience = [
  {
    year: "2024 — Present",
    title: "Senior Full Stack Engineer & SaaS Architect",
    company: "Independent / Freelance",
    description:
      "Architecting and building multi-tenant SaaS platforms, cloud infrastructure, and enterprise solutions for clients across Africa and globally.",
    technologies: ["Next.js", "Spring Boot", "AWS", "Docker", "PostgreSQL"],
  },
  {
    year: "2022 — 2024",
    title: "Full Stack Software Engineer",
    company: "Tech Startup",
    description:
      "Led development of healthcare and eCommerce platforms, implementing microservices architecture and CI/CD pipelines.",
    technologies: ["React", "Node.js", "MongoDB", "Kubernetes", "Azure"],
  },
  {
    year: "2020 — 2022",
    title: "Backend Developer",
    company: "Software Company",
    description:
      "Built enterprise APIs and ERP modules, optimized database performance, and established DevOps practices.",
    technologies: ["Java", "Spring Boot", "MySQL", "Redis", "Docker"],
  },
  {
    year: "2019 — 2020",
    title: "Junior Software Developer",
    company: "Digital Agency",
    description:
      "Developed client web applications, learned cloud fundamentals, and contributed to team agile processes.",
    technologies: ["JavaScript", "Python", "HTML/CSS", "Git", "Linux"],
  },
];

export const blogPosts = [
  {
    id: "saas-architecture",
    title: "Building Scalable Multi-Tenant SaaS Architecture",
    excerpt:
      "A deep dive into designing multi-tenant SaaS platforms with proper data isolation, tenant provisioning, and billing integration.",
    category: "Software Architecture",
    date: "May 2025",
    readTime: "8 min read",
  },
  {
    id: "devops-cicd",
    title: "Modern CI/CD Pipelines with GitHub Actions",
    excerpt:
      "How to set up production-ready CI/CD pipelines with automated testing, Docker builds, and zero-downtime deployments.",
    category: "DevOps",
    date: "April 2025",
    readTime: "6 min read",
  },
  {
    id: "cloud-cost-optimization",
    title: "Cloud Cost Optimization Strategies for Startups",
    excerpt:
      "Practical strategies to reduce cloud infrastructure costs without sacrificing performance or reliability.",
    category: "Cloud",
    date: "March 2025",
    readTime: "5 min read",
  },
  {
    id: "saas-business",
    title: "From Idea to MVP: Launching a SaaS Product",
    excerpt:
      "Lessons learned from building and launching SaaS products — from market validation to first paying customers.",
    category: "SaaS Business",
    date: "February 2025",
    readTime: "10 min read",
  },
];

export const testimonials = [
  {
    id: "1",
    name: "Sarah Mwangi",
    role: "CEO, TechVentures Africa",
    content:
      "Ropy delivered an exceptional SaaS platform that exceeded our expectations. His technical expertise and attention to detail are unmatched.",
    avatar: "SM",
  },
  {
    id: "2",
    name: "James Ochieng",
    role: "CTO, HealthTech Solutions",
    content:
      "Working with Ropy on our healthcare platform was transformative. He architected a system that scales beautifully and handles complex workflows.",
    avatar: "JO",
  },
  {
    id: "3",
    name: "Amara Patel",
    role: "Founder, CloudScale Inc",
    content:
      "Ropy's cloud infrastructure expertise saved us months of development time. His DevOps automation is production-grade and reliable.",
    avatar: "AP",
  },
];
