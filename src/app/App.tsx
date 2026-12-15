import { Footer } from '../components/layout/Footer/Footer';
import { Navbar } from '../components/layout/Navbar/Navbar';
import { About } from '../features/about/About';
import { Contact } from '../features/contact/Contact';
import { Education } from '../features/education/Education';
import { Experience } from '../features/experience/Experience';
import { Hero } from '../features/hero/Hero';
import { Projects } from '../features/projects/Projects';
import { Skills } from '../features/skills/Skills';

export function App() {
  return (
    <>
      <Navbar />
      <main>
        <Hero />
        <About />
        <Experience />
        <Projects />
        <Skills />
        <Education />
        <Contact />
      </main>
      <Footer />
    </>
  );
}
