import { CONFIG } from "@/lib/config";
import { useInView } from "@/hooks/useInView";
import { Linkedin, Mail, ArrowUpRight } from "lucide-react";

const About = () => {
  const { ref, isInView } = useInView({ threshold: 0.2 });

  return (
    <section 
      id="sobre" 
      ref={ref}
      className="relative py-24 lg:py-32 lg:pl-[72px]"
    >
      <div className="container mx-auto px-4 lg:px-8">
        <div className="max-w-6xl mx-auto">
          {/* Section header */}
          <div className={`mb-16 transition-all duration-700 ${isInView ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'}`}>
            <p className="section-number mb-4">
              <span>01</span> — Sobre
            </p>
          </div>
          
          <div className="grid lg:grid-cols-2 gap-12 lg:gap-20 items-center">
            {/* Image */}
            <div 
              className={`relative transition-all duration-700 delay-200 ${isInView ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'}`}
            >
              <div className="relative aspect-[4/5] rounded-3xl overflow-hidden glass-card">
                <img 
                  src="/profile.jpg" 
                  alt="Foto de perfil de Grazielle"
                  className="w-full h-full object-cover"
                  loading="lazy"
                  decoding="async"
                  onError={(e) => {
                    e.currentTarget.src = "/placeholder.svg";
                  }}
                />
                <div className="absolute inset-0 bg-gradient-to-t from-background/80 via-transparent to-transparent" />
              </div>
              
              {/* Floating card */}
              <div className="absolute -bottom-6 -right-6 glass-card p-6 max-w-[200px]">
                <p className="text-3xl font-bold font-heading text-primary">8+</p>
                <p className="text-sm text-muted-foreground mt-1">Anos transformando vendas</p>
              </div>
            </div>
            
            {/* Content */}
            <div className={`transition-all duration-700 delay-300 ${isInView ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'}`}>
              <h2 className="heading-editorial text-3xl sm:text-4xl lg:text-5xl text-foreground mb-6">
                Prazer, sou a{" "}
                <span className="text-primary">{CONFIG.brand.owner}</span>
              </h2>
              
              <div className="space-y-4 text-lg text-muted-foreground leading-relaxed">
                <p>
                  Há mais de 8 anos ajudo empresas a saírem do caos comercial e 
                  construírem operações de vendas previsíveis e escaláveis.
                </p>
                <p>
                  Já atendi mais de 150 empresas, de startups a grupos consolidados, 
                  sempre com uma premissa: <span className="text-foreground font-medium">estratégia boa é aquela que vira rotina.</span>
                </p>
                <p>
                  Minha metodologia combina diagnóstico profundo, estruturação de 
                  processos e capacitação de equipe. Porque não adianta ter um 
                  plano bonito se o time não executa.
                </p>
              </div>
              
              {/* Social links */}
              <div className="mt-8 flex items-center gap-4">
                <a
                  href={CONFIG.links.linkedin}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group flex items-center gap-2 px-5 py-3 glass-card-hover text-foreground font-medium rounded-xl focus-ring"
                >
                  <Linkedin className="w-5 h-5 text-primary" />
                  LinkedIn
                  <ArrowUpRight className="w-4 h-4 opacity-50 group-hover:opacity-100 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-all" />
                </a>
                <a
                  href={CONFIG.links.email}
                  className="group flex items-center gap-2 px-5 py-3 glass-card-hover text-foreground font-medium rounded-xl focus-ring"
                >
                  <Mail className="w-5 h-5 text-primary" />
                  E-mail
                  <ArrowUpRight className="w-4 h-4 opacity-50 group-hover:opacity-100 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-all" />
                </a>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default About;
