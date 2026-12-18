import type { StaticImageData } from "next/image";
import developerPortraitHero from "@/src/assets/images/developer_portrait_hero_1797601424147.jpg";
import projectPharmacyPortal from "@/src/assets/images/project_pharmacy_portal_1797601426339.jpg";
import projectJudixoPlatform from "@/src/assets/images/project_judixo_platform_1797601424729.jpg";
import projectPortfolioShowcase from "@/src/assets/images/project_portfolio_showcase_1797601424179.jpg";
import projectFullstackCommerce from "@/src/assets/images/project_fullstack_commerce_1797601423680.jpg";

export interface SocialLink {
  label: string;
  href: string;
  platform: "github" | "linkedin" | "facebook";
}

export interface SkillCategory {
  id: string;
  title: string;
  subtitle: string;
  icon: "frontend" | "backend" | "database" | "tools";
  skills: string[];
}

export interface ExperienceItem {
  id: string;
  company: string;
  position: string;
  location: string;
  period: string;
  type: string;
  summary: string;
  responsibilities: string[];
  stack: string[];
}

export interface ProjectItem {
  id: string;
  title: string;
  category: "Full Stack" | "Frontend";
  year: string;
  summary: string;
  description: string;
  highlights: string[];
  technologies: string[];
  image: StaticImageData;
  imageAlt: string;
  liveUrl: string;
  githubUrl: string;
  featured?: boolean;
}

export interface AchievementItem {
  id: string;
  metric: string;
  title: string;
  description: string;
}

