import { SECTIONS } from "@/lib/config";

interface SideRailProps {
  activeSection: string;
}

const SideRail = ({ activeSection }: SideRailProps) => {
  const handleClick = (id: string) => {
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ behavior: "smooth" });
    }
  };

  return (
    <nav 
      className="fixed left-0 top-0 h-screen w-[72px] z-40 hidden lg:flex flex-col items-center justify-center"
      style={{
        background: 'linear-gradient(to right, hsla(240, 25%, 4%, 0.95), hsla(240, 25%, 4%, 0.7), transparent)',
      }}
      aria-label="Navegação principal"
    >
      <div className="flex flex-col gap-6">
        {SECTIONS.map((section) => (
          <button
            key={section.id}
            onClick={() => handleClick(section.id)}
            className="group relative flex items-center justify-center focus-ring rounded-lg"
            aria-label={`Ir para ${section.label}`}
            aria-current={activeSection === section.id ? "true" : undefined}
          >
            {/* Indicator */}
            <div 
              className={`
                absolute left-0 w-1 rounded-full transition-all duration-300
                ${activeSection === section.id 
                  ? 'h-6 bg-primary glow-primary' 
                  : 'h-2 bg-muted-foreground/30 group-hover:h-4 group-hover:bg-muted-foreground/50'
                }
              `}
            />
            
            {/* Text */}
            <span 
              className={`
                text-xs font-medium tracking-widest uppercase
                transition-all duration-300 origin-center
                ${activeSection === section.id 
                  ? 'text-primary' 
                  : 'text-muted-foreground/50 group-hover:text-muted-foreground'
                }
              `}
              style={{
                writingMode: 'vertical-rl',
                textOrientation: 'mixed',
                transform: 'rotate(180deg)',
              }}
            >
              {section.number}
            </span>
          </button>
        ))}
      </div>
    </nav>
  );
};

export default SideRail;
