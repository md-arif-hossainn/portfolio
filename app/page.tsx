import Navbar from '@/components/Navbar';
import Hero from '@/components/Hero';
import Projects from '@/components/Projects';
import Relocation from '@/components/Relocation';
import Experience from '@/components/Experience';
import Skills from '@/components/Skills';
import Education from '@/components/Education';
import Contact from '@/components/Contact';
import Footer from '@/components/Footer';

/**
 * Sections are React Server Components, so they ship HTML with no client JS of
 * their own — only the navbar, the `Reveal` wrappers and the form hydrate.
 * `overflow-x-clip` keeps the large decorative glows from widening the page.
 */
export default function Home() {
  return (
    <>
      <Navbar />
      <main id="main" className="overflow-x-clip">
        <Hero />
        <Projects />
        <Relocation />
        <Experience />
        <Skills />
        <Education />
        <Contact />
      </main>
      <Footer />
    </>
  );
}
