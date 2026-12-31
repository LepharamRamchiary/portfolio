import { jsPDF } from "jspdf";

// resume last dec 2026 31
const resume = {
  name: "Lepharam Ramchiary",
  role: "Full Stack Developer",
  email: "lepharamchiary@gmail.com",
  phone: "+91 9101318307",

  links: [
    { label: "Portfolio", url: "https://lepharamramchiary.vercel.app" },
    {
      label: "LinkedIn",
      url: "https://www.linkedin.com/in/lepharam-ramchiary-576282215",
    },
    { label: "GitHub", url: "https://github.com/LepharamRamchiary" },
  ],

  experience: [
    {
      position: "Full Stack Developer",
      company: "Crew Captivators Solutions Pvt. Ltd.",
      location: "Naharlagun, Arunachal Pradesh",
      period: "06 Nov 2025 - Present",
      points: [
        "Developed the complete frontend and backend of the Arunachal Pradesh Pharmacy Council (APPC) government platform for pharmacist verification and council management using Next.js, Node.js, Express.js, and MongoDB.",
        "Achieved approximately 95% SEO score for APPC and deployed the application on a Hostinger VPS, configuring the custom domain.",
        "Developed the complete Crew Captivators Solutions corporate website, including responsive UI, backend APIs, and an admin dashboard with dynamic content management.",
        "Contributed to the development of company CRM and ERP applications, implementing frontend interfaces, backend APIs, and database functionalities.",
        "Achieved approximately 95% SEO score for the CCS website and deployed it on a Hostinger VPS, connecting the custom domain through GoDaddy.",
      ],
      skills:
        "React.js, Next.js, Tailwind CSS, Zustand, JavaScript, TypeScript, Node.js, Express.js, MongoDB, Hostinger VPS, GoDaddy",
    },
  ],

  internship: [
    {
      position: "Mobile App Development",
      company: "Automovill Technologies Pvt. Ltd.",
      period: "Dec 2021 - Feb 2022",
      certificate:
        "https://drive.google.com/file/d/1oWiSzFnGdxBW8EIA-nhTTEl_LwUFLYyg/view?usp=sharing",
      points: [
        "Completed a certified internship focused on building cross-platform mobile applications with consistent performance on iOS and Android.",
        "Designed user-friendly interfaces to improve application usability and user experience.",
      ],
      skills: "AngularJS, Ionic",
    },
  ],

  education: {
    institution: "Jorhat Engineering College",
    degree: "B.Tech in Computer Science and Engineering",
    period: "Aug 2019 - June 2023",
    cgpa: "7.27/10",
  },

  achievements: [
    {
      title: "Winner of SMART INDIA HACKATHON",
      organization: "AICTE",
      period: "August 2022",
      certificate:
        "https://drive.google.com/file/d/18oDw6KjZRyCUYSqNZSlM_PAphwRzb90u/view?usp=sharing",
      points: [
        "Built an AI-powered waste detection and robotic collection system, demonstrating its feasibility for real-world applications.",
        "Developed an intelligent waste detection solution using machine learning and computer vision techniques.",
      ],
      skills:
        "Angular, Ionic, Python, Object Detection (CNN), Machine Learning, IoT",
    },
  ],

  projects: [
    {
      title: "PDF Assistant (RAG Application)",
      github: "https://github.com/LepharamRamchiary/pdf-rag-application",
      points: [
        "Developed an AI-powered PDF Question Answering application using Retrieval-Augmented Generation (RAG), enabling users to upload PDFs and ask questions in natural language.",
        "Implemented PDF text extraction, chunking, and Gemini-based embeddings to convert document content into searchable vector representations.",
        "Integrated Qdrant vector database for storing embeddings and retrieving relevant document chunks to generate context-aware answers using Google Gemini.",
        "Built an interactive Streamlit interface and integrated Inngest for managing asynchronous PDF ingestion and question-answering workflows.",
      ],
      skills:
        "Python, FastAPI, Inngest, Streamlit, Qdrant, Google Gemini API, Docker",
    },
    {
      title: "Developer's Blog",
      github: "https://github.com/LepharamRamchiary/Developer-Hub-Blog",
      points: [
        "Developed a full-stack blogging platform with separate user and admin panels for publishing, reading, and managing blog content.",
        "Implemented user features including blog browsing, liking posts, commenting, and profile management.",
        "Developed an admin dashboard with secure authentication and CRUD functionality to create, edit, delete, and manage blog posts.",
        "Integrated Firebase authentication and MongoDB for user management, data storage, and application functionality.",
      ],
      skills:
        "React.js, Node.js, Express.js, MongoDB, Tailwind CSS, Flowbite, Firebase, Vite, Render",
    },
  ],

  skills: [
    { category: "Languages", value: "JavaScript, Python (Basic), HTML, CSS" },
    {
      category: "Frontend",
      value: "React.js, Next.js, Redux Toolkit, Tailwind CSS, Zustand",
    },
    {
      category: "Backend",
      value: "Node.js, Express.js, MongoDB, FastAPI (Basic), MySQL",
    },
    {
      category: "DevOps",
      value: "Git, Hostinger VPS, CI/CD Pipeline (GitHub Actions - Basic)",
    },
  ],
};

