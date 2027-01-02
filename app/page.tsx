import { About } from '@/components/About';
import { Contact } from '@/components/Contact';
import { EducationAndAchievements } from '@/components/EducationAndAchievements';
import { Experience } from '@/components/Experience';
import { Footer } from '@/components/Footer';
import { Hero } from '@/components/Hero';
import { Navbar } from '@/components/Navbar';
import { Projects } from '@/components/Projects';
import { Skills } from '@/components/Skills';

// 2027/01/02
// The metadata object defines the metadata for the website, including title, description, keywords, authors, open graph data, and Twitter card data. This metadata is used by search engines and social media platforms to display information about the website.
export default function HomePage() {
  return (
    <div className="flex min-h-screen flex-col">
      <Navbar />
      <main className="flex-1">
        <Hero />
        <About />
        <Skills />
        <Experience />
        <Projects />
        <EducationAndAchievements />
        <Contact />
      </main>
      <Footer />
    </div>
  );
}
