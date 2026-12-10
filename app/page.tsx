import { Certifications } from "@/components/Certifications";
import { Contact } from "@/components/Contact";
import { DomainExplorer } from "@/components/DomainExplorer";
import { Footer } from "@/components/Footer";
import { Hero } from "@/components/Hero";
import { Navbar } from "@/components/Navbar";
import { PersonalStory } from "@/components/PersonalStory";
import { Projects } from "@/components/Projects";
import { Skills } from "@/components/Skills";

export default function Home() {
  return (
    <div className="flex min-h-screen flex-col">
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-[60] focus:rounded-full focus:border focus:border-[#CC735B] focus:bg-[#183B3A] focus:px-4 focus:py-2 focus:text-xs focus:font-medium focus:text-[#F1E7D8]"
      >
        Skip to main content
      </a>
      <Navbar />
      <main id="main-content" className="flex-1">
        <Hero />
        <DomainExplorer />
        <PersonalStory />
        <Projects />
        <Skills />
        <Certifications />
        <Contact />
      </main>
      <Footer />
    </div>
  );
}