type RGB = [number, number, number];

const NAVY: RGB = [17, 34, 64];
const TEAL: RGB = [13, 128, 122];
const MINT: RGB = [126, 224, 208];
const TINT: RGB = [241, 246, 247];
const INK: RGB = [33, 37, 41];
const MUTED: RGB = [100, 108, 116];
const WHITE: RGB = [255, 255, 255];

const PAGE_W = 210;
const PAGE_H = 297;
const HEADER_H = 34;
const SIDE_W = 62;
const SIDE_X = 7;
const SIDE_TEXT_W = SIDE_W - 12;
const MAIN_X = SIDE_W + 7;
const MAIN_R = PAGE_W - 8;

// Draws the whole resume at a given scale and returns the lowest point used
function draw(doc: jsPDF, s: number): number {
  const font = (size: number, color: RGB, style = "normal") => {
    doc.setFont("helvetica", style);
    doc.setFontSize(size * s);
    doc.setTextColor(...color);
  };
  const lh = (size: number) => size * s * 0.43;

  // Writes wrapped text and returns the next y
  const write = (
    text: string,
    x: number,
    y: number,
    width: number,
    size: number,
    color: RGB = INK,
    style = "normal",
  ) => {
    font(size, color, style);
    const lines: string[] = doc.splitTextToSize(text, width);
    lines.forEach((line, i) => doc.text(line, x, y + i * lh(size)));
    return y + lines.length * lh(size);
  };

  // BACKGROUNDS
  doc.setFillColor(...TINT);
  doc.rect(0, HEADER_H, SIDE_W, PAGE_H - HEADER_H, "F");
  doc.setFillColor(...NAVY);
  doc.rect(0, 0, PAGE_W, HEADER_H, "F");
  doc.setFillColor(...TEAL);
  doc.rect(0, HEADER_H, PAGE_W, 1.4, "F");

  // HEADER (fixed size)
  doc.setFont("helvetica", "bold");
  doc.setFontSize(25);
  doc.setTextColor(...WHITE);
  doc.text(resume.name.toUpperCase(), SIDE_X, 17);
  doc.setFont("helvetica", "normal");
  doc.setFontSize(11);
  doc.setTextColor(...MINT);
  doc.text(resume.role, SIDE_X, 25);

  // SIDEBAR
  let sy = HEADER_H + 10;

  const sideTitle = (title: string) => {
    font(10, TEAL, "bold");
    doc.text(title.toUpperCase(), SIDE_X, sy);
    doc.setDrawColor(...TEAL);
    doc.setLineWidth(0.6);
    doc.line(SIDE_X, sy + 1.6, SIDE_X + 10, sy + 1.6);
    sy += 6.5 * s;
  };

  sideTitle("Contact");
  font(8.6, INK);
  doc.textWithLink(resume.email, SIDE_X, sy, { url: `mailto:${resume.email}` });
  sy += 4.8 * s;
  doc.textWithLink(resume.phone, SIDE_X, sy, {
    url: `tel:${resume.phone.replace(/\s/g, "")}`,
  });
  sy += 4.8 * s;
  resume.links.forEach((link) => {
    font(8.6, TEAL, "bold");
    doc.textWithLink(link.label, SIDE_X, sy, { url: link.url });
    sy += 4.8 * s;
  });
  sy += 4 * s;

  sideTitle("Skills & Technologies");
  resume.skills.forEach((skill) => {
    sy = write(skill.category, SIDE_X, sy, SIDE_TEXT_W, 9, NAVY, "bold") + 0.4;
    sy = write(skill.value, SIDE_X, sy, SIDE_TEXT_W, 8.6) + 2.4 * s;
  });
  sy += 3 * s;

  const edu = resume.education;
  sideTitle("Education");
  sy = write(edu.institution, SIDE_X, sy, SIDE_TEXT_W, 9, NAVY, "bold") + 0.4;
  sy = write(edu.degree, SIDE_X, sy, SIDE_TEXT_W, 8.6);
  sy = write(edu.period, SIDE_X, sy + 0.6, SIDE_TEXT_W, 8.2, MUTED);
  sy = write(
    `CGPA: ${edu.cgpa}`,
    SIDE_X,
    sy + 0.6,
    SIDE_TEXT_W,
    8.6,
    INK,
    "bold",
  );

  // MAIN COLUMN
  let y = HEADER_H + 10;
  const width = MAIN_R - MAIN_X;

  const section = (title: string) => {
    font(11, NAVY, "bold");
    doc.text(title.toUpperCase(), MAIN_X, y);
    const end = MAIN_X + doc.getTextWidth(title.toUpperCase()) + 3;
    doc.setDrawColor(...TEAL);
    doc.setLineWidth(0.3);
    doc.line(end, y - 1.2, MAIN_R, y - 1.2);
    y += 5.6 * s;
  };

  const entry = (
    title: string,
    period: string,
    sub = "",
    link?: { label: string; url: string },
  ) => {
    font(9.6, INK, "bold");
    doc.text(title, MAIN_X, y);
    const titleEnd = MAIN_X + doc.getTextWidth(title) + 3;
    if (link) {
      font(8, TEAL, "bold");
      doc.textWithLink(link.label, titleEnd, y, { url: link.url });
    }
    if (period) {
      font(8.2, MUTED);
      doc.text(period, MAIN_R, y, { align: "right" });
    }
    y += 4.2 * s;
    if (sub) y = write(sub, MAIN_X, y, width, 8.6, TEAL) + 0.6 * s;
  };

  const bullets = (points: string[]) => {
    points.forEach((point) => {
      doc.setFillColor(...TEAL);
      doc.circle(MAIN_X + 1, y - 1 * s, 0.55 * s, "F");
      y = write(point, MAIN_X + 3.5, y, width - 3.5, 8.6) + 0.5 * s;
    });
  };

  const tech = (label: string, value: string) => {
    y =
      write(
        `${label}: ${value}`,
        MAIN_X + 3.5,
        y + 0.4 * s,
        width - 3.5,
        8,
        MUTED,
        "italic",
      ) +
      2.6 * s;
  };

  section("Experience");
  resume.experience.forEach((e) => {
    entry(e.position, e.period, `${e.company} - ${e.location}`);
    bullets(e.points);
    tech("Skills", e.skills);
  });

  section("Projects");
  resume.projects.forEach((p) => {
    entry(p.title, "", "", { label: "GitHub Repository", url: p.github });
    bullets(p.points);
    tech("Technologies", p.skills);
  });

  section("Achievements");
  resume.achievements.forEach((a) => {
    entry(a.title, a.period, a.organization, {
      label: "View Certificate",
      url: a.certificate,
    });
    bullets(a.points);
    tech("Tools Used", a.skills);
  });

  section("Internship");
  resume.internship.forEach((i) => {
    entry(i.position, i.period, i.company, {
      label: "View Certificate",
      url: i.certificate,
    });
    bullets(i.points);
    tech("Skills", i.skills);
  });

  return Math.max(y, sy);
}

export function generateResumePdfBlob(): Blob {
  const create = () =>
    new jsPDF({ orientation: "portrait", unit: "mm", format: "a4" });

  // Shrink little by little until everything fits on one A4 page
  let scale = 1.08;
  while (scale > 0.7 && draw(create(), scale) > PAGE_H - 5) scale -= 0.01;

  const doc = create();
  draw(doc, scale);
  return doc.output("blob");
}

export function downloadResumePdf(): void {
  const blob = generateResumePdfBlob();
  const url = URL.createObjectURL(blob);

  const link = document.createElement("a");
  link.href = url;
  link.download = "Lepharam_Ramchiary_Resume.pdf";

  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);

  setTimeout(() => URL.revokeObjectURL(url), 1000);
}
