import { useState, useEffect } from "react";
import { CONFIG, SECTIONS } from "@/lib/config";
import { Menu, X } from "lucide-react";

interface TopBarProps {
  scrollProgress: number;
}

const TopBar = ({ scrollProgress }: TopBarProps) => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);

  useEffect(() => {
    setIsScrolled(scrollProgress > 0.02);
  }, [scrollProgress]);

  const handleClick = (id: string) => {
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ behavior: "smooth" });
    }
    setIsMenuOpen(false);
  };

  return (
    <>
      {/* Progress bar */}
      <div className="fixed top-0 left-0 right-0 h-[2px] z-50">
        <div 
          className="h-full bg-gradient-to-r from-primary via-accent to-primary transition-all duration-150"
          style={{ width: `${scrollProgress * 100}%` }}
        />
      </div>
      
      {/* Top bar */}
      <header 
        className={`
          fixed top-0 left-0 right-0 z-40 transition-all duration-500
          ${isScrolled ? 'py-3' : 'py-5'}
        `}
      >
        <div 
          className={`
            w-full px-4 lg:px-8 lg:pl-[calc(72px+2rem)]
            transition-all duration-500
            ${isScrolled ? 'glass-card py-3' : ''}
          `}
        >
          <nav className="flex items-center justify-between">
            {/* Logo */}
            <a 
              href="#inicio"
              onClick={(e) => { e.preventDefault(); handleClick("inicio"); }}
              className="flex items-center gap-2 focus-ring rounded-lg"
            >
              <span className="text-xl font-bold font-heading text-foreground">
                GA
              </span>
              <span className="text-primary font-medium text-sm hidden sm:inline">
                Estratégias
              </span>
            </a>
            
            {/* Desktop nav */}
            <div className="hidden md:flex items-center gap-8">
              {SECTIONS.slice(1, 5).map((section) => (
                <button
                  key={section.id}
                  onClick={() => handleClick(section.id)}
                  className="text-sm text-muted-foreground hover:text-foreground transition-colors focus-ring rounded"
                >
                  {section.label}
                </button>
              ))}
              <a
                href={CONFIG.links.whatsapp}
                target="_blank"
                rel="noopener noreferrer"
                className="px-5 py-2.5 bg-primary text-primary-foreground text-sm font-medium rounded-lg hover:bg-primary/90 transition-all glow-primary-soft hover:glow-primary focus-ring"
              >
                Agendar conversa
              </a>
            </div>
            
            {/* Mobile menu button */}
            <button
              onClick={() => setIsMenuOpen(!isMenuOpen)}
              className="md:hidden p-2 text-foreground focus-ring rounded-lg"
              aria-label={isMenuOpen ? "Fechar menu" : "Abrir menu"}
              aria-expanded={isMenuOpen}
            >
              {isMenuOpen ? <X size={24} /> : <Menu size={24} />}
            </button>
          </nav>
        </div>
      </header>
      
      {/* Mobile menu */}
      {isMenuOpen && (
        <div 
          className="fixed inset-0 z-50 md:hidden"
          onClick={() => setIsMenuOpen(false)}
        >
          <div className="absolute inset-0 bg-background/90 backdrop-blur-lg" />
          <nav className="relative h-full flex flex-col items-center justify-center gap-6">
            {SECTIONS.map((section) => (
              <button
                key={section.id}
                onClick={() => handleClick(section.id)}
                className="text-2xl font-heading font-medium text-foreground hover:text-primary transition-colors focus-ring rounded-lg px-4 py-2"
              >
                <span className="text-primary/50 text-sm mr-2">{section.number}</span>
                {section.label}
              </button>
            ))}
            <a
              href={CONFIG.links.whatsapp}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-4 px-8 py-3 bg-primary text-primary-foreground font-medium rounded-lg glow-primary focus-ring"
            >
              Agendar conversa
            </a>
          </nav>
        </div>
      )}
    </>
  );
};

export default TopBar;
