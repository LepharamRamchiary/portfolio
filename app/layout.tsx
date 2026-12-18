import type { Metadata } from 'next';
import { Bricolage_Grotesque, DM_Sans, JetBrains_Mono } from 'next/font/google';
import { ThemeProvider } from '@/components/ThemeProvider';
import './globals.css';

const bricolage = Bricolage_Grotesque({
  subsets: ['latin'],
  weight: ['500', '600', '700'],
  variable: '--font-display',
  display: 'swap',
});

const dmSans = DM_Sans({
  subsets: ['latin'],
  weight: ['400', '500', '600', '700'],
  variable: '--font-sans',
  display: 'swap',
});

const jetbrainsMono = JetBrains_Mono({
  subsets: ['latin'],
  weight: ['400', '500'],
  variable: '--font-mono',
  display: 'swap',
});

export const metadata: Metadata = {
  title: 'Lepharam Ramchiary - Full Stack Web Developer',
  description:
    'Portfolio of Lepharam Ramchiary, Stack Web Developer from Assam and Arunachal Pradesh, India, currently based in Guwahati. Lepharam Ramchiary builds modern web applications using React.js, Next.js, TypeScript, MERN Stack, Node.js, Laravel and Django.',
  keywords: [
    'Lepharam Ramchiary',
    'Full Stack Web Developer',
    'Next.js Developer',
    'React Developer',
    'Node.js Developer',
    'Laravel Developer',
    'Django Developer',
    'MERN Stack Developer',
    'Full Stack Engineer',
    'Web Application Developer',
    'Frontend Developer',
    'Backend Developer',
    'Javascript',
    'TypeScript',
    'Arunachal Pradesh Developer',
    'Assam Developer',
    'Web Development Portfolio',
  ],
  authors: [{ name: 'Lepharam Ramchiary' }],
  openGraph: {
    title: 'Lepharam Ramchiary - Full Stack Web Developer',
    description:
      'Explore a few of Lepharam Ramchiarys full-stack engineering projects, technical capabilities and professional experience.',
    type: 'website',
    locale: 'en_IN',
  },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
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
