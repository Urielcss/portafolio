import Background from "@/components/layout/Background";
import SideNav from "@/components/layout/SideNav";
import Hero from "@/components/sections/Hero";
import Experience from "@/components/sections/Experience";
import Projects from "@/components/sections/Projects";
import Skills from "@/components/sections/Skills";
import Certifications from "@/components/sections/Certifications";
import Education from "@/components/sections/Education";

export default function Home() {
  return (
    <main>
      <Background />
      <SideNav />
      <Hero />
      <Experience />
      <Projects />
      <Skills />
      <Certifications />
      <Education />
    </main>
  );
}