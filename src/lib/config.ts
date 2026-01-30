// ============================================
// CONFIGURAÇÃO CENTRAL - GA Estratégias
// ============================================

export const CONFIG = {
  brand: {
    name: "GA Estratégias",
    tagline: "Consultoria Comercial",
    owner: "Grazielle",
  },
  
  links: {
    whatsapp: "WHATSAPP_LINK_PLACEHOLDER",
    linkedin: "LINKEDIN_LINK_PLACEHOLDER",
    email: "mailto:email@dominio.com",
    instagram: "INSTAGRAM_LINK_PLACEHOLDER",
  },
  
  seo: {
    title: "GA Estratégias | Consultoria Comercial com Grazielle",
    description: "Transforme sua operação comercial em uma máquina de resultados. Consultoria estratégica para empresas que querem crescer de forma sustentável.",
    ogImage: "/og-image.jpg",
  },
  
  // Ajuste a intensidade do plasma aqui
  plasma: {
    enabled: true,
    opacity: 0.6,
    blur: 120,
    glowStrength: 0.35,
    waveOpacity: 0.5,
    animationSpeed: 1, // 1 = normal, 0.5 = lento, 2 = rápido
  },
};

export const SECTIONS = [
  { id: "inicio", label: "Início", number: "00" },
  { id: "sobre", label: "Sobre", number: "01" },
  { id: "servicos", label: "Serviços", number: "02" },
  { id: "metodo", label: "Método", number: "03" },
  { id: "resultados", label: "Resultados", number: "04" },
  { id: "portfolio", label: "Portfólio", number: "05" },
  { id: "depoimentos", label: "Depoimentos", number: "06" },
  { id: "faq", label: "FAQ", number: "07" },
  { id: "contato", label: "Contato", number: "08" },
];

export const SERVICES = [
  {
    id: 1,
    title: "Diagnóstico Comercial",
    description: "Análise profunda da sua operação comercial para identificar gargalos, oportunidades e pontos de melhoria.",
    icon: "search",
  },
  {
    id: 2,
    title: "Estruturação de Processos",
    description: "Criação de fluxos comerciais claros, scripts de vendas e playbooks para sua equipe.",
    icon: "layers",
  },
  {
    id: 3,
    title: "Treinamento de Equipe",
    description: "Capacitação prática do seu time com técnicas de negociação e fechamento.",
    icon: "users",
  },
  {
    id: 4,
    title: "Mentoria Executiva",
    description: "Acompanhamento individual para líderes comerciais que buscam alta performance.",
    icon: "target",
  },
];

export const METHOD_STEPS = [
  {
    step: 1,
    title: "Diagnóstico",
    description: "Mapeamento completo da operação atual",
  },
  {
    step: 2,
    title: "Estratégia",
    description: "Definição de metas e plano de ação",
  },
  {
    step: 3,
    title: "Implementação",
    description: "Execução com acompanhamento semanal",
  },
  {
    step: 4,
    title: "Otimização",
    description: "Ajustes finos e escala dos resultados",
  },
];

export const RESULTS = [
  { value: 150, suffix: "+", label: "Empresas atendidas" },
  { value: 40, suffix: "%", label: "Aumento médio em vendas" },
  { value: 8, suffix: " anos", label: "De experiência" },
  { value: 95, suffix: "%", label: "Taxa de satisfação" },
];

export const PORTFOLIO = [
  {
    id: 1,
    title: "Reestruturação Comercial - Tech Startup",
    category: "Estruturação",
    description: "Implementação de processo comercial do zero, resultando em 3x mais conversões em 90 dias.",
    image: "/portfolio-1.jpg",
  },
  {
    id: 2,
    title: "Expansão Nacional - Varejo",
    category: "Estratégia",
    description: "Desenvolvimento de estratégia de expansão para 5 novos estados com time enxuto.",
    image: "/portfolio-2.jpg",
  },
  {
    id: 3,
    title: "Aceleração de Vendas - SaaS B2B",
    category: "Treinamento",
    description: "Treinamento de equipe de 12 vendedores com aumento de 60% no ticket médio.",
    image: "/portfolio-3.jpg",
  },
];

export const TESTIMONIALS = [
  {
    id: 1,
    name: "Carlos Silva",
    role: "CEO, TechFlow",
    content: "A Grazielle transformou nossa operação comercial. Em 3 meses, dobramos nossas vendas com a mesma equipe.",
    avatar: "/avatar-1.jpg",
  },
  {
    id: 2,
    name: "Ana Costa",
    role: "Diretora Comercial, Inova Corp",
    content: "Metodologia clara e resultados mensuráveis. A melhor decisão que tomamos foi contratar a GA Estratégias.",
    avatar: "/avatar-2.jpg",
  },
  {
    id: 3,
    name: "Roberto Mendes",
    role: "Fundador, Scale Up",
    content: "O diagnóstico foi cirúrgico. Identificou problemas que nem sabíamos que existiam e trouxe soluções práticas.",
    avatar: "/avatar-3.jpg",
  },
];

export const FAQ_ITEMS = [
  {
    question: "Quanto tempo dura uma consultoria?",
    answer: "O projeto mínimo é de 3 meses, tempo necessário para implementar mudanças estruturais e medir resultados. Projetos maiores podem durar de 6 a 12 meses.",
  },
  {
    question: "Vocês trabalham com empresas de qual porte?",
    answer: "Atendemos desde startups em fase de estruturação até empresas consolidadas que buscam otimizar sua operação comercial. O importante é ter vontade de crescer.",
  },
  {
    question: "Como funciona a mentoria executiva?",
    answer: "São encontros semanais de 1h com foco em desafios específicos do líder comercial, além de acesso a materiais exclusivos e suporte via WhatsApp.",
  },
  {
    question: "Qual o investimento necessário?",
    answer: "Cada projeto é personalizado. Após a conversa inicial gratuita, apresentamos uma proposta adequada ao seu momento e objetivos.",
  },
  {
    question: "Vocês garantem resultados?",
    answer: "Trabalhamos com metas claras definidas em contrato. Nossa taxa de sucesso é de 95%, comprovada por cases reais.",
  },
];
