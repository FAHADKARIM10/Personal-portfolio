import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import About from "./components/About";
import Skills from "./components/Skills";
import Projects from "./components/Projects";
import Contact from "./components/Contact";
import Footer from "./components/Footer";

export default function Home() {
  return (
    <>
      <Navbar />
      <main>
        <Hero />
        <div className="border-t border-zinc-800/50" />
        <About />
        <div className="border-t border-zinc-800/50" />
        <Skills />
        <div className="border-t border-zinc-800/50" />
        <Projects />
        <div className="border-t border-zinc-800/50" />
        <Contact />
      </main>
      <Footer />
    </>
  );
}
