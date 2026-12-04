export type ProjectCategory =
  | "All"
  | "Architecture & .NET"
  | "TypeScript"
  | "Full-Stack & Mobile";

export interface PortfolioProject {
  id: string;
  title: string;
  repoName?: string;
  category: Exclude<ProjectCategory, "All">;
  year: string;
  summary: string;
  architectureNotes: string[];
  stack: string[];
  repoUrl?: string;
  liveUrl?: string;
  image?: string;
  imageAlt?: string;
  featured?: boolean;
  metrics?: string;
  stars?: number;
  forks?: number;
  language?: string;
  updatedAt?: string;
}

export interface ExperienceItem {
  id: string;
  role: string;
  company: string;
  period: string;
  location: string;
  logo: string;
  summary: string;
  highlights: string[];
  stack: string[];
}

export interface EducationItem {
  id: string;
  degree: string;
  institution: string;
  shortName: string;
  period: string;
  logo: string;
  summary: string;
  highlights: string[];
}

export interface CertificationItem {
  id: string;
  title: string;
  issuer: string;
  year?: string;
  summary: string;
  logo?: string;
}

export interface TechDomain {
  id: string;
  index: string;
  title: string;
  description: string;
  skills: string[];
}

export interface EngineeringPillar {
  id: string;
  index: string;
  title: string;
  subtitle: string;
  description: string;
  practices: string[];
}

export const PROFILE = {
  name: "Sanjit Majumdar",
  role: "Senior Software Engineer",
  tagline: "Enterprise .NET · Angular · SQL Server · Technical Leadership",
  headline: "Architecting high-traffic enterprise systems built to scale.",
  lead: "Senior Software Engineer with 7+ years of experience building and scaling enterprise-grade web applications using .NET, Angular, and SQL Server — delivering data-intensive systems for international clients, driving measurable performance gains, and leading cross-functional engineering teams.",
  location: "Bangladesh",
  currentCompany: "Brain Station 23 PLC",
  email: "sanjit.majumdar.201312@gmail.com",
  phone: "+880 1927025242",
  phoneHref: "+8801927025242",
  resumePdfUrl: "/assets/aistudio/Sanjit_Majumdar_SSE_II_3d7ca5ca.pdf",
  resumePdfFilename: "Sanjit_Majumdar_Senior_Software_Engineer_CV.pdf",
  website: "https://sanjit-majumdar.xyz",
  githubUsername: "Sanjit12",
  careerDirection:
    "Progressed from individual contributor to technical team leader of a 7-member cross-functional squad (4 engineers, 3 QA) — combining clean backend architecture, frontend performance tuning, delivery ownership, and mentoring.",
  socials: [
    {
      label: "GitHub",
      handle: "@Sanjit12",
      href: "https://github.com/sanjit12",
    },
    {
      label: "LinkedIn",
      handle: "sanjit-majumdar",
      href: "https://www.linkedin.com/in/sanjit-majumdar/",
    },
    {
      label: "Stack Overflow",
      handle: "sanjit-majumdar",
      href: "https://stackoverflow.com/users/6638474/sanjit-majumdar",
    },
    {
      label: "GitLab",
      handle: "@sanjit12",
      href: "https://gitlab.com/sanjit12",
    },
    {
      label: "Medium",
      handle: "@sanjit12",
      href: "https://medium.com/@sanjit12",
    },
  ],
};

export const IMPACT_METRICS = [
  {
    value: "7+",
    unit: "Years",
    label: "Enterprise Delivery",
    context: "Production .NET, Angular & SQL Server systems for international clients",
  },
  {
    value: "~35%",
    unit: "Faster",
    label: "Response Performance",
    context: "Measured runtime speedup with ~25% lower production memory usage",
  },
  {
    value: "10,000+",
    unit: "Users",
    label: "Active Scale",
    context: "Data-heavy Angular & Syncfusion interfaces serving Norwegian clients",
  },
  {
    value: "7-Member",
    unit: "Squad",
    label: "Technical Leadership",
    context: "Leading 4 engineers & 3 QA across 5+ platforms and 10+ plugins",
  },
];

