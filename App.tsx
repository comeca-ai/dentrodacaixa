import React, { useState, useEffect } from 'react';
import { Menu, X, Target, Map, ShieldCheck, Users, ArrowRight, TrendingUp, Brain, BookOpen, Check, ExternalLink, Mic2, Box, Layers, PenTool, Ruler } from 'lucide-react';
import FadeIn from './components/FadeIn';
import Concierge from './components/Concierge';

// --- Types and Data ---

const NAV_LINKS = [
  { label: 'Visão', href: '#vision', id: 'vision' },
  { label: 'Quem Faz', href: '#profile', id: 'profile' },
  { label: 'Metodologia', href: '#methodology', id: 'methodology' },
  { label: 'Para Quem', href: '#audience', id: 'audience' },
  { label: 'Formatos', href: '#services', id: 'services' },
  { label: 'Contato', href: '#contact', id: 'contact' },
];

const PRESS_ITEMS = [
  { name: 'Forbes', desc: 'O futuro da IA nos Boards' },
  { name: 'Exame', desc: 'Gestão de Risco em Algoritmos' },
  { name: 'Valor', desc: 'Governança Corporativa e Tech' },
  { name: 'MIT Tech', desc: 'Estratégia Data-Driven' },
];

function App() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [activeSection, setActiveSection] = useState('hero');
  const [formStatus, setFormStatus] = useState<'idle' | 'submitting' | 'success'>('idle');

  // Scroll Detection
  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);

      const sections = NAV_LINKS.map(link => link.id).concat(['hero']);
      let current = 'hero';

      const heroEl = document.querySelector('section:first-of-type');
      if (heroEl) {
          const rect = heroEl.getBoundingClientRect();
           if (rect.top <= 100 && rect.bottom >= 100) current = 'hero';
      }

      for (const section of NAV_LINKS) {
        const element = document.getElementById(section.id);
        if (element) {
          const rect = element.getBoundingClientRect();
          if (rect.top <= 300 && rect.bottom >= 300) {
            current = section.id;
          }
        }
      }
      setActiveSection(current);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const handleFormSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setFormStatus('submitting');
    // Simulate API call
    setTimeout(() => {
      setFormStatus('success');
    }, 1500);
  };

  return (
    <div className="min-h-screen bg-box-cream text-box-charcoal overflow-x-hidden selection:bg-box-clay selection:text-white">
      
      {/* --- Header --- */}
      <header className={`fixed w-full z-40 transition-all duration-500 ${isScrolled ? 'bg-box-cream/90 backdrop-blur-md shadow-sm py-3 border-b border-box-sand/50' : 'bg-transparent py-6'}`}>
        <div className="container mx-auto px-6 flex justify-between items-center">
          <a href="#" className="font-serif text-2xl md:text-3xl font-bold tracking-tight text-box-charcoal relative z-50 flex items-center gap-2">
            <Box className="w-6 h-6 text-box-clay" strokeWidth={2} />
            Dentro da Caixa<span className="text-box-clay">.</span>
          </a>

          {/* Desktop Nav */}
          <nav className="hidden lg:flex items-center space-x-8">
            {NAV_LINKS.slice(0, 5).map((link) => (
              <a 
                key={link.label} 
                href={link.href} 
                className={`text-sm font-medium transition-all hover:text-box-clay relative group ${activeSection === link.id ? 'text-box-clay font-semibold' : 'text-box-charcoal/70'}`}
              >
                {link.label}
                <span className={`absolute -bottom-1 left-0 w-0 h-0.5 bg-box-clay transition-all group-hover:w-full ${activeSection === link.id ? 'w-full' : ''}`}></span>
              </a>
            ))}
            <a href="#contact" className="bg-box-charcoal text-white px-6 py-2.5 rounded-lg text-sm font-medium hover:bg-box-clay hover:shadow-[0_0_15px_rgba(154,91,74,0.4)] hover:scale-105 transition-all duration-300 shadow-lg">
              Agendar Imersão
            </a>
          </nav>

          {/* Mobile Menu Button */}
          <button className="lg:hidden p-2 relative z-50" onClick={() => setMobileMenuOpen(!mobileMenuOpen)}>
            {mobileMenuOpen ? <X /> : <Menu />}
          </button>
        </div>

        {/* Mobile Nav */}
        {mobileMenuOpen && (
          <div className="fixed inset-0 bg-box-cream/95 backdrop-blur-xl z-40 flex flex-col items-center justify-center space-y-8 animate-fade-in-up">
            {NAV_LINKS.map((link) => (
              <a key={link.label} href={link.href} onClick={() => setMobileMenuOpen(false)} className="text-2xl font-serif text-box-charcoal hover:text-box-clay transition-colors">
                {link.label}
              </a>
            ))}
            <a href="#contact" onClick={() => setMobileMenuOpen(false)} className="bg-box-clay text-white px-8 py-4 rounded-lg text-lg shadow-xl">
              Agendar Imersão
            </a>
          </div>
        )}
      </header>

      {/* --- Hero Section --- */}
      <section id="hero" className="relative min-h-screen flex items-center justify-center pt-20 overflow-hidden">
        {/* Animated Background */}
        <div className="absolute inset-0 z-0 overflow-hidden">
           <img 
             src="https://images.unsplash.com/photo-1506974210711-eff07a619d38?q=80&w=2070&auto=format&fit=crop" 
             alt="Abstract Architecture Structure" 
             className="w-full h-full object-cover opacity-10 grayscale mix-blend-multiply animate-slow-pan"
           />
           <div className="absolute inset-0 bg-gradient-to-b from-box-cream/80 via-box-cream/95 to-box-cream"></div>
           <div className="absolute top-1/3 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] bg-box-clay/5 rounded-full blur-[100px] animate-float"></div>
        </div>

        <div className="container mx-auto px-6 relative z-10 text-center max-w-5xl">
          <FadeIn delay={100}>
            <div className="inline-block mb-8 px-6 py-2 border border-box-clay/20 rounded-lg bg-white/50 backdrop-blur-sm shadow-sm">
              <span className="text-xs md:text-sm font-bold tracking-widest uppercase text-box-clay flex items-center gap-2">
                <Box size={12} />
                Studio de Visão & Estratégia
              </span>
            </div>
          </FadeIn>
          
          <FadeIn delay={300}>
            <h1 className="font-serif text-5xl md:text-7xl lg:text-8xl leading-[1.05] mb-8 text-box-charcoal tracking-tight">
              Dentro da <br className="hidden md:block" />
              <span className="italic text-box-clay relative inline-block">
                 Caixa
                 <svg className="absolute w-full h-3 -bottom-1 left-0 text-box-clay/20" viewBox="0 0 200 9" fill="none" xmlns="http://www.w3.org/2000/svg"><path d="M2.00025 7.00005C28.5002 2.50005 155.5 -2.49995 198 6.50005" stroke="currentColor" strokeWidth="3" strokeLinecap="round"/></svg>
              </span>.
            </h1>
          </FadeIn>

          <FadeIn delay={500}>
            <p className="text-lg md:text-2xl text-box-charcoal/70 max-w-3xl mx-auto mb-12 leading-relaxed font-light">
              Porque cada negócio tem sua própria estratégia e seu lugar no mundo. 
              Não vendemos soluções genéricas. Entramos na sua realidade para transformar visão em resultado concreto.
            </p>
          </FadeIn>

          <FadeIn delay={700} className="flex flex-col sm:flex-row items-center justify-center gap-6">
            <a href="#contact" className="group min-w-[220px] bg-box-clay text-white px-8 py-5 rounded-lg font-medium text-lg hover:bg-box-clayLight transition-all shadow-[0_10px_30px_rgba(154,91,74,0.3)] hover:shadow-[0_10px_40px_rgba(154,91,74,0.4)] hover:-translate-y-1 flex items-center justify-center gap-2 relative overflow-hidden">
              <span className="relative z-10 flex items-center gap-2">Entrar no Contexto <ArrowRight size={18} className="group-hover:translate-x-1 transition-transform" /></span>
              <div className="absolute inset-0 h-full w-full scale-0 rounded-lg transition-all duration-300 group-hover:scale-100 group-hover:bg-white/10"></div>
            </a>
            <a href="#profile" className="group min-w-[220px] bg-white border border-box-sand px-8 py-5 rounded-lg font-medium text-lg text-box-charcoal hover:border-box-clay transition-all shadow-sm hover:shadow-md flex items-center justify-center gap-2">
              Conhecer o Arquiteto
            </a>
          </FadeIn>
        </div>
      </section>

      {/* --- Vision / Why Inside the Box --- */}
      <section id="vision" className="py-24 bg-white relative">
        <div className="absolute top-0 left-0 w-full h-32 bg-gradient-to-b from-box-cream to-transparent"></div>
        
        <div className="container mx-auto px-6 relative">
          <FadeIn>
            <div className="max-w-3xl mx-auto text-center mb-20">
              <h2 className="font-serif text-4xl md:text-5xl mb-6 text-box-charcoal">Sair da caixa nem sempre é a resposta</h2>
              <p className="text-box-muted text-xl font-light">
                O mercado insiste em soluções disruptivas que ignoram quem você é. 
                Nós acreditamos que a melhor inovação é aquela que respeita a sua estrutura.
              </p>
            </div>
          </FadeIn>

          <div className="grid md:grid-cols-3 gap-10">
            {[
              { title: "Filtro de Relevância", text: "Não implementamos IA por hype. Analisamos seu legado e seus sistemas para aplicar tecnologia apenas onde ela potencializa o que já existe." },
              { title: "Respeito à História", text: "Grandes empresas não nasceram ontem. Nossas estratégias consideram sua cultura, compliance e governança como ativos, não obstáculos." },
              { title: "Soluções Sob Medida", text: "Em vez de forçar seu negócio a caber numa ferramenta pronta, desenhamos a arquitetura que se encaixa perfeitamente no seu fluxo." }
            ].map((item, i) => (
              <FadeIn key={i} delay={i * 150} className="p-10 bg-box-cream rounded-lg border border-box-sand hover:border-box-clay/30 transition-all hover:shadow-xl group relative overflow-hidden">
                <div className="absolute top-0 right-0 w-24 h-24 bg-box-sand/20 rounded-bl-full -mr-4 -mt-4 transition-transform group-hover:scale-150"></div>
                <div className="w-14 h-14 bg-white rounded-lg border border-box-sand flex items-center justify-center mb-8 text-box-clay font-serif text-2xl italic shadow-sm group-hover:scale-110 transition-transform duration-500 relative z-10">
                  <Box size={24} strokeWidth={1.5} />
                </div>
                <h3 className="font-serif text-2xl font-bold mb-4 text-box-charcoal relative z-10">{item.title}</h3>
                <p className="text-box-text/70 leading-relaxed font-light text-lg relative z-10">{item.text}</p>
              </FadeIn>
            ))}
          </div>
        </div>
      </section>

      {/* --- Profile (Jhonata Emerick) - BENTO GRID --- */}
      <section id="profile" className="py-24 bg-box-charcoal text-box-cream relative overflow-hidden">
        {/* Textures */}
        <div className="absolute inset-0 opacity-5 bg-[url('https://www.transparenttextures.com/patterns/stardust.png')]"></div>
        <div className="absolute top-0 right-0 w-[600px] h-[600px] bg-box-clay opacity-20 rounded-full blur-[150px] translate-x-1/3 -translate-y-1/3"></div>

        <div className="container mx-auto px-6 relative z-10">
           <div className="mb-12 flex flex-col md:flex-row md:items-end justify-between gap-6">
              <FadeIn>
                <div className="inline-block px-4 py-1 rounded-lg border border-white/20 bg-white/5 mb-6 text-sm font-medium tracking-wider uppercase">Quem constrói</div>
                <h2 className="font-serif text-4xl md:text-6xl leading-tight">
                    A visão por trás <br/> da <span className="text-box-clayLight italic">estratégia</span>.
                </h2>
              </FadeIn>
              <FadeIn delay={200} className="mb-2">
                 <a href="https://www.linkedin.com/in/jhonataemerick/" target="_blank" rel="noreferrer" className="text-white hover:text-box-clayLight transition-colors flex items-center gap-2 border-b border-white/30 pb-1 hover:border-box-clayLight">
                    Ver LinkedIn Completo <ArrowRight size={16} />
                 </a>
              </FadeIn>
           </div>

           {/* BENTO GRID */}
           <div className="grid grid-cols-1 md:grid-cols-3 md:grid-rows-2 gap-6">
              
              {/* Card 1: Photo */}
              <FadeIn className="md:col-span-1 md:row-span-2 h-[500px] md:h-auto relative group overflow-hidden rounded-lg border border-white/10">
                  <img 
                    src="https://media.licdn.com/dms/image/v2/D4D03AQFfJ7ppd1yQkg/profile-displayphoto-shrink_800_800/profile-displayphoto-shrink_800_800/0/1726663126655?e=1746662400&v=beta&t=vYyK-fGZ5M1Wb33a0M2P3lV_h14zD4yX1Z3Y1Z3Y1Z3" 
                    alt="Jhonata Emerick" 
                    className="w-full h-full object-cover grayscale group-hover:grayscale-0 transition-all duration-1000 scale-105 group-hover:scale-100"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-transparent to-transparent opacity-80"></div>
                  <div className="absolute bottom-6 left-6">
                      <h3 className="font-serif text-2xl text-white">Jhonata Emerick</h3>
                      <p className="text-white/60 text-sm uppercase tracking-widest">Founder & Strategist</p>
                  </div>
              </FadeIn>

              {/* Card 2: Bio */}
              <FadeIn delay={100} className="md:col-span-2 p-8 bg-white/5 backdrop-blur-sm border border-white/10 rounded-lg flex flex-col justify-center hover:bg-white/10 transition-colors">
                  <div className="mb-6">
                      <Ruler className="text-box-clayLight w-8 h-8 mb-4" />
                      <p className="text-xl font-light leading-relaxed text-white/80">
                        "Jhonata combina rigor acadêmico com pragmatismo de mercado. Fundou a <strong className="text-white">Datarisk</strong>, onde aprendeu que a tecnologia mais avançada é inútil se não resolver uma dor real do negócio. Hoje, ajuda C-Levels a separar o sinal do ruído."
                      </p>
                  </div>
                  <div className="flex gap-4 mt-auto">
                      <span className="px-3 py-1 bg-white/10 rounded text-xs font-medium">Doutor em Computação</span>
                      <span className="px-3 py-1 bg-white/10 rounded text-xs font-medium">Mestre em Finanças</span>
                  </div>
              </FadeIn>

              {/* Card 3: Book */}
              <FadeIn delay={200} className="md:col-span-1 p-8 bg-box-clay/20 border border-white/10 rounded-lg flex flex-col justify-between group hover:bg-box-clay/30 transition-colors relative overflow-hidden">
                  <div className="absolute -right-4 -top-4 w-24 h-24 bg-box-clay rounded-full blur-2xl opacity-40"></div>
                  <div>
                      <BookOpen className="text-white w-6 h-6 mb-4" />
                      <h4 className="font-serif text-xl text-white mb-2">Autor de "Econometria com EViews"</h4>
                      <p className="text-white/60 text-sm">Fundamentação matemática sólida aplicada à realidade.</p>
                  </div>
              </FadeIn>

              {/* Card 4: Newsletter */}
              <FadeIn delay={300} className="md:col-span-1 p-8 bg-white text-box-charcoal rounded-lg flex flex-col justify-between group hover:scale-[1.02] transition-transform shadow-xl">
                  <div className="flex justify-between items-start">
                     <Mic2 className="text-box-charcoal w-6 h-6" />
                     <ExternalLink size={16} className="opacity-0 group-hover:opacity-100 transition-opacity" />
                  </div>
                  <div>
                      <div className="text-xs font-bold tracking-widest uppercase text-box-clay mb-2">Newsletter</div>
                      <h4 className="font-serif text-2xl font-bold mb-1">O Joio do Trigo</h4>
                      <p className="text-box-muted text-sm">Curadoria semanal sobre tecnologia e negócios.</p>
                  </div>
              </FadeIn>

           </div>
        </div>
      </section>

      {/* --- Social Proof --- */}
      <section className="py-16 border-b border-box-sand/30 bg-white">
        <div className="container mx-auto px-6">
           <p className="text-center text-xs uppercase tracking-[0.2em] text-box-muted mb-12">Reconhecimento e Confiança</p>
           <div className="flex flex-wrap justify-center items-center gap-12 md:gap-24">
             {PRESS_ITEMS.map((item, i) => (
               <div key={i} className="text-center group cursor-default opacity-40 hover:opacity-100 transition-opacity duration-500 grayscale hover:grayscale-0">
                 <h4 className="font-serif text-3xl font-bold text-box-charcoal group-hover:text-box-clay transition-colors">{item.name}</h4>
               </div>
             ))}
           </div>
        </div>
      </section>

      {/* --- Methodology (Inside the Box) --- */}
      <section id="methodology" className="py-32 bg-box-cream">
        <div className="container mx-auto px-6">
          <div className="text-center mb-24">
            <h2 className="font-serif text-4xl md:text-5xl mb-6">Metodologia: Entrando na Caixa</h2>
            <p className="text-box-muted text-xl">Nossa abordagem para transformar complexidade em estrutura.</p>
          </div>

          <div className="grid md:grid-cols-4 gap-8 relative">
            {/* Connecting Line */}
            <div className="hidden md:block absolute top-12 left-10 right-10 h-[1px] bg-box-clay/20 z-0"></div>

            {[
              { 
                step: "01", title: "Imersão", 
                desc: "Entramos no ambiente do cliente para entender a cultura, os sistemas legados e as dores reais, sem julgamentos prévios.",
                icon: <Box className="w-6 h-6" />
              },
              { 
                step: "02", title: "Mapeamento", 
                desc: "Identificamos onde a IA pode gerar valor imediato e onde ela cria riscos desnecessários. Separamos o hype da utilidade.",
                icon: <Map className="w-6 h-6" />
              },
              { 
                step: "03", title: "Desenho", 
                desc: "Arquitetamos a solução (Copilots, Automações, Governança) respeitando as restrições e potenciais do seu negócio.",
                icon: <PenTool className="w-6 h-6" />
              },
              { 
                step: "04", title: "Construção", 
                desc: "Implementamos ou orientamos a execução com foco em usabilidade, ética e retorno sobre o investimento.",
                icon: <Layers className="w-6 h-6" />
              },
            ].map((card, i) => (
              <FadeIn key={i} delay={i * 150} className="relative group h-full">
                <div className="h-full p-8 bg-white rounded-lg shadow-sm hover:shadow-2xl transition-all duration-500 border-t-4 border-transparent hover:border-box-clay flex flex-col">
                  <div className="w-12 h-12 bg-box-cream rounded-lg border border-box-sand flex items-center justify-center mb-6 relative z-10 group-hover:bg-box-clay group-hover:text-white transition-colors duration-300">
                    {card.icon}
                  </div>
                  <div className="text-xs font-bold tracking-widest text-box-muted mb-2">FASE {card.step}</div>
                  <h3 className="font-serif text-2xl font-bold mb-4 text-box-charcoal">{card.title}</h3>
                  <p className="text-box-text/70 relative z-10 leading-relaxed text-sm">{card.desc}</p>
                </div>
              </FadeIn>
            ))}
          </div>
        </div>
      </section>

      {/* --- Services --- */}
      <section id="services" className="py-24 bg-box-charcoal text-box-cream relative">
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,_var(--tw-gradient-stops))] from-box-clay/10 via-box-charcoal to-box-charcoal pointer-events-none"></div>

        <div className="container mx-auto px-6 text-center mb-16 relative z-10">
          <h2 className="font-serif text-3xl md:text-5xl mb-6 text-white">Formatos de Estratégia</h2>
          <p className="text-white/60 max-w-2xl mx-auto text-lg font-light">Como podemos ajudar a organizar a visão de IA do seu negócio.</p>
        </div>

        <div className="container mx-auto px-6 grid md:grid-cols-3 gap-8 relative z-10">
          {[
            {
              title: "Sprint de Contexto",
              subtitle: "Diagnóstico (4 semanas)",
              desc: "Um mergulho profundo para mapear maturidade, riscos e oportunidades de IA, entregando um roadmap claro e pé no chão.",
              features: ["Mapa de Oportunidades", "Análise de Risco/Compliance", "Roadmap Técnico", "Workshop Executivo"]
            },
            {
              title: "Copilot do Board",
              subtitle: "Advisory Pontual",
              desc: "Aconselhamento estratégico para conselhos e C-Level, traduzindo 'tech-speak' para linguagem de negócios e validando teses.",
              features: ["Parecer Independente", "Validação de Fornecedores", "Q&A para Conselheiros", "Mitigação de Hype"]
            },
            {
              title: "Arquitetura de Solução",
              subtitle: "Projeto Específico",
              desc: "Desenho funcional e técnico de soluções de IA (Concierges, RAGs, Automações) prontos para serem desenvolvidos pela sua TI.",
              features: ["Design de Copilots", "Especificação Técnica", "Governança de Dados", "Acompanhamento de MVP"]
            }
          ].map((service, i) => (
            <FadeIn key={i} delay={i * 100} className="h-full">
              <div className="h-full bg-white/5 backdrop-blur-md border border-white/10 p-8 rounded-lg hover:bg-white/10 transition-all hover:-translate-y-1 flex flex-col group">
                <div className="mb-8">
                  <span className="inline-block px-3 py-1 rounded-full bg-white/5 text-[10px] font-bold tracking-widest uppercase text-box-clayLight mb-4">{service.subtitle}</span>
                  <h3 className="font-serif text-3xl font-bold text-white group-hover:text-box-clayLight transition-colors">{service.title}</h3>
                </div>
                <p className="text-white/70 mb-8 flex-grow font-light text-base leading-relaxed">
                  {service.desc}
                </p>
                <ul className="space-y-4 pt-8 border-t border-white/5">
                  {service.features.map((f, idx) => (
                    <li key={idx} className="text-sm text-white/60 flex items-center gap-3">
                      <Check size={14} className="text-box-clayLight" />
                      {f}
                    </li>
                  ))}
                </ul>
              </div>
            </FadeIn>
          ))}
        </div>
      </section>

      {/* --- Audience --- */}
      <section id="audience" className="py-24 bg-white border-b border-box-sand">
        <div className="container mx-auto px-6">
           <div className="mb-16 text-center">
              <h2 className="font-serif text-4xl mb-4">Para quem construímos</h2>
           </div>
           <div className="grid md:grid-cols-3 gap-8">
             {[
               {
                 title: "CEOs e Conselhos",
                 desc: "Que precisam de clareza sobre onde investir em IA sem colocar a reputação ou o caixa da empresa em risco.",
                 icon: <ShieldCheck className="w-8 h-8 text-box-clay" />
               },
               {
                 title: "CFOs e CROs",
                 desc: "Que buscam auditar a eficiência dos modelos e garantir que a 'inovação' traga ROI mensurável e governança.",
                 icon: <TrendingUp className="w-8 h-8 text-box-clay" />
               },
               {
                 title: "Gestores de Fundo",
                 desc: "Que precisam validar a tese tecnológica de suas investidas com um olhar técnico, cético e experiente.",
                 icon: <Users className="w-8 h-8 text-box-clay" />
               }
             ].map((item, i) => (
               <FadeIn key={i} className="flex flex-col items-center text-center p-6">
                 <div className="bg-box-cream p-4 rounded-full mb-6">{item.icon}</div>
                 <h3 className="font-serif text-2xl mb-4 text-box-charcoal">{item.title}</h3>
                 <p className="text-box-muted leading-relaxed">{item.desc}</p>
               </FadeIn>
             ))}
           </div>
        </div>
      </section>

      {/* --- Final CTA --- */}
      <section id="contact" className="py-24 bg-box-cream border-t border-box-clay/10 relative overflow-hidden">
        <div className="absolute -left-24 top-1/2 w-96 h-96 bg-box-clay/5 rounded-full mix-blend-multiply blur-3xl animate-float"></div>
        <div className="absolute -right-24 top-0 w-96 h-96 bg-box-sand/30 rounded-full mix-blend-multiply blur-3xl animate-float" style={{ animationDelay: '2s' }}></div>

        <div className="container mx-auto px-6 max-w-4xl text-center relative z-10">
          <FadeIn>
            <h2 className="font-serif text-5xl md:text-7xl mb-8 text-box-charcoal">
              Vamos olhar para dentro?
            </h2>
            <p className="text-xl md:text-2xl text-box-muted mb-16 font-light max-w-2xl mx-auto">
              Agende uma conversa para entendermos o momento do seu negócio e como a IA pode (ou não) se encaixar nele.
            </p>
          </FadeIn>

          <FadeIn delay={200}>
            <div className="bg-white/80 backdrop-blur-sm p-8 md:p-12 rounded-lg shadow-[0_20px_50px_rgba(0,0,0,0.05)] text-left max-w-2xl mx-auto relative overflow-hidden border border-white/50">
               
               {formStatus === 'success' ? (
                 <div className="absolute inset-0 bg-white z-20 flex flex-col items-center justify-center p-8 animate-fade-in">
                   <div className="w-24 h-24 bg-green-50 text-green-600 rounded-full flex items-center justify-center mb-6 animate-bounce">
                     <Check size={48} />
                   </div>
                   <h3 className="font-serif text-3xl text-box-charcoal mb-4 text-center">Recebido</h3>
                   <p className="text-box-muted text-center mb-8 max-w-md">
                     Seus dados estão seguros conosco. Entraremos em contato em breve para agendar sua imersão.
                   </p>
                   <button onClick={() => setFormStatus('idle')} className="text-sm font-bold uppercase tracking-widest text-box-clay hover:underline">
                     Enviar nova mensagem
                   </button>
                 </div>
               ) : (
                 <form onSubmit={handleFormSubmit} className={`transition-opacity duration-500 ${formStatus === 'submitting' ? 'opacity-50' : 'opacity-100'}`}>
                    <div className="grid md:grid-cols-2 gap-6 mb-6">
                      <div>
                        <label className="block text-xs font-bold uppercase tracking-widest text-box-muted mb-2">Nome</label>
                        <input required type="text" className="w-full bg-box-cream/50 border border-box-sand rounded-lg px-4 py-3 focus:ring-2 focus:ring-box-clay focus:border-transparent outline-none transition-all placeholder-box-muted/50 hover:bg-white" placeholder="Seu nome" />
                      </div>
                      <div>
                        <label className="block text-xs font-bold uppercase tracking-widest text-box-muted mb-2">E-mail</label>
                        <input required type="email" className="w-full bg-box-cream/50 border border-box-sand rounded-lg px-4 py-3 focus:ring-2 focus:ring-box-clay focus:border-transparent outline-none transition-all placeholder-box-muted/50 hover:bg-white" placeholder="voce@empresa.com" />
                      </div>
                    </div>
                    <div className="mb-6">
                      <label className="block text-xs font-bold uppercase tracking-widest text-box-muted mb-2">Empresa</label>
                      <input required type="text" className="w-full bg-box-cream/50 border border-box-sand rounded-lg px-4 py-3 focus:ring-2 focus:ring-box-clay focus:border-transparent outline-none transition-all placeholder-box-muted/50 hover:bg-white" placeholder="Nome da organização" />
                    </div>
                    <div className="mb-8">
                      <label className="block text-xs font-bold uppercase tracking-widest text-box-muted mb-2">Contexto (Opcional)</label>
                      <textarea rows={3} className="w-full bg-box-cream/50 border border-box-sand rounded-lg px-4 py-3 focus:ring-2 focus:ring-box-clay focus:border-transparent outline-none transition-all placeholder-box-muted/50 hover:bg-white" placeholder="Qual o principal desafio hoje?"></textarea>
                    </div>

                    <button type="submit" disabled={formStatus === 'submitting'} className="w-full bg-box-clay text-white font-medium py-4 rounded-lg hover:bg-box-clayLight transition-colors flex items-center justify-center gap-2 group disabled:cursor-not-allowed shadow-[0_4px_14px_0_rgba(154,91,74,0.39)] hover:shadow-[0_6px_20px_rgba(154,91,74,0.23)] hover:-translate-y-0.5">
                      {formStatus === 'submitting' ? 'Enviando...' : 'Solicitar Agenda'}
                      {!formStatus.includes('submit') && <ArrowRight size={20} className="group-hover:translate-x-1 transition-transform" />}
                    </button>
                 </form>
               )}
            </div>
          </FadeIn>
        </div>
      </section>

      {/* --- Footer --- */}
      <footer className="bg-box-charcoal text-white/40 py-12 border-t border-white/10">
        <div className="container mx-auto px-6 flex flex-col md:flex-row justify-between items-center gap-6">
          <div className="font-serif text-2xl text-white flex items-center gap-2">
            <Box size={20} className="text-box-clay" />
            Dentro da Caixa
          </div>
          <div className="text-sm font-light">
            &copy; {new Date().getFullYear()} Dentro da Caixa. Estratégia de IA e Contexto.
          </div>
          <div className="flex gap-8 text-sm font-medium tracking-wide">
            <a href="https://www.linkedin.com/in/jhonataemerick/" target="_blank" rel="noreferrer" className="hover:text-white transition-colors">LinkedIn</a>
            <a href="#" className="hover:text-white transition-colors">Newsletter</a>
          </div>
        </div>
      </footer>

      {/* --- AI Concierge Widget --- */}
      <Concierge activeSection={activeSection} />

    </div>
  );
}

export default App;