import { useState } from "react";
import { FAQ_ITEMS } from "@/lib/config";
import { useInView } from "@/hooks/useInView";
import { ChevronDown } from "lucide-react";

interface FAQItemProps {
  question: string;
  answer: string;
  isOpen: boolean;
  onToggle: () => void;
  index: number;
}

const FAQItem = ({ question, answer, isOpen, onToggle, index }: FAQItemProps) => (
  <div className="glass-card overflow-hidden">
    <button
      onClick={onToggle}
      className="w-full flex items-center justify-between p-6 text-left focus-ring rounded-xl"
      aria-expanded={isOpen}
      aria-controls={`faq-answer-${index}`}
    >
      <span className="text-lg font-medium text-foreground pr-4">{question}</span>
      <ChevronDown 
        className={`w-5 h-5 text-primary flex-shrink-0 transition-transform duration-300 ${isOpen ? 'rotate-180' : ''}`} 
      />
    </button>
    <div 
      id={`faq-answer-${index}`}
      className={`overflow-hidden transition-all duration-300 ${isOpen ? 'max-h-96' : 'max-h-0'}`}
    >
      <p className="px-6 pb-6 text-muted-foreground leading-relaxed">
        {answer}
      </p>
    </div>
  </div>
);

const FAQ = () => {
  const { ref, isInView } = useInView({ threshold: 0.1 });
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  return (
    <section 
      id="faq" 
      ref={ref}
      className="relative py-24 lg:py-32 lg:pl-[72px]"
    >
      <div className="container mx-auto px-4 lg:px-8">
        <div className="max-w-3xl mx-auto">
          {/* Section header */}
          <div className={`mb-16 text-center transition-all duration-700 ${isInView ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'}`}>
            <p className="section-number mb-4">
              <span>07</span> — FAQ
            </p>
            <h2 className="heading-editorial text-3xl sm:text-4xl lg:text-5xl text-foreground">
              Perguntas{" "}
              <span className="text-primary">frequentes</span>
            </h2>
          </div>
          
          {/* FAQ list */}
          <div className="space-y-4">
            {FAQ_ITEMS.map((item, index) => (
              <div
                key={index}
                className={`transition-all duration-700 ${isInView ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'}`}
                style={{ transitionDelay: `${(index + 1) * 100}ms` }}
              >
                <FAQItem
                  question={item.question}
                  answer={item.answer}
                  isOpen={openIndex === index}
                  onToggle={() => setOpenIndex(openIndex === index ? null : index)}
                  index={index}
                />
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default FAQ;
