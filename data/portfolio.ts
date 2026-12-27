import type { StaticImageData } from "next/image";
import developerPortraitHero from "@/src/assets/images/iam.png";
import appc from "@/src/assets/images/appc.png";
import blog from "@/src/assets/images/blog.png";
import book from "@/src/assets/images/book.png";
import cd from "@/src/assets/images/cd.png";
import cicd from "@/src/assets/images/cicd.png";
import codec from "@/src/assets/images/codec.png";
import disny from "@/src/assets/images/disny.png";
import eco from "@/src/assets/images/eco.png";
import helthcare from "@/src/assets/images/helthcare.png";
import rag from "@/src/assets/images/rag.png";
import youtube from "@/src/assets/images/youtube.png"

export interface SocialLink {
  label: string;
  href: string;
  platform: "github" | "linkedin";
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
  category: "Full Stack" | "LLM" | "Backend" | "Frontend";
  year: string;
  summary: string;
  description: string;
  highlights: string[];
  technologies: string[];
  image: StaticImageData;
  imageAlt: string;
  liveUrl?: string;
  githubUrl?: string;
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
    location:
      "At Crew Captivators Solutions Pvt. Ltd., Naharlagun, Arunachal Pradesh, India",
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
      { value: "1+ Years", label: "Full-Stack Production Engineering" },
      { value: "95%", label: "Peak Technical SEO Score" },
      { value: "3+", label: "Core Frameworks & Cloud Tools" },
      { value: "B.Tech", label: "CSE Graduate · JEC Assam 2023" },
    ],
  },

  about: {
    heading:
      "Bridging thoughtful frontend craft with dependable backend architecture.",
    paragraphs: [
      "I am a Full Stack Web Developer passionate about turning complex operational requirements into fast, scalable, and user-friendly web applications. Across both client-facing interfaces and server-side systems, I prioritize clean code structure, predictable state management, and measurable performance.",
      "My day-to-day engineering spans modern React and Next.js ecosystems on the frontend alongside Node.js, Express, and Django on the backend. Beyond writing application logic, I handle relational and NoSQL database design, API integration, technical SEO optimization, and end-to-end VPS deployment using Nginx, Docker, and PM2.",
      "Whether collaborating on enterprise web platforms or delivering public-sector verification portals, I approach every problem methodically-balancing maintainability, accessibility, and real-world reliability.",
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
          "Structured RESTful services and server logic using Node.js, Express.js, and Django backed by SQL and NoSQL stores.",
      },
      {
        title: "Deployment & Reliability",
        detail:
          "Linux VPS provisioning, Nginx reverse-proxy routing, SSL configuration, CI/CD, PM2 process management, and containerized Docker workflows.",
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
        "Zustand",
        "Tailwind CSS",
      ],
    },
    {
      id: "backend",
      title: "Backend",
      subtitle: "APIs & Server Frameworks",
      icon: "backend",
      skills: [
        "Node.js",
        "Express.js",
        "Python(Basic)",
        "FastAPI",
        "Django",
        "LLM(Basic)",
      ],
    },
    {
      id: "database",
      title: "Database",
      subtitle: "Relational & Document Stores",
      icon: "database",
      skills: ["MongoDB", "MySQL"],
    },
    {
      id: "tools",
      title: "Tools & Technologies",
      subtitle: "DevOps, Cloud & Tooling",
      icon: "tools",
      skills: [
        "Git & GitHub",
        "Linux(Basic)",
        "CI/CD(GitHub Actions)",
        "Postman",
        "MongoDB Compass",
        "MySQL Workbench",
        "AWS(Basic)",
        "Docker",
        "Hostinger VPS",
      ],
    },
  ] as SkillCategory[],

  experiences: [
    {
      id: "crew-captivators",
      company: "Crew Captivators Solutions Pvt. Ltd.",
      position: "Full Stack Developer",
      location: "Naharlagun, Arunachal Pradesh",
      period: "2025 - Present",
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
        "React.js",
        "TypeScript",
        "JavaScript",
        "Node.js",
        "Express.js",
        "MongoDB",
        "MySQL",
        "Tailwind CSS",
        "Web Hosting",
        "VPS Deployment",
        "SEO Optimization",
      ],
    },
    {
      id: "automovill",
      company: "Automovill Technologies Pvt. Ltd.",
      position: "Mobile Applications Developer Intern",
      location: "Remote",
      period: "2021 - 2022",
      type: "Internship",
      summary:
        "Completed a certified internship focused on building cross-platform mobile applications with consistent performance on both iOS and Android. Designed user-friendly interfaces to improve user experience.",
      responsibilities: [
        "Developed cross-platform mobile applications using Angular.js and Ionic framework.",
        "Implemented responsive UI components and optimized performance for mobile devices.",
        "Collaborated with the team to troubleshoot and resolve application issues during development and testing phases.",
      ],
      stack: ["Angular.js", "Ionic"],
    },
  ] as ExperienceItem[],

  projects: [
    {
      id: "appc-verification",
      title: "Arunachal Pradesh Pharmacy Council Verification Website",
      category: "Full Stack",
      year: "2025",
      featured: true,
      summary:
        "Official digital pharmacist registry and credential verification portal enabling instant public lookup, status validation, and high-visibility search performance.",
      description:
        "Engineered a production-grade public verification platform for the Arunachal Pradesh Pharmacy Council. The system streamlines pharmacist credential lookup, reduces manual verification bottlenecks, and adheres strictly to semantic accessibility and technical SEO best practices—achieving a 97% SEO audit score.",
      highlights: [
        "Instant registry search by license number and practitioner details with structured tabular results.",
        "Achieved a 95% SEO performance score through semantic HTML, structured metadata, and fast page loads.",
        "Deployed and hardened on a Linux VPS behind Nginx with PM2 process supervision.",
      ],
      technologies: [
        "Next.js",
        "TypeScript",
        "JavaScript",
        "Node.js",
        "Express.js",
        "MongoDB",
        "Tailwind CSS",
        "Postman",
        "Vitest",
        "VPS Hostinger",
      ],
      image: appc,
      imageAlt:
        "Arunachal Pradesh Pharmacy Council Verification Website displayed on a laptop",
      liveUrl: "https://www.appharmacycouncil.com",
    },
    {
      id: "developer-blogs",
      title: "Developer's Blogs",
      category: "Full Stack",
      year: "2024",
      summary:
        "Developer's Blog is a comprehensive blogging platform designed specifically for developers to share their knowledge, experiences, and insights. The application features two distinct panels: one for users and another for administrators.",
      description:
        "The user panel allows developers to create, edit, and publish blog posts, as well as engage with the community through comments and likes. The administrator panel provides tools for managing users, moderating content, and analyzing site traffic. The platform is built with a focus on performance, security, and scalability.",
      highlights: [
        "User-friendly interface for creating and managing blog posts with rich text editing capabilities.",
        "Administrator panel for user management, content moderation, and analytics.",
        "Responsive design ensuring optimal viewing experience across devices.",
      ],
      technologies: [
        "React.js",
        "JavaScript",
        "Tailwind CSS",
        "Flowbite",
        "Vite",
        "MongoDB",
        "Express.js",
        "Postman",
        "Firebase",
        "Render",
      ],
      image: blog,
      imageAlt:
        "Personal portfolio website rendered on an aluminum laptop on a wooden desk",
      liveUrl: "https://developer-hub-blog.onrender.com",
      githubUrl: "https://github.com/LepharamRamchiary/Developer-Hub-Blog",
    },
    {
      id: "community",
      title: "Community Guardian",
      category: "Full Stack",
      year: "2025",
      summary:
        "A community-driven platform that empowers citizens to report, monitor, and discuss local issues such as damaged roads, waste management, water supply disruptions, and streetlight failures while improving communication between residents and local authorities.",
      description:
        "Community Guardian is a web-based civic engagement platform designed to connect citizens with local authorities through transparent issue reporting and tracking. Users can submit complaints, share details about community problems, and monitor the progress of reported issues. The platform aims to encourage public participation, improve accountability, and make local problem-solving more accessible and efficient.",
      highlights: [
        "Citizen-driven issue reporting system for roads, sanitation, water supply, streetlights, and other public concerns.",
        "Centralized complaint management to help authorities review, organize, and address reported issues.",
        "Issue status tracking to keep citizens informed about complaint progress and resolution.",
        "Cloudinary integration for uploading and managing complaint-related images.",
        "PostgreSQL database integration for structured and reliable data management.",
        "Responsive user interface designed for seamless access across desktop and mobile devices.",
      ],
      technologies: [
        "Django",
        "Python",
        "Cloudinary",
        "PostgreSQL",
        "Tailwind CSS",
        "Render",
      ],

      image: cd,
      imageAlt:
        "Full Stack Inventory and Order Management Suite on a widescreen monitor",
      liveUrl: "https://community-guardian.onrender.com",
      githubUrl: "https://github.com/LepharamRamchiary/community_guardian",
    },
    {
      id: "pdf-rag-application",
      title: "PDF RAG Application",
      category: "LLM",
      year: "2026",
      summary:
        "Ask questions about your PDF documents using a local Retrieval-Augmented Generation (RAG) application. The application extracts text from PDFs, splits it into chunks, stores Gemini embeddings in Qdrant, and sends relevant chunks to Gemini when answering a question. A Streamlit page provides the user interface, while Inngest runs the longer ingestion and answer workflows.",
      description:
        "An AI-powered application that allows users to upload PDF documents and ask questions using Google Gemini, RAG, and Qdrant for accurate, context-aware answers.",
      highlights: [
        "Developed an AI-powered PDF Question Answering application using Retrieval-Augmented Generation (RAG), enabling users to upload PDFs and ask questions in natural language.",
        " Implemented PDF text extraction, chunking, and Gemini-based embeddings to convert document content into searchable vector representations.",
        "Integrated Qdrant vector database for storing embeddings and retrieving relevant document chunks to generate context-aware answers using Google Gemini.",
        "Built an interactive Streamlit interface and integrated Inngest for managing asynchronous PDF ingestion and question-answering workflows.",
      ],
      technologies: [
        "FastAPI",
        "Python",
        "Gemini API(LLM)",
        "Inngest",
        "Streamlit",
        "Qdrant",
        "Node.js",
        "Docker",
      ],

      image: rag,
      imageAlt:
        "Full Stack Inventory and Order Management Suite on a widescreen monitor",
      liveUrl: "https://community-guardian.onrender.com",
      githubUrl: "https://github.com/LepharamRamchiary/community_guardian",
    },
    {
      id: "ai-healthcare",
      title: "AI Healthcare Assistant",
      category: "LLM",
      year: "2025",
      summary:
        "An AI-powered healthcare assistant that provides general health information, wellness advice, and symptom guidance through empathetic conversations using Google Gemini AI.",

      description:
        "Developed an intelligent healthcare assistant web application using Google Gemini 1.5 Flash to provide conversational health guidance, personalized wellness suggestions, and general symptom information while encouraging professional medical consultation.",

      highlights: [
        "Developed an AI-powered healthcare chatbot using Google Gemini 1.5 Flash for real-time health conversations.",
        "Implemented session-based context awareness to maintain conversation history and provide relevant responses.",
        "Designed an empathetic conversational interface with general symptom guidance and wellness recommendations.",
        "Integrated privacy-focused session management without permanently storing user conversations.",
        "Built a fully responsive interface for seamless desktop and mobile experiences.",
      ],

      technologies: [
        "Python",
        "Flask",
        "Google Gemini API",
        "HTML",
        "CSS",
        "JavaScript",
        "Flask Sessions",
        "Python-dotenv",
        "Vercel",
      ],

      image: helthcare,
      imageAlt: "AI Healthcare Assistant conversational interface",

      liveUrl: "https://healthcare-assistant-three.vercel.app",
      githubUrl: "https://github.com/LepharamRamchiary/healthcare_assistant",
    },

    {
      id: "code-conversion",
      title: "CodeConversion",
      category: "LLM",
      year: "2025",

      summary:
        "An AI-powered code conversion platform that translates code between multiple programming languages and provides instant code execution for supported languages using Google's Gemini API.",

      description:
        "Developed an intelligent web application that simplifies cross-language programming by leveraging Google Gemini AI to convert code while maintaining logical consistency and syntax accuracy. The platform also enables developers to execute and test code directly in the browser.",

      highlights: [
        "Developed an AI-powered code conversion platform supporting 10 programming languages.",
        "Integrated Google Gemini API for intelligent code translation while maintaining syntax and logical consistency.",
        "Implemented real-time code execution for JavaScript, Python, Java, and PHP.",
        "Built an interactive interface for converting, testing, and experimenting with code across different programming languages.",
        "Designed the platform to improve developer productivity and simplify cross-language code migration.",
      ],

      technologies: [
        "Python",
        "Django",
        "JavaScript",
        "Google Gemini API",
        "HTML",
        "CSS",
        "Render",
      ],

      image: codec,
      imageAlt: "CodeConversion AI-powered code conversion platform",

      liveUrl: "https://code-conversion-ai-agent.onrender.com",
      githubUrl:
        "https://github.com/LepharamRamchiary/code-conversion-ai-agent",
    },
    {
      id: "book-management",
      title: "Book Management System",
      category: "Backend",
      year: "2025",

      summary:
        "A RESTful API for managing book records, featuring book creation, retrieval, searching, updating, and deletion with MongoDB database integration.",

      description:
        "Developed a backend API for managing book collections with secure database connectivity, image storage, request rate limiting, and comprehensive API documentation. Integrated Cloudinary for image management and Redis for caching and performance optimization.",

      highlights: [
        "Developed RESTful APIs to create, retrieve, search, update, and delete book records.",
        "Integrated MongoDB with Mongoose for efficient database management.",
        "Implemented Cloudinary for book image uploads and cloud-based storage.",
        "Integrated Redis for caching and improved API performance.",
        "Implemented API rate limiting, CORS configuration, and cookie-based request handling.",
        "Created interactive API documentation using Swagger and Postman for easy testing and integration.",
      ],

      technologies: [
        "Node.js",
        "Express.js",
        "MongoDB",
        "Mongoose",
        "Swagger",
        "Postman",
      ],

      image: book,
      imageAlt: "Book Management System RESTful API",
      githubUrl:
        "https://github.com/LepharamRamchiary/Book-management-system-API",
    },
    {
      id: "aws-cicd-pipeline",
      title: "CI/CD Pipeline with AWS EC2",
      category: "Backend",
      year: "2025",

      summary:
        "An automated CI/CD pipeline using GitHub Actions to build, test, and deploy applications to an AWS EC2 instance with PM2 process management.",

      description:
        "Implemented an automated deployment workflow that streamlines application delivery using GitHub Actions and AWS EC2. The pipeline automates code integration, testing, building, and deployment while ensuring reliable application management using PM2.",

      highlights: [
        "Configured GitHub Actions to automate continuous integration and deployment workflows.",
        "Implemented automated linting, testing, and build processes on every code push.",
        "Configured AWS EC2 Ubuntu server for application hosting and deployment.",
        "Integrated PM2 for application process management and automatic restarts.",
        "Configured environment variables using .env for secure application configuration.",
        "Integrated NGINX as an optional reverse proxy for production deployment.",
      ],

      technologies: [
        "GitHub Actions",
        "AWS EC2",
        "Ubuntu",
        "Node.js",
        "PM2",
        "NGINX",
        "Git",
        "YAML",
      ],

      image: cicd,
      imageAlt: "GitHub Actions CI/CD pipeline with AWS EC2 deployment",

      githubUrl: "https://github.com/LepharamRamchiary/only-backend-cicd",
    },
    {
      id: "disney-plus-clone",
      title: "Disney+ Clone",
      category: "Frontend",
      year: "2023",

      summary:
        "A responsive Disney+ inspired streaming platform frontend featuring a modern user interface, movie collections, interactive sliders, and Firebase integration.",

      description:
        "Developed a Disney+ inspired web application using React, recreating the streaming platform's visual experience with reusable components, dynamic content presentation, and responsive layouts.",

      highlights: [
        "Developed a responsive streaming platform interface inspired by Disney+.",
        "Integrated Firebase for backend services and authentication support.",
        "Implemented Redux Toolkit for centralized application state management.",
        "Used React Router for seamless navigation between application pages.",
        "Designed reusable UI components using Styled Components.",
        "Integrated React Slick and Slick Carousel for interactive movie sliders and content browsing.",
      ],

      technologies: [
        "React.js",
        "JavaScript",
        "Firebase",
        "Redux Toolkit",
        "React Router",
        "React Slick",
        "CSS",
      ],

      image: disny,
      imageAlt: "Disney+ inspired streaming platform frontend",

      liveUrl: "https://disneyplus-clone-ce3ad.web.app",
      githubUrl: "https://github.com/LepharamRamchiary/disney_clone",
    },
    {
      id: "explore-echo",
      title: "ExploreEcho",
      category: "Frontend",
      year: "2024",

      summary:
        "A travel destination discovery website showcasing attractions, local culture, cuisine, travel tips, and beautiful destination photography.",

      description:
        "Developed a responsive travel website that helps visitors explore destinations through engaging visuals and informative content. Designed an intuitive interface with dedicated sections for attractions, culture, cuisine, travel information, and visitor inquiries.",

      highlights: [
        "Developed a responsive travel and destination discovery website using React.js.",
        "Created dedicated sections for tourist attractions, local culture, cuisine, and travel tips.",
        "Designed an engaging visual experience with destination images and interactive UI elements.",
        "Implemented seamless page navigation using React Router DOM.",
        "Integrated React Icons and Font Awesome for enhanced interface design.",
        "Built a contact form interface for handling visitor inquiries.",
      ],

      technologies: [
        "React.js",
        "JavaScript",
        "CSS",
        "React Router DOM",
        "React Icons",
        "Font Awesome",
        "Vercel",
      ],

      image: eco,
      imageAlt: "ExploreEcho travel and destination discovery website",

      liveUrl: "https://explore-echo-rust.vercel.app",
      githubUrl: "https://github.com/LepharamRamchiary/ExploreEcho",
    },
    {
      id: "youtube-clone",
      title: "YouTube Clone",
      category: "Frontend",
      year: "2024",

      summary:
        "A YouTube-inspired video streaming application that allows users to explore, search, and watch videos through an interactive interface powered by the YouTube Data API.",

      description:
        "Developed a responsive video streaming platform inspired by YouTube using React.js and Tailwind CSS. Integrated RapidAPI to fetch video data and provide users with an interactive experience for browsing, searching, and watching videos.",

      highlights: [
        "Developed a responsive YouTube-inspired video streaming interface using React.js.",
        "Integrated RapidAPI with the YouTube Data API to fetch dynamic video content.",
        "Implemented video search functionality for discovering relevant content.",
        "Designed reusable UI components and responsive layouts using Tailwind CSS.",
        "Created an interactive video browsing and playback experience.",
        "Configured environment variables to securely manage API credentials.",
      ],

      technologies: [
        "React.js",
        "JavaScript",
        "Tailwind CSS",
        "RapidAPI",
        "Netlify",
      ],

      image: youtube,
      imageAlt: "YouTube Clone video streaming application",

      liveUrl: "https://incredible-naiad-ec220e.netlify.app",
      githubUrl: "https://github.com/LepharamRamchiary/Youtube_Clone",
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
      id: "sih-winner",
      metric: "Winner",
      title: "Smart India Hackathon 2022",
      description:
        "Winner of SMART INDIA HACKATHON 2022, issued by AICTE, for developing an AI-powered waste detection and robotic collection system using Machine Learning (ML), CNN-based object detection, Python, and IoT, with a mobile application built using Angular and Ionic.",
    },
    {
      id: "real-world-apps",
      metric: "Production",
      title: "Real-World Web Applications Deployed",
      description:
        "Architected, built, and shipped live full-stack platforms including public credential verification portals and multi-module operational dashboards.",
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
