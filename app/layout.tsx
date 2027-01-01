import type { Metadata } from "next";
import { Bricolage_Grotesque, DM_Sans, JetBrains_Mono } from "next/font/google";

import { ThemeProvider } from "@/components/ThemeProvider";
import "./globals.css";

// Site URL
const SITE_URL = "https://lepharamramchiary.vercel.app";

const bricolage = Bricolage_Grotesque({
  subsets: ["latin"],
  weight: ["500", "600", "700"],
  variable: "--font-display",
  display: "swap",
});

const dmSans = DM_Sans({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-sans",
  display: "swap",
});

const jetbrainsMono = JetBrains_Mono({
  subsets: ["latin"],
  weight: ["400", "500"],
  variable: "--font-mono",
  display: "swap",
});

// The metadata object defines the metadata for the website, including title, description, keywords, authors, open graph data, and Twitter card data. This metadata is used by search engines and social media platforms to display information about the website.
export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),

  applicationName: "Lepharam Ramchiary Portfolio",

  title: {
    default: "Lepharam Ramchiary | Full Stack Developer",
    template: "%s | Lepharam Ramchiary",
  },

  description:
    "Lepharam Ramchiary is a Full Stack Developer specializing in React.js, Next.js, TypeScript, Node.js, MERN Stack, Laravel, Django, and modern web application development. Explore his portfolio, projects, technical skills, and professional experience.",

  keywords: [
    "Lepharam Ramchiary",
    "Lepharam Ramchiary Portfolio",
    "Lepharam Ramchiary Developer",
    "Full Stack Developer",
    "Full Stack Web Developer",
    "Software Developer Portfolio",
    "Web Developer Portfolio",
    "React.js Developer",
    "Next.js Developer",
    "Node.js Developer",
    "MERN Stack Developer",
    "JavaScript Developer",
    "TypeScript Developer",
    "Frontend Developer",
    "Backend Developer",
    "Laravel Developer",
    "Django Developer",
    "Python Developer",
    "REST API Development",
    "Web Application Development",
    "Backend Development",
    "API Development",
    "Database Management",
    "CI/CD Automation",
    "GitHub Actions",
    "Smart India Hackathon Winner",
    "Machine Learning Projects",
    "AI Projects",
    "Full Stack Projects",
    "Software Engineering",
  ],

  authors: [
    {
      name: "Lepharam Ramchiary",
      url: SITE_URL,
    },
  ],

  creator: "Lepharam Ramchiary",
  publisher: "Lepharam Ramchiary",

  // Google Search Console verification
  verification: {
    google: "YOUR_GOOGLE_VERIFICATION_TOKEN",
  },

  alternates: {
    canonical: SITE_URL,
    languages: {
      "en-IN": SITE_URL,
      "x-default": SITE_URL,
    },
  },

  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-video-preview": -1,
      "max-image-preview": "large",
      "max-snippet": -1,
    },
  },

  openGraph: {
    type: "website",
    locale: "en_IN",
    url: SITE_URL,
    siteName: "Lepharam Ramchiary Portfolio",

    title: "Lepharam Ramchiary | Full Stack Developer",

    description:
      "Explore the portfolio of Lepharam Ramchiary, featuring full-stack web development projects, technical expertise, professional experience, and software engineering achievements.",

    images: [
      {
        url: "/og-image.png",
        width: 1200,
        height: 630,
        alt: "Lepharam Ramchiary - Full Stack Developer Portfolio",
      },
    ],
  },

  twitter: {
    card: "summary_large_image",
    title: "Lepharam Ramchiary | Full Stack Developer",

    description:
      "Full Stack Developer building modern web applications with React, Next.js, Node.js, MERN Stack, Laravel, and Django.",

    images: ["/og-image.png"],
  },

  category: "Technology",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html
      lang="en"
      suppressHydrationWarning
      className={`${bricolage.variable} ${dmSans.variable} ${jetbrainsMono.variable}`}
    >
      <body
        suppressHydrationWarning
        className="min-h-screen bg-[#FAFAFB] text-zinc-900 antialiased transition-colors duration-200 dark:bg-[#09090B] dark:text-zinc-100"
      >
        <ThemeProvider>{children}</ThemeProvider>
      </body>
    </html>
  );
}
