import { CONFIG } from "@/lib/config";
import { ArrowRight, ChevronDown } from "lucide-react";

const Hero = () => {
  const scrollToResults = () => {
    const element = document.getElementById("resultados");
    if (element) {
      element.scrollIntoView({ behavior: "smooth" });
    }
  };

  const scrollToNext = () => {
    const element = document.getElementById("sobre");
    if (element) {
      element.scrollIntoView({ behavior: "smooth" });
    }
  };

  return (
    <section 
      id="inicio" 
      className="relative min-h-screen flex items-center justify-center lg:pl-[72px]"
    >
      <div className="container mx-auto px-4 lg:px-8 py-20">
        <div className="max-w-5xl mx-auto text-center">
          {/* Supertitle */}
          <div className="animate-fade-up opacity-0" style={{ animationDelay: '100ms' }}>
            <span className="inline-block px-4 py-2 glass-card text-xs font-medium tracking-[0.25em] uppercase text-primary mb-8">
              {CONFIG.brand.tagline}
            </span>
          </div>
          
          {/* Main headline */}
          <h1 className="animate-fade-up opacity-0" style={{ animationDelay: '200ms' }}>
            <span className="block heading-editorial text-4xl sm:text-5xl md:text-6xl lg:text-7xl xl:text-8xl text-foreground mb-2">
              Estratégia comercial
            </span>
            <span className="block heading-editorial text-4xl sm:text-5xl md:text-6xl lg:text-7xl xl:text-8xl text-foreground">
              que vira <span className="text-primary">rotina.</span>
            </span>
          </h1>
          
          {/* Secondary line */}
          <p 
            className="mt-4 text-xl sm:text-2xl md:text-3xl font-heading font-light text-muted-foreground animate-fade-up opacity-0"
            style={{ animationDelay: '300ms' }}
          >
            de resultado.
          </p>
          
          {/* Subtitle */}
          <p 
            className="mt-8 text-lg sm:text-xl text-muted-foreground max-w-2xl mx-auto leading-relaxed animate-fade-up opacity-0"
            style={{ animationDelay: '400ms' }}
          >
            Transformo operações comerciais em máquinas de crescimento previsível. 
            Metodologia testada em +150 empresas.
          </p>
          
          {/* CTAs */}
          <div 
            className="mt-12 flex flex-col sm:flex-row items-center justify-center gap-4 animate-fade-up opacity-0"
            style={{ animationDelay: '500ms' }}
          >
            <a
              href={CONFIG.links.whatsapp}
              target="_blank"
              rel="noopener noreferrer"
              className="group flex items-center gap-2 px-8 py-4 bg-primary text-primary-foreground font-semibold rounded-xl hover:bg-primary/90 transition-all glow-primary hover:scale-105 focus-ring"
            >
              Agendar conversa
              <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
            </a>
            <button
              onClick={scrollToResults}
              className="px-8 py-4 glass-card-hover text-foreground font-medium rounded-xl focus-ring"
            >
              Ver resultados
            </button>
          </div>
          
          {/* Owner name */}
          <p 
            className="mt-16 text-sm text-muted-foreground animate-fade-up opacity-0"
            style={{ animationDelay: '600ms' }}
          >
            Por <span className="text-primary font-medium">{CONFIG.brand.owner}</span>
          </p>
        </div>
      </div>
      
      {/* Scroll indicator */}
      <button
        onClick={scrollToNext}
        className="absolute bottom-8 left-1/2 -translate-x-1/2 p-2 text-muted-foreground/50 hover:text-primary transition-colors animate-bounce focus-ring rounded-full"
        aria-label="Rolar para próxima seção"
      >
        <ChevronDown className="w-6 h-6" />
      </button>
    </section>
  );
};

export default Hero;
