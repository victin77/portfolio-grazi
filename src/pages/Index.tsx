import { useState, useEffect } from "react";
import { SECTIONS } from "@/lib/config";
import PlasmaBackground from "@/components/PlasmaBackground";
import SideRail from "@/components/SideRail";
import TopBar from "@/components/TopBar";
import Hero from "@/components/sections/Hero";
import About from "@/components/sections/About";
import Services from "@/components/sections/Services";
import Method from "@/components/sections/Method";
import Results from "@/components/sections/Results";
import Portfolio from "@/components/sections/Portfolio";
import Testimonials from "@/components/sections/Testimonials";
import FAQ from "@/components/sections/FAQ";
import Contact from "@/components/sections/Contact";
import Footer from "@/components/Footer";

const Index = () => {
  const [activeSection, setActiveSection] = useState("inicio");
  const [scrollProgress, setScrollProgress] = useState(0);

  useEffect(() => {
    const handleScroll = () => {
      // Update scroll progress
      const scrollTop = window.scrollY;
      const docHeight = document.documentElement.scrollHeight - window.innerHeight;
      setScrollProgress(docHeight > 0 ? scrollTop / docHeight : 0);
      
      // Update active section
      const sections = SECTIONS.map(s => document.getElementById(s.id)).filter(Boolean);
      const scrollPosition = scrollTop + window.innerHeight / 3;
      
      for (let i = sections.length - 1; i >= 0; i--) {
        const section = sections[i];
        if (section && section.offsetTop <= scrollPosition) {
          setActiveSection(SECTIONS[i].id);
          break;
        }
      }
    };

    window.addEventListener("scroll", handleScroll, { passive: true });
    handleScroll();
    
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <>
      <PlasmaBackground />
      <SideRail activeSection={activeSection} />
      <TopBar scrollProgress={scrollProgress} />
      
      <main className="relative z-10">
        <Hero />
        <About />
        <Services />
        <Method />
        <Results />
        <Portfolio />
        <Testimonials />
        <FAQ />
        <Contact />
      </main>
      
      <Footer />
    </>
  );
};

export default Index;