export const KEY_ACHIEVEMENTS: string[] = [
  "Drove measurable system improvements, achieving ~35% faster response times and ~25% lower memory usage in production environments.",
  "Enabled business scalability by automating critical e-commerce workflows through 10+ custom nopCommerce plugins and ERP integrations across 5+ platforms.",
  "Successfully delivered and sustained large-scale, user-facing Angular and .NET systems serving 10,000+ active users for international (Norwegian) clients.",
  "Progressed from individual contributor to technical team leader of a 7-member cross-functional team (4 engineers, 3 QA), owning delivery, mentoring, and quality standards.",
];

export const TECH_DOMAINS: TechDomain[] = [
  {
    id: "backend",
    index: "01",
    title: "Backend & Architecture",
    description:
      "Designing clean, maintainable .NET services, custom commerce extensions, ERP integrations, and high-throughput APIs.",
    skills: [
      ".NET",
      ".NET Core",
      "C#",
      "ASP.NET Core",
      "REST APIs",
      "Clean Architecture",
      "Performance Tuning",
      "nopCommerce",
      "Shopify Plugins",
    ],
  },
  {
    id: "frontend",
    index: "02",
    title: "Frontend & Data-Heavy UI",
    description:
      "Engineering responsive, accessible enterprise Angular applications with complex interactive data grids and workflows.",
    skills: [
      "Angular",
      "TypeScript",
      "Syncfusion",
      "RxJS",
      "HTML5 & CSS3",
      "Responsive UI",
      "Accessibility",
      "Tailwind CSS",
    ],
  },
  {
    id: "data",
    index: "03",
    title: "Database & Query Performance",
    description:
      "Structuring scalable relational schemas, tuning execution plans, and optimizing high-volume transactional queries.",
    skills: [
      "SQL Server",
      "Query Optimization",
      "Indexing",
      "Database Design",
      "PostgreSQL",
      "Elasticsearch",
      "Redis",
    ],
  },
  {
    id: "practices",
    index: "04",
    title: "Delivery, Tooling & Leadership",
    description:
      "Leading Agile squads through Azure Boards, structured code reviews, CI/CD pipelines, and containerized operations.",
    skills: [
      "Azure Boards",
      "Git & GitHub",
      "Code Reviews",
      "Agile / Scrum",
      "CI/CD",
      "Docker",
      "Kubernetes",
      "Team Mentoring",
    ],
  },
];

export const ENGINEERING_PILLARS: EngineeringPillar[] = [
  {
    id: "problem",
    index: "01",
    title: "Problem Framing",
    subtitle: "Clarity before implementation",
    description:
      "Translate complex international client operations and ERP requirements into clean domain boundaries, clear acceptance criteria, and measurable operational impact.",
    practices: [
      "Auditing manual client workflows to design automated platform extensions",
      "Defining explicit REST & ERP integration contracts before sprint execution",
      "Balancing short-term delivery timelines against long-term maintainability",
    ],
  },
  {
    id: "architecture",
    index: "02",
    title: "Clean Architecture",
    subtitle: "Built for extensibility",
    description:
      "Structure .NET backend services, plugin ecosystems, and modular Angular workspaces so cross-functional teams can iterate safely without regressions.",
    practices: [
      "Clean Architecture service boundaries in .NET Core & C#",
      "10+ modular nopCommerce plugins & Shopify extensions isolating custom logic",
      "Accessible, responsive Angular + Syncfusion components for dense enterprise data",
    ],
  },
  {
    id: "performance",
    index: "03",
    title: "Performance & Reliability",
    subtitle: "Evidence-driven optimization",
    description:
      "Profile backend execution paths, SQL Server query plans, and frontend rendering pipelines to eliminate latency and memory pressure at 10,000+ user scale.",
    practices: [
      "Delivered ~35% faster response times and ~25% lower memory usage in production",
      "Targeted SQL Server indexing, query rewriting, and payload reduction",
      "Frontend change-detection and data-grid tuning for complex Syncfusion views",
    ],
  },
  {
    id: "leadership",
    index: "04",
    title: "Cross-Functional Leadership",
    subtitle: "Delivery, mentoring & quality",
    description:
      "Lead engineering and QA collaboration end-to-end — managing sprint execution in Azure Boards, mentoring engineers, and upholding production quality standards.",
    practices: [
      "Leading a 7-member cross-functional team (4 engineers, 3 QA) across releases",
      "Enforcing rigorous code reviews, CI/CD discipline, and Agile/Scrum cadence",
      "Mentoring engineers from task execution toward architectural ownership",
    ],
  },
];

