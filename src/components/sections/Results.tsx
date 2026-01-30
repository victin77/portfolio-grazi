import { RESULTS } from "@/lib/config";
import { useInView } from "@/hooks/useInView";
import { useEffect, useState } from "react";

interface AnimatedCounterProps {
  value: number;
  suffix: string;
  isInView: boolean;
  delay: number;
}

const AnimatedCounter = ({ value, suffix, isInView, delay }: AnimatedCounterProps) => {
  const [count, setCount] = useState(0);
  
  useEffect(() => {
    if (!isInView) return;
    
    const timeout = setTimeout(() => {
      const duration = 2000;
      const steps = 60;
      const increment = value / steps;
      let current = 0;
      
      const timer = setInterval(() => {
        current += increment;
        if (current >= value) {
          setCount(value);
          clearInterval(timer);
        } else {
          setCount(Math.floor(current));
        }
      }, duration / steps);
      
      return () => clearInterval(timer);
    }, delay);
    
    return () => clearTimeout(timeout);
  }, [isInView, value, delay]);
  
  return (
    <span className="text-5xl sm:text-6xl lg:text-7xl font-heading font-bold text-primary">
      {count}{suffix}
    </span>
  );
};

const Results = () => {
  const { ref, isInView } = useInView({ threshold: 0.2 });

  return (
    <section 
      id="resultados" 
      ref={ref}
      className="relative py-24 lg:py-32 lg:pl-[72px]"
    >
      <div className="container mx-auto px-4 lg:px-8">
        <div className="max-w-6xl mx-auto">
          {/* Section header */}
          <div className={`mb-16 text-center transition-all duration-700 ${isInView ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'}`}>
            <p className="section-number mb-4">
              <span>04</span> — Resultados
            </p>
            <h2 className="heading-editorial text-3xl sm:text-4xl lg:text-5xl text-foreground">
              Números que{" "}
              <span className="text-primary">falam por si</span>
            </h2>
          </div>
          
          {/* Stats grid */}
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-8">
            {RESULTS.map((result, index) => (
              <div
                key={index}
                className={`
                  text-center glass-card p-8 transition-all duration-700
                  ${isInView ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'}
                `}
                style={{ transitionDelay: `${(index + 1) * 100}ms` }}
              >
                <AnimatedCounter 
                  value={result.value} 
                  suffix={result.suffix}
                  isInView={isInView}
                  delay={index * 200}
                />
                <p className="text-muted-foreground mt-3 text-sm font-medium">
                  {result.label}
                </p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default Results;
