import FloatingIcons from "../components/FloatingIcons";
import TopSection from "../components/TopSection";
import About from "./About";
import Contact from "./Contact";
import Projects from "./Projects";

export default function Home() {
  return (
    <div className="relative w-full min-h-screen">
      <div className=" relative z-10 flex flex-col justify-center mt-30  ">
        <FloatingIcons />
        <section id="home">
          <TopSection />
        </section>
        <section id="about">
          <About />
        </section>
        <section id="projects">
          <Projects />
        </section>
        <section id="contact">
          <Contact />
        </section>
      </div>
    </div>
  );
}