export const EXPERIENCES: ExperienceItem[] = [
  {
    id: "bs23",
    role: "Senior Software Engineer",
    company: "Brain Station 23 PLC",
    period: "Nov 2018 – Present",
    location: "Dhaka, Bangladesh",
    logo: "/images/bs23.png",
    summary:
      "Senior full-stack engineer and technical team lead delivering enterprise-grade .NET, Angular, and SQL Server web applications, ERP integrations, and custom e-commerce plugins for international clients.",
    highlights: [
      "Designed, built, and maintained enterprise-scale Angular applications for international (Norwegian) clients, supporting 10,000+ active users with complex, data-heavy interfaces using Syncfusion.",
      "Led full-stack development and ERP integrations across 5+ e-commerce platforms using .NET Core, C#, Angular, SQL Server, and nopCommerce.",
      "Architected and delivered 10+ custom nopCommerce plugins, automating client workflows and significantly reducing manual operational effort.",
      "Developed and maintained a Shopify plugin application handling product image management and inventory workflows.",
      "Improved production system performance by ~35% and reduced memory consumption by ~25% through targeted backend and frontend optimizations.",
      "Led a 7-member cross-functional team (4 engineers, 3 QA), managing delivery through Azure Boards and enforcing high code quality via reviews and mentoring.",
    ],
    stack: [
      ".NET Core",
      "C#",
      "Angular",
      "TypeScript",
      "Syncfusion",
      "SQL Server",
      "nopCommerce",
      "Shopify",
      "Azure Boards",
      "CI/CD",
    ],
  },
  {
    id: "freepixels",
    role: "Game Developer Intern",
    company: "Free Pixels Ltd.",
    period: "Sep 2018 – Oct 2018",
    location: "Bangladesh",
    logo: "/images/freepixels.jpeg",
    summary:
      "Built interactive browser games using modern JavaScript frameworks, focusing on responsive gameplay loops and modular state management.",
    highlights: [
      "Implemented 2D gameplay mechanics, asset pipelines, and real-time input handling in JavaScript.",
      "Collaborated with designers and engineers to deliver playable prototypes on rapid iteration cycles.",
    ],
    stack: ["JavaScript", "HTML5 Canvas", "Game Frameworks", "Git"],
  },
];

export const EDUCATION: EducationItem[] = [
  {
    id: "gstu",
    degree: "B.Sc. in Computer Science & Engineering",
    institution: "Gopalganj Science and Technology University (GSTU)",
    shortName: "GSTU",
    period: "Graduated 2017",
    logo: "/images/bsmrstu.jpeg",
    summary:
      "Strong academic grounding in algorithms, data structures, relational database design, and full-stack software engineering across 6+ projects.",
    highlights: [
      "Awarded Best Desktop Development Prize for software engineering excellence.",
      "Active collegiate competitive programmer solving algorithmic benchmarks on UVa Online Judge.",
    ],
  },
];

export const CERTIFICATIONS: CertificationItem[] = [
  {
    id: "acmp",
    title: "ACMP 4.0 — Advanced Certificate for Management Professionals",
    issuer: "Management & Leadership Program",
    year: "2023",
    summary:
      "Advanced management certification covering technical project governance, cross-functional leadership, and strategic delivery.",
    logo: "/images/acmp.png",
  },
  {
    id: "nopcommerce",
    title: "nopCommerce Certified Developer",
    issuer: "nopCommerce Official Certification",
    year: "2022",
    summary:
      "Verified expertise in .NET Core e-commerce architecture, custom plugin engineering, performance optimization, and ERP integrations.",
  },
  {
    id: "leadership",
    title: "Advanced Leadership Training",
    issuer: "Engineering & Team Leadership",
    summary:
      "Focused training in technical team leadership, coaching engineers and QA specialists, stakeholder alignment, and delivery ownership.",
  },
  {
    id: "lict-java",
    title: "LICT Java Top-Up IT Training",
    issuer: "Leveraging ICT (LICT) Certification",
    summary:
      "Industry-aligned training in object-oriented architecture, backend engineering, and relational database development.",
    logo: "/images/java.jpeg",
  },
];

