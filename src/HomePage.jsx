import Hero from "./sections/Hero";
import About from "./sections/About";
import HowIWork from "./sections/HowIWork";
import Skills from "./sections/Skills";
import Projects from "./sections/Projects";
import Contact from "./sections/Contact";
import { useLang } from "./context/useLang";
import { useDocumentTitle } from "./hooks/useDocumentTitle";
import content from "./data/content";

function HomePage() {
  const { lang } = useLang();
  const t = content[lang];
  useDocumentTitle("Jesus Figueroa | Full-Stack Developer", t.hero.desc);

  return (
    <>
      <Hero />
      <About />
      <HowIWork />
      <Skills />
      <Projects />
      <Contact />
    </>
  );
}

export default HomePage;
