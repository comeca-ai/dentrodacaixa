import React, { useState, useEffect, useRef } from 'react';
import { MessageSquare, X, Send, Box, Minimize2 } from 'lucide-react';
import { startChat, sendMessageToGemini } from '../services/geminiService';
import { ChatMessage } from '../types';

interface ConciergeProps {
  activeSection?: string;
}

const SECTION_PROMPTS: Record<string, string> = {
  'hero': 'Sua estratégia de IA cabe no seu negócio?',
  'why': 'Por que soluções de prateleira não funcionam aqui?',
  'profile': 'Quem desenha a estratégia da Dentro da Caixa?',
  'methodology': 'Como entramos na sua realidade?',
  'services': 'Qual formato de imersão você precisa?',
  'contact': 'Vamos desenhar o briefing juntos?'
};

const Concierge: React.FC<ConciergeProps> = ({ activeSection = 'hero' }) => {
  const [isOpen, setIsOpen] = useState(false);
  const [messages, setMessages] = useState<ChatMessage[]>([
    { role: 'model', text: 'Olá. Sou o Arquiteto da Dentro da Caixa. Vamos descobrir como a IA se encaixa na sua realidade?' }
  ]);
  const [inputValue, setInputValue] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [bubbleText, setBubbleText] = useState(SECTION_PROMPTS['hero']);
  const messagesEndRef = useRef<HTMLDivElement>(null);
  const hasOpenedRef = useRef(false);

  useEffect(() => {
    if (!isOpen && activeSection && SECTION_PROMPTS[activeSection]) {
      const timer = setTimeout(() => {
        setBubbleText(SECTION_PROMPTS[activeSection]);
      }, 500);
      return () => clearTimeout(timer);
    }
  }, [activeSection, isOpen]);

  useEffect(() => {
    if (isOpen && !hasOpenedRef.current) {
      startChat();
      hasOpenedRef.current = true;
    }
  }, [isOpen]);

  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages]);

  const handleSend = async () => {
    if (!inputValue.trim()) return;

    const userMsg: ChatMessage = { role: 'user', text: inputValue };
    setMessages(prev => [...prev, userMsg]);
    setInputValue('');
    setIsLoading(true);

    try {
      const responseText = await sendMessageToGemini(userMsg.text);
      setMessages(prev => [...prev, { role: 'model', text: responseText }]);
    } catch (error) {
      console.error(error);
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="fixed bottom-8 right-8 z-50 flex flex-col items-end">
      {/* Prompt Bubble - Only show when closed */}
      {!isOpen && (
        <div 
          onClick={() => setIsOpen(true)}
          key={bubbleText} // Forces animation restart on change
          className="mb-4 mr-2 bg-white/90 backdrop-blur text-box-charcoal px-4 py-3 rounded-2xl rounded-br-none shadow-lg border border-box-sand cursor-pointer hover:scale-105 transition-transform max-w-[250px] animate-fade-in-up"
        >
          <p className="text-sm font-medium font-serif">{bubbleText}</p>
        </div>
      )}

      {/* Toggle Button */}
      {!isOpen && (
        <button 
          onClick={() => setIsOpen(true)}
          className="bg-box-clay hover:bg-box-clayLight text-white p-4 rounded-full shadow-[0_4px_20px_rgba(154,91,74,0.4)] transition-all hover:rotate-90 duration-500 group"
        >
          <Box className="w-8 h-8 group-hover:scale-90 transition-transform" strokeWidth={1.5} />
        </button>
      )}

      {/* Chat Window */}
      {isOpen && (
        <div className="bg-white/95 backdrop-blur-xl border border-box-sand rounded-2xl shadow-2xl w-[90vw] md:w-[400px] max-h-[600px] flex flex-col overflow-hidden animate-fade-in-up origin-bottom-right">
          {/* Header */}
          <div className="bg-box-charcoal text-box-cream p-4 flex justify-between items-center">
            <div className="flex items-center gap-3">
              <div className="w-8 h-8 bg-box-clay rounded-lg flex items-center justify-center">
                <Box size={18} className="text-white" />
              </div>
              <div>
                <h3 className="font-serif font-bold">Concierge de Contexto</h3>
                <p className="text-xs text-white/60">Inteligência Artificial</p>
              </div>
            </div>
            <button onClick={() => setIsOpen(false)} className="text-white/60 hover:text-white transition-colors">
              <Minimize2 size={18} />
            </button>
          </div>

          {/* Messages */}
          <div className="flex-1 overflow-y-auto p-4 space-y-4 bg-box-cream/30">
            {messages.map((msg, i) => (
              <div key={i} className={`flex ${msg.role === 'user' ? 'justify-end' : 'justify-start'}`}>
                <div className={`max-w-[85%] p-3 rounded-2xl text-sm leading-relaxed ${
                  msg.role === 'user' 
                    ? 'bg-box-clay text-white rounded-tr-none' 
                    : 'bg-white border border-box-sand text-box-charcoal rounded-tl-none shadow-sm'
                }`}>
                  {msg.text}
                </div>
              </div>
            ))}
            {isLoading && (
              <div className="flex justify-start">
                <div className="bg-white border border-box-sand p-3 rounded-2xl rounded-tl-none shadow-sm">
                  <div className="flex gap-1">
                    <span className="w-2 h-2 bg-box-clay/40 rounded-full animate-bounce"></span>
                    <span className="w-2 h-2 bg-box-clay/40 rounded-full animate-bounce" style={{ animationDelay: '0.2s' }}></span>
                    <span className="w-2 h-2 bg-box-clay/40 rounded-full animate-bounce" style={{ animationDelay: '0.4s' }}></span>
                  </div>
                </div>
              </div>
            )}
            <div ref={messagesEndRef} />
          </div>

          {/* Input */}
          <div className="p-4 bg-white border-t border-box-sand">
            <div className="relative">
              <input 
                type="text" 
                value={inputValue}
                onChange={(e) => setInputValue(e.target.value)}
                onKeyDown={(e) => e.key === 'Enter' && handleSend()}
                placeholder="Pergunte sobre nossa metodologia..."
                className="w-full bg-box-cream/50 border border-box-sand rounded-full pl-4 pr-12 py-3 focus:ring-2 focus:ring-box-clay focus:border-transparent outline-none text-sm"
              />
              <button 
                onClick={handleSend}
                disabled={!inputValue.trim() || isLoading}
                className="absolute right-2 top-1/2 -translate-y-1/2 p-2 bg-box-charcoal text-white rounded-full disabled:opacity-50 hover:bg-box-clay transition-colors"
              >
                <Send size={14} />
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default Concierge;