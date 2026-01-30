import { useState, useEffect, useCallback } from "react";
import { PORTFOLIO } from "@/lib/config";
import { useInView } from "@/hooks/useInView";
import { X, ArrowUpRight } from "lucide-react";

interface PortfolioModalProps {
  item: typeof PORTFOLIO[0] | null;
  onClose: () => void;
}

const PortfolioModal = ({ item, onClose }: PortfolioModalProps) => {
  const handleKeyDown = useCallback((e: KeyboardEvent) => {
    if (e.key === "Escape") onClose();
  }, [onClose]);
  
  useEffect(() => {
    if (item) {
      document.addEventListener("keydown", handleKeyDown);
      document.body.style.overflow = "hidden";
    }
    return () => {
      document.removeEventListener("keydown", handleKeyDown);
      document.body.style.overflow = "";
    };
  }, [item, handleKeyDown]);
  
  if (!item) return null;
  
  return (
    <div 
      className="fixed inset-0 z-50 flex items-center justify-center p-4"
      role="dialog"
      aria-modal="true"
      aria-labelledby="modal-title"
    >
      {/* Backdrop */}
      <div 
        className="absolute inset-0 bg-background/90 backdrop-blur-lg animate-fade-in"
        onClick={onClose}
      />
      
      {/* Modal content */}
      <div className="relative w-full max-w-3xl glass-card p-8 animate-scale-in">
        <button
          onClick={onClose}
          className="absolute top-4 right-4 p-2 text-muted-foreground hover:text-foreground transition-colors focus-ring rounded-lg"
          aria-label="Fechar modal"
        >
          <X className="w-6 h-6" />
        </button>
        
        <div className="aspect-video rounded-xl overflow-hidden mb-6 bg-muted">
          <img 
            src={item.image}
            alt={item.title}
            className="w-full h-full object-cover"
            onError={(e) => {
              e.currentTarget.src = 'https://images.unsplash.com/photo-1460925895917-afdab827c52f?w=800&h=450&fit=crop';
            }}
          />
        </div>
        
        <span className="text-xs font-medium text-primary uppercase tracking-wider">
          {item.category}
        </span>
        <h3 id="modal-title" className="text-2xl font-heading font-semibold text-foreground mt-2 mb-4">
          {item.title}
        </h3>
        <p className="text-muted-foreground leading-relaxed">
          {item.description}
        </p>
      </div>
    </div>
  );
};

const Portfolio = () => {
  const { ref, isInView } = useInView({ threshold: 0.1 });
  const [selectedItem, setSelectedItem] = useState<typeof PORTFOLIO[0] | null>(null);

  return (
    <>
      <section 
        id="portfolio" 
        ref={ref}
        className="relative py-24 lg:py-32 lg:pl-[72px]"
      >
        <div className="container mx-auto px-4 lg:px-8">
          <div className="max-w-6xl mx-auto">
            {/* Section header */}
            <div className={`mb-16 transition-all duration-700 ${isInView ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'}`}>
              <p className="section-number mb-4">
                <span>05</span> — Portfólio
              </p>
              <h2 className="heading-editorial text-3xl sm:text-4xl lg:text-5xl text-foreground">
                Cases de{" "}
                <span className="text-primary">sucesso</span>
              </h2>
            </div>
            
            {/* Portfolio grid */}
            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
              {PORTFOLIO.map((item, index) => (
                <button
                  key={item.id}
                  onClick={() => setSelectedItem(item)}
                  className={`
                    group text-left glass-card-hover overflow-hidden transition-all duration-700 focus-ring rounded-2xl
                    ${isInView ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'}
                  `}
                  style={{ transitionDelay: `${(index + 1) * 100}ms` }}
                  aria-label={`Ver detalhes: ${item.title}`}
                >
                  {/* Image */}
                  <div className="aspect-video overflow-hidden">
                    <img 
                      src={item.image}
                      alt={item.title}
                      className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                      onError={(e) => {
                        e.currentTarget.src = 'https://images.unsplash.com/photo-1460925895917-afdab827c52f?w=800&h=450&fit=crop';
                      }}
                    />
                  </div>
                  
                  {/* Content */}
                  <div className="p-6">
                    <div className="flex items-center justify-between mb-2">
                      <span className="text-xs font-medium text-primary uppercase tracking-wider">
                        {item.category}
                      </span>
                      <ArrowUpRight className="w-4 h-4 text-muted-foreground group-hover:text-primary transition-colors" />
                    </div>
                    <h3 className="text-lg font-heading font-semibold text-foreground line-clamp-2">
                      {item.title}
                    </h3>
                  </div>
                </button>
              ))}
            </div>
          </div>
        </div>
      </section>
      
      <PortfolioModal item={selectedItem} onClose={() => setSelectedItem(null)} />
    </>
  );
};

export default Portfolio;