export const portfolioData = {
  profile: {
    name: "Lepharam Ramchiary",
    shortName: "Lepharam",
    title: "Full Stack Web Developer",
    tagline:
      "Engineering resilient web applications, accessible user interfaces, and reliable production deployments.",
    heroIntro:
      "I am a Full Stack Web Developer. I truly enjoy designing and building web applications that scale well and feel easy to use. I care about creating experiences that feel seamless. I like solving problems. I also focus on delivering solutions, all the way from frontend to backend.",
    email: "lepharamchiary@gmail.com",
    phone: "+91 91013 18307",
    location: "Naharlagun, Arunachal Pradesh, India",
    portrait: developerPortraitHero,
    portraitAlt:
      "Studio portrait of Lepharam Ramchiary, Full Stack Web Developer",
    socialLinks: [
      {
        label: "GitHub",
        href: "https://github.com/LepharamRamchiary",
        platform: "github",
      },
      {
        label: "LinkedIn",
        href: "https://www.linkedin.com/in/lepharam-ramchiary-576282215",
        platform: "linkedin",
      },
    ] as SocialLink[],
    heroHighlights: [
      { value: "2+ Years", label: "Full-Stack Production Engineering" },
      { value: "97%", label: "Peak Technical SEO Score" },
      { value: "25+", label: "Core Frameworks & Cloud Tools" },
      { value: "B.Tech", label: "CSE Graduate · JEC Assam 2023" },
    ],
  },

  about: {
    heading:
      "Bridging thoughtful frontend craft with dependable backend architecture.",
    paragraphs: [
      "I am a Full Stack Web Developer passionate about turning complex operational requirements into fast, scalable, and user-friendly web applications. Across both client-facing interfaces and server-side systems, I prioritize clean code structure, predictable state management, and measurable performance.",
      "My day-to-day engineering spans modern React and Next.js ecosystems on the frontend alongside Node.js, Express, PHP/Laravel, and Django on the backend. Beyond writing application logic, I handle relational and NoSQL database design, API integration, technical SEO optimization, and end-to-end VPS deployment using Nginx, Docker, and PM2.",
      "Whether collaborating on enterprise web platforms or delivering public-sector verification portals, I approach every problem methodically—balancing maintainability, accessibility, and real-world reliability.",
    ],
    pillars: [
      {
        title: "Frontend Engineering",
        detail:
          "Responsive, accessible interfaces in React, Next.js, TypeScript, Redux Toolkit, and Tailwind CSS with disciplined layout systems.",
      },
      {
        title: "Backend & API Design",
        detail:
          "Structured RESTful services and server logic using Node.js, Express.js, PHP, Laravel, and Django backed by SQL and NoSQL stores.",
      },
      {
        title: "Deployment & Reliability",
        detail:
          "Linux VPS provisioning, Nginx reverse-proxy routing, SSL configuration, PM2 process management, and containerized Docker workflows.",
      },
    ],
  },

  skillCategories: [
    {
      id: "frontend",
      title: "Frontend",
      subtitle: "UI Architecture & State",
      icon: "frontend",
      skills: [
        "HTML5",
        "CSS3",
        "JavaScript",
        "TypeScript",
        "React.js",
        "Next.js",
        "Redux Toolkit",
        "Tailwind CSS",
      ],
    },
    {
      id: "backend",
      title: "Backend",
      subtitle: "APIs & Server Frameworks",
      icon: "backend",
      skills: ["Node.js", "Express.js", "PHP", "Laravel", "Django"],
    },
    {
      id: "database",
      title: "Database",
      subtitle: "Relational & Document Stores",
      icon: "database",
      skills: ["MongoDB", "MySQL", "PostgreSQL", "SQLite"],
    },
    {
      id: "tools",
      title: "Tools & Technologies",
      subtitle: "DevOps, Cloud & Tooling",
      icon: "tools",
      skills: [
        "Git & GitHub",
        "Postman",
        "Docker",
        "AWS",
        "Nginx",
        "PM2",
        "Firebase",
        "Prisma",
      ],
    },
  ] as SkillCategory[],

  experiences: [
    {
      id: "crew-captivators",
      company: "Crew Captivators Solutions Pvt. Ltd.",
      position: "Full Stack Developer",
      location: "Naharlagun, Arunachal Pradesh",
      period: "2024 — Present",
      type: "Full-Time",
      summary:
        "Leading end-to-end engineering across production web platforms, from responsive frontend interfaces to backend API architecture and Linux VPS deployments.",
      responsibilities: [
        "Developing and maintaining full-stack web applications tailored for institutional and commercial clients.",
        "Building responsive, accessible user interfaces with React, Next.js, TypeScript, and Tailwind CSS.",
        "Designing and integrating RESTful APIs, relational database schemas, and validation workflows.",
        "Managing production server deployments, Nginx reverse-proxy configurations, SSL setup, and PM2 process monitoring.",
      ],
      stack: [
        "Next.js",
        "TypeScript",
        "Node.js",
        "Laravel",
        "PostgreSQL",
        "Nginx",
        "PM2",
      ],
    },
    {
      id: "bm-techlabs",
      company: "BM TechLabs Pvt. Ltd.",
      position: "Frontend Developer",
      location: "Assam / Remote",
      period: "2023 — 2024",
      type: "Full-Time",
      summary:
        "Focused on crafting high-performance frontend interfaces and integrating multi-endpoint backend services for client-facing web products.",
      responsibilities: [
        "Developed modular, reusable frontend interfaces using Next.js, React.js, and Tailwind CSS.",
        "Integrated backend REST APIs with structured loading, error, and form-validation states.",
        "Improved technical SEO, semantic markup, and Core Web Vitals across responsive viewports.",
      ],
      stack: [
        "Next.js",
        "React.js",
        "Tailwind CSS",
        "Redux Toolkit",
        "REST APIs",
      ],
    },
  ] as ExperienceItem[],

  projects: [
    {
      id: "appc-verification",
      title: "Arunachal Pradesh Pharmacy Council Verification Website",
      category: "Full Stack",
      year: "2024",
      featured: true,
      summary:
        "Official digital pharmacist registry and credential verification portal enabling instant public lookup, status validation, and high-visibility search performance.",
      description:
        "Engineered a production-grade public verification platform for the Arunachal Pradesh Pharmacy Council. The system streamlines pharmacist credential lookup, reduces manual verification bottlenecks, and adheres strictly to semantic accessibility and technical SEO best practices—achieving a 97% SEO audit score.",
      highlights: [
        "Instant registry search by license number and practitioner details with structured tabular results.",
        "Achieved a 97% SEO performance score through semantic HTML, structured metadata, and fast page loads.",
        "Deployed and hardened on a Linux VPS behind Nginx with PM2 process supervision.",
      ],
      technologies: [
        "Next.js",
        "TypeScript",
        "Node.js",
        "MySQL",
        "Tailwind CSS",
        "Nginx",
      ],
      image: projectPharmacyPortal,
      imageAlt:
        "Arunachal Pradesh Pharmacy Council Verification Website displayed on a laptop",
      liveUrl: "https://arunachalpharmacycouncil.example.com",
      githubUrl: "https://github.com/lepharam/appc-verification-portal",
    },
    {
      id: "judixo-platform",
      title: "Judixo Platform",
      category: "Full Stack",
      year: "2024",
      featured: true,
      summary:
        "Structured multi-workflow web platform featuring modular analytics dashboards, clean data tables, and API-driven operations.",
      description:
        "Developed core frontend and backend workflows for the Judixo Platform, prioritizing clean information density, predictable client-side state management, and reliable API orchestration across desktop and tablet viewports.",
      highlights: [
        "Modular dashboard architecture with multi-view filtering, responsive data tables, and clear status workflows.",
        "Unified REST API integration layer with robust client-side validation and error recovery.",
        "Optimized asset delivery and component rendering for snappy sub-second view transitions.",
      ],
      technologies: [
        "React.js",
        "Next.js",
        "Redux Toolkit",
        "Express.js",
        "PostgreSQL",
        "Prisma",
      ],
      image: projectJudixoPlatform,
      imageAlt: "Judixo Platform modern SaaS dashboard on a studio monitor",
      liveUrl: "https://judixo.example.com",
      githubUrl: "https://github.com/lepharam/judixo-platform",
    },
    {
      id: "personal-portfolio",
      title: "Personal Portfolio Website",
      category: "Frontend",
      year: "2025",
      summary:
        "Minimalist, architectural developer portfolio crafted with Next.js App Router, Tailwind CSS v4, Motion animations, and dual Light/Dark themes.",
      description:
        "Designed and engineered a personal engineering showcase emphasizing typographic hierarchy, high-contrast dual theming, keyboard-accessible interactive modals, and client-side PDF resume generation with zero server dependencies.",
      highlights: [
        "Responsive Swiss-inspired grid layout with smooth Motion transitions respecting reduced-motion preferences.",
        "Persistent Light/Dark mode switching without flash of unstyled content.",
        "Pure client-side resume PDF generator and validated interactive contact workflow.",
      ],
      technologies: [
        "Next.js",
        "TypeScript",
        "Tailwind CSS",
        "Motion",
        "Lucide Icons",
      ],
      image: projectPortfolioShowcase,
      imageAlt:
        "Personal portfolio website rendered on an aluminum laptop on a wooden desk",
      liveUrl: "#home",
      githubUrl: "https://github.com/lepharam/developer-portfolio",
    },
    {
      id: "inventory-commerce-suite",
      title: "Full Stack Inventory & Order Management Suite",
      category: "Full Stack",
      year: "2023",
      summary:
        "Multi-warehouse stock tracking, order pipeline, and reporting application engineered with Laravel, Django-ready REST patterns, and containerized deployment.",
      description:
        "Built an operational inventory and order management application for tracking SKU levels, low-stock thresholds, and fulfillment pipelines across multiple storage locations with clean tabular reporting.",
      highlights: [
        "Real-time inventory filtering across categories, stock status, and warehouse locations.",
        "Structured relational schema design across MySQL and PostgreSQL with automated migrations.",
        "Containerized deployment workflow using Docker alongside AWS and Nginx.",
      ],
      technologies: [
        "React.js",
        "Laravel",
        "PHP",
        "PostgreSQL",
        "Docker",
        "AWS",
      ],
      image: projectFullstackCommerce,
      imageAlt:
        "Full Stack Inventory and Order Management Suite on a widescreen monitor",
      liveUrl: "https://inventory-suite.example.com",
      githubUrl: "https://github.com/lepharam/inventory-order-suite",
    },
  ] as ProjectItem[],

  education: {
    degree: "Bachelor of Technology (B.Tech)",
    field: "Computer Science and Engineering",
    institution: "Jorhat Engineering College",
    location: "Jorhat, Assam",
    graduationYear: "2023",
    summary:
      "Completed undergraduate engineering studies in Computer Science and Engineering, building strong foundations in data structures, algorithms, database management systems, operating systems, and software engineering.",
  },

  achievements: [
    {
      id: "real-world-apps",
      metric: "Production",
      title: "Real-World Web Applications Deployed",
      description:
        "Architected, built, and shipped live full-stack platforms including public credential verification portals and multi-module operational dashboards.",
    },
    {
      id: "seo-score",
      metric: "97% SEO",
      title: "97% Technical SEO Audit Score",
      description:
        "Engineered semantic HTML structures, metadata hierarchies, and optimized asset loading to achieve a 97% SEO score on a live professional web platform.",
    },
    {
      id: "vps-deployment",
      metric: "DevOps",
      title: "VPS Deployment & Server Configuration",
      description:
        "Experienced in provisioning Linux VPS environments, configuring Nginx reverse proxies, managing Node/Next services with PM2, and containerizing apps via Docker.",
    },
    {
      id: "polyglot-stack",
      metric: "Full Stack",
      title: "Cross-Stack Engineering Versatility",
      description:
        "Fluent across modern JavaScript/TypeScript ecosystems (React, Next.js, Node.js, Express) as well as PHP/Laravel, Python/Django, and SQL/NoSQL databases.",
    },
  ] as AchievementItem[],
};
