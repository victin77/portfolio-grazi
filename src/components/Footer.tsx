import { CONFIG } from "@/lib/config";

const Footer = () => {
  const currentYear = new Date().getFullYear();
  
  return (
    <footer className="relative py-12 lg:pl-[72px] border-t border-border/50">
      <div className="container mx-auto px-4 lg:px-8">
        <div className="max-w-6xl mx-auto">
          <div className="flex flex-col md:flex-row items-center justify-between gap-6">
            {/* Brand */}
            <div className="flex items-center gap-2">
              <span className="text-xl font-bold font-heading text-foreground">
                GA
              </span>
              <span className="text-primary font-medium text-sm">
                Estratégias
              </span>
            </div>
            
            {/* Copyright */}
            <p className="text-sm text-muted-foreground text-center">
              © {currentYear} {CONFIG.brand.name}. Todos os direitos reservados.
            </p>
            
            {/* Links */}
            <div className="flex items-center gap-6">
              <a
                href={CONFIG.links.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                className="text-sm text-muted-foreground hover:text-primary transition-colors focus-ring rounded"
              >
                LinkedIn
              </a>
              <a
                href={CONFIG.links.email}
                className="text-sm text-muted-foreground hover:text-primary transition-colors focus-ring rounded"
              >
                E-mail
              </a>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