export const INITIAL_PROJECTS: PortfolioProject[] = [
  {
    id: "enterprise-platform",
    title: "Norwegian Enterprise Web Platform",
    category: "Architecture & .NET",
    year: "2019 – Present",
    featured: true,
    image: "/images/project-enterprise.jpg",
    imageAlt:
      "Architectural brushed steel and smoked glass composition representing modular enterprise systems",
    metrics: "10,000+ active users · ~35% faster · ~25% less memory",
    summary:
      "Enterprise-scale Angular and .NET applications built for international (Norwegian) clients, powering data-intensive Syncfusion interfaces with high reliability.",
    architectureNotes: [
      "Designed and maintained complex data-heavy Angular & Syncfusion user interfaces supporting 10,000+ active users with responsive UI and accessibility.",
      "Profiled backend .NET services, SQL Server indexing/queries, and Angular rendering to achieve ~35% faster response times and ~25% lower memory usage.",
      "Led a 7-member cross-functional squad (4 engineers, 3 QA) via Azure Boards, enforcing code review standards and CI/CD delivery reliability.",
    ],
    stack: [
      ".NET",
      "C#",
      "Angular",
      "TypeScript",
      "Syncfusion",
      "SQL Server",
      "Azure Boards",
      "CI/CD",
    ],
  },
  {
    id: "queuer",
    repoName: "QueueR",
    title: "QueueR — Virtual Queueing System",
    category: "TypeScript",
    year: "2026",
    featured: true,
    image: "/images/project-queuer.jpg",
    imageAlt:
      "Minimalist isometric visualization of structured virtual queueing pathways",
    metrics: "Active TypeScript build · Real-time queue flow",
    summary:
      "A modern virtual queueing web application designed to streamline customer check-ins, live wait-position tracking, and service counter orchestration.",
    architectureNotes: [
      "Designed with strict TypeScript domain models for queue states, ticket issuance, and wait-time transitions.",
      "Focused on low-friction mobile and desktop UX so visitors can join and monitor queues without physical lines.",
    ],
    stack: ["TypeScript", "Modern Web UI", "State Management"],
    repoUrl: "https://github.com/Sanjit12/QueueR",
    language: "TypeScript",
    updatedAt: "2026-11-30",
  },
  {
    id: "writing-app",
    repoName: "Writing-App",
    title: "Focused Writing Studio",
    category: "TypeScript",
    year: "2026",
    featured: true,
    image: "/images/project-writing.jpg",
    imageAlt:
      "Minimalist editorial writing desk with archival notebook paper and natural window light",
    metrics: "Clean editorial UX · Zero-distraction drafting",
    summary:
      "A clean, distraction-free TypeScript writing application built for structured long-form drafting, clarity, and fast keyboard-driven editing.",
    architectureNotes: [
      "Prioritized typographic rhythm, responsive layout ergonomics, and instant local responsiveness.",
      "Structured modular editor components for maintainable formatting and document persistence.",
    ],
    stack: ["TypeScript", "UI Architecture", "Web Standards"],
    repoUrl: "https://github.com/Sanjit12/Writing-App",
    language: "TypeScript",
    updatedAt: "2026-11-23",
  },
  {
    id: "nopcommerce-erp-suite",
    title: "Enterprise E-Commerce & ERP Integration Suite",
    category: "Architecture & .NET",
    year: "2019 – Present",
    metrics: "5+ commerce platforms · 10+ custom plugins",
    summary:
      "Full-stack development, ERP synchronization, and 10+ custom nopCommerce plugins automating operational workflows across 5+ international e-commerce platforms.",
    architectureNotes: [
      "Architected and delivered 10+ custom nopCommerce plugins using .NET Core, C#, and SQL Server to automate order, catalog, and fulfillment workflows.",
      "Led end-to-end ERP integrations synchronizing inventory, pricing, and customer records with resilient error handling.",
      "Significantly reduced manual operational overhead for client teams while maintaining clean upgrade paths.",
    ],
    stack: [".NET Core", "C#", "nopCommerce", "Angular", "SQL Server", "ERP APIs"],
  },
  {
    id: "shopify-media-inventory",
    title: "Shopify Media & Inventory Plugin",
    category: "Architecture & .NET",
    year: "2021 – Present",
    metrics: "Automated product imagery & inventory sync",
    summary:
      "Custom Shopify plugin application handling automated product image management, media pipelines, and real-time inventory workflows for merchants.",
    architectureNotes: [
      "Engineered reliable media upload, transformation, and catalog synchronization pipelines integrated with Shopify APIs.",
      "Built resilient background sync and error recovery for merchant inventory updates.",
    ],
    stack: ["Shopify APIs", ".NET Core", "C#", "REST APIs", "SQL Server"],
  },
  {
    id: "office-survivor",
    repoName: "OfficeSurvivor",
    title: "OfficeSurvivor",
    category: "TypeScript",
    year: "2026",
    summary:
      "An interactive TypeScript browser game exploring deterministic state transitions, responsive controls, and rapid gameplay iteration.",
    architectureNotes: [
      "Decoupled core game simulation state from rendering for smooth frame updates.",
      "Built in TypeScript to enforce clean entity contracts and predictable gameplay rules.",
    ],
    stack: ["TypeScript", "Interactive Canvas", "Game Loop Architecture"],
    repoUrl: "https://github.com/Sanjit12/OfficeSurvivor",
    language: "TypeScript",
    updatedAt: "2026-12-04",
  },
  {
    id: "my-online-store",
    repoName: "MyOnlineStore",
    title: "MyOnlineStore (.NET Commerce)",
    category: "Architecture & .NET",
    year: "2020",
    summary:
      "Full-stack e-commerce web application built with C# and .NET, implementing product catalog management, cart workflows, and structured backend architecture.",
    architectureNotes: [
      "Implemented clean MVC / repository patterns in C#/.NET for catalog, order processing, and inventory persistence.",
      "Designed relational schemas and server-side validation for transactional integrity.",
    ],
    stack: ["C#", ".NET", "SQL Server", "Clean Architecture"],
    repoUrl: "https://github.com/Sanjit12/MyOnlineStore",
    language: "C#",
    stars: 1,
    forks: 1,
    updatedAt: "2020-09-09",
  },
  {
    id: "oneweb",
    repoName: "oneweb",
    title: "OneWeb Knowledge Platform",
    category: "Full-Stack & Mobile",
    year: "2018",
    summary:
      "A collaborative Django web application enabling users to interact, share technical articles, and exchange knowledge in a unified community portal.",
    architectureNotes: [
      "Built full-stack user authentication, content publishing workflows, and interactive discussion threads with Django and Python 3.",
      "Paired server-rendered templates with JavaScript enhancements for snappy user feedback.",
    ],
    stack: ["Django", "Python 3", "JavaScript", "Relational DB"],
    repoUrl: "https://github.com/Sanjit12/oneweb",
    language: "JavaScript",
    stars: 1,
    updatedAt: "2018-08-25",
  },
  {
    id: "hall-information",
    repoName: "HallInformation",
    title: "University Hall Information System",
    category: "Full-Stack & Mobile",
    year: "2017",
    summary:
      "An Android application powered by Firebase to manage university residential hall seat allocations, vacancy availability, and student directory records.",
    architectureNotes: [
      "Integrated Firebase real-time synchronization for up-to-date seat occupancy and administrative lookups.",
      "Built structured Android views designed for quick field access by hall administrators and students.",
    ],
    stack: ["Java", "Android", "Firebase"],
    repoUrl: "https://github.com/Sanjit12/HallInformation",
    language: "Java",
    updatedAt: "2017-09-05",
  },
  {
    id: "uva-problems",
    repoName: "UVa-Solved-Problems",
    title: "UVa Competitive Programming Archive",
    category: "Full-Stack & Mobile",
    year: "2017",
    summary:
      "A curated collection of C++ algorithmic solutions for UVa Online Judge problems covering graph theory, dynamic programming, and number theory.",
    architectureNotes: [
      "Emphasizes time/space complexity discipline, edge-case testing, and clean C++ STL utilization.",
    ],
    stack: ["C++", "Algorithms", "Data Structures"],
    repoUrl: "https://github.com/Sanjit12/UVa-Solved-Problems",
    language: "C++",
    stars: 2,
    updatedAt: "2017-07-27",
  },
];

export const PROJECT_CATEGORIES: ProjectCategory[] = [
  "All",
  "Architecture & .NET",
  "TypeScript",
  "Full-Stack & Mobile",
];
