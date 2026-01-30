import { METHOD_STEPS } from "@/lib/config";
import { useInView } from "@/hooks/useInView";

const Method = () => {
  const { ref, isInView } = useInView({ threshold: 0.1 });

  return (
    <section 
      id="metodo" 
      ref={ref}
      className="relative py-24 lg:py-32 lg:pl-[72px]"
    >
      <div className="container mx-auto px-4 lg:px-8">
        <div className="max-w-6xl mx-auto">
          {/* Section header */}
          <div className={`mb-16 text-center transition-all duration-700 ${isInView ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'}`}>
            <p className="section-number mb-4">
              <span>03</span> — Método
            </p>
            <h2 className="heading-editorial text-3xl sm:text-4xl lg:text-5xl text-foreground">
              4 etapas para{" "}
              <span className="text-primary">resultados reais</span>
            </h2>
          </div>
          
          {/* Steps */}
          <div className="relative">
            {/* Connection line */}
            <div className="absolute top-1/2 left-0 right-0 h-px bg-gradient-to-r from-transparent via-primary/30 to-transparent hidden lg:block" />
            
            <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6 lg:gap-4">
              {METHOD_STEPS.map((step, index) => (
                <div
                  key={step.step}
                  className={`
                    relative text-center transition-all duration-700
                    ${isInView ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'}
                  `}
                  style={{ transitionDelay: `${(index + 1) * 150}ms` }}
                >
                  {/* Step number */}
                  <div className="relative inline-flex items-center justify-center w-20 h-20 rounded-full glass-card glow-primary-soft mb-6">
                    <span className="text-3xl font-heading font-bold text-primary">
                      {step.step}
                    </span>
                  </div>
                  
                  {/* Content */}
                  <h3 className="text-xl font-heading font-semibold text-foreground mb-2">
                    {step.title}
                  </h3>
                  <p className="text-muted-foreground text-sm">
                    {step.description}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Method;
