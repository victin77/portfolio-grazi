import { CONFIG } from "@/lib/config";
import { useInView } from "@/hooks/useInView";
import { ArrowRight, Mail, MessageCircle, Linkedin } from "lucide-react";

const Contact = () => {
  const { ref, isInView } = useInView({ threshold: 0.2 });

  return (
    <section 
      id="contato" 
      ref={ref}
      className="relative py-24 lg:py-32 lg:pl-[72px]"
    >
      <div className="container mx-auto px-4 lg:px-8">
        <div className="max-w-4xl mx-auto text-center">
          {/* Section header */}
          <div className={`mb-12 transition-all duration-700 ${isInView ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'}`}>
            <p className="section-number mb-4">
              <span>08</span> — Contato
            </p>
            <h2 className="heading-editorial text-3xl sm:text-4xl lg:text-5xl xl:text-6xl text-foreground mb-6">
              Vamos transformar{" "}
              <span className="text-primary">suas vendas?</span>
            </h2>
            <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
              Agende uma conversa gratuita e descubra como posso ajudar sua empresa 
              a construir uma operação comercial de alta performance.
            </p>
          </div>
          
          {/* Main CTA */}
          <div className={`mb-12 transition-all duration-700 delay-200 ${isInView ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'}`}>
            <a
              href={CONFIG.links.whatsapp}
              target="_blank"
              rel="noopener noreferrer"
              className="group inline-flex items-center gap-3 px-10 py-5 bg-primary text-primary-foreground text-lg font-semibold rounded-2xl hover:bg-primary/90 transition-all glow-primary hover:scale-105 focus-ring"
            >
              <MessageCircle className="w-6 h-6" />
              Agendar conversa no WhatsApp
              <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
            </a>
          </div>
          
          {/* Alternative contact */}
          <div className={`flex flex-col sm:flex-row items-center justify-center gap-4 transition-all duration-700 delay-300 ${isInView ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'}`}>
            <a
              href={CONFIG.links.email}
              className="flex items-center gap-2 px-6 py-3 glass-card-hover text-foreground font-medium rounded-xl focus-ring"
            >
              <Mail className="w-5 h-5 text-primary" />
              E-mail
            </a>
            <a
              href={CONFIG.links.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-2 px-6 py-3 glass-card-hover text-foreground font-medium rounded-xl focus-ring"
            >
              <Linkedin className="w-5 h-5 text-primary" />
              LinkedIn
            </a>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Contact;
