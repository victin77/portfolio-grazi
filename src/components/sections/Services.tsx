import { SERVICES } from "@/lib/config";
import { useInView } from "@/hooks/useInView";
import { Search, Layers, Users, Target } from "lucide-react";

const iconMap: Record<string, React.ComponentType<{ className?: string }>> = {
  search: Search,
  layers: Layers,
  users: Users,
  target: Target,
};

const Services = () => {
  const { ref, isInView } = useInView({ threshold: 0.1 });

  return (
    <section 
      id="servicos" 
      ref={ref}
      className="relative py-24 lg:py-32 lg:pl-[72px]"
    >
      <div className="container mx-auto px-4 lg:px-8">
        <div className="max-w-6xl mx-auto">
          {/* Section header */}
          <div className={`mb-16 transition-all duration-700 ${isInView ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'}`}>
            <p className="section-number mb-4">
              <span>02</span> — Serviços
            </p>
            <h2 className="heading-editorial text-3xl sm:text-4xl lg:text-5xl text-foreground max-w-3xl">
              Do diagnóstico à{" "}
              <span className="text-primary">alta performance</span>
            </h2>
          </div>
          
          {/* Services grid */}
          <div className="grid sm:grid-cols-2 gap-6">
            {SERVICES.map((service, index) => {
              const Icon = iconMap[service.icon];
              return (
                <div
                  key={service.id}
                  className={`
                    group glass-card-hover p-8 transition-all duration-700
                    ${isInView ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'}
                  `}
                  style={{ transitionDelay: `${(index + 1) * 100}ms` }}
                >
                  {/* Icon */}
                  <div className="w-14 h-14 rounded-2xl bg-primary/10 flex items-center justify-center mb-6 group-hover:bg-primary/20 transition-colors">
                    {Icon && <Icon className="w-7 h-7 text-primary" />}
                  </div>
                  
                  {/* Content */}
                  <h3 className="text-xl font-heading font-semibold text-foreground mb-3">
                    {service.title}
                  </h3>
                  <p className="text-muted-foreground leading-relaxed">
                    {service.description}
                  </p>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
};

export default Services;
