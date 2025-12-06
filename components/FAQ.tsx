import React, { useState } from 'react';
import { ChevronDown, ChevronUp } from 'lucide-react';
import { SectionTitle } from './SectionTitle';

interface FAQItem {
  question: string;
  answer: string;
}

const faqs: FAQItem[] = [
  {
    question: "Quanto custa para instalar um carregador?",
    answer: "O custo varia dependendo da distância do quadro de energia, do tipo de carregador e das adequações necessárias. Entre em contato pelo WhatsApp para uma avaliação personalizada."
  },
  {
    question: "Posso instalar um carregador em apartamento?",
    answer: "Sim! Existem normas específicas para condomínios. Nós realizamos todo o projeto técnico e ajudamos com a documentação necessária para aprovação junto ao síndico."
  },
  {
    question: "Quanto tempo demora a instalação?",
    answer: "Uma instalação residencial padrão geralmente é concluída em um único dia, após a aprovação do orçamento e projeto."
  },
  {
    question: "Vocês atendem quais regiões?",
    answer: "Atendemos principalmente a região metropolitana de Belém e região. Entre em contato para verificar a disponibilidade para sua localidade específica."
  }
];

export const FAQ: React.FC = () => {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  return (
    <section id="faq" className="py-20 bg-white">
      <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
        <SectionTitle title="Dúvidas Frequentes" subtitle="Perguntas comuns sobre carregadores de veículos elétricos." />
        
        <div className="space-y-4 mt-8">
          {faqs.map((faq, index) => (
            <div key={index} className="border border-slate-200 rounded-lg overflow-hidden">
              <button
                className="w-full px-6 py-4 text-left flex justify-between items-center bg-white hover:bg-slate-50 transition-colors"
                onClick={() => setOpenIndex(openIndex === index ? null : index)}
              >
                <span className="font-semibold text-slate-900">{faq.question}</span>
                {openIndex === index ? (
                  <ChevronUp className="text-emerald-500" />
                ) : (
                  <ChevronDown className="text-slate-400" />
                )}
              </button>
              
              <div 
                className={`px-6 bg-slate-50 text-slate-600 transition-all duration-300 ease-in-out overflow-hidden ${
                  openIndex === index ? 'max-h-48 py-4 opacity-100' : 'max-h-0 py-0 opacity-0'
                }`}
              >
                {faq.answer}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};