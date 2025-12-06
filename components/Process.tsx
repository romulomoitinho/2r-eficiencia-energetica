import React from 'react';
import { ClipboardCheck, Settings, ThumbsUp } from 'lucide-react';
import { SectionTitle } from './SectionTitle';

export const Process: React.FC = () => {
  const steps = [
    {
      number: "01",
      title: "Avaliação Técnica",
      description: "Analisamos a infraestrutura elétrica do local para determinar a melhor solução de instalação.",
      icon: ClipboardCheck
    },
    {
      number: "02",
      title: "Instalação Profissional",
      description: "Nossa equipe certificada realiza a instalação seguindo rigorosamente as normas de segurança.",
      icon: Settings
    },
    {
      number: "03",
      title: "Entrega e Testes",
      description: "Realizamos todos os testes de funcionamento e treinamos você para utilizar seu carregador.",
      icon: ThumbsUp
    }
  ];

  return (
    <section id="process" className="py-20 bg-slate-900 text-white overflow-hidden relative">
      <div className="absolute top-0 left-0 w-full h-full overflow-hidden opacity-10 pointer-events-none">
         <div className="absolute w-[800px] h-[800px] bg-emerald-500 rounded-full blur-[120px] -top-1/2 -left-1/4"></div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="text-center mb-16">
          <h2 className="text-3xl font-bold tracking-tight sm:text-4xl">Como trabalhamos</h2>
          <div className="mt-4 h-1 w-20 bg-emerald-500 rounded-full mx-auto"></div>
        </div>

        <div className="grid md:grid-cols-3 gap-12 relative">
          {/* Connector Line (Desktop) */}
          <div className="hidden md:block absolute top-12 left-[16%] right-[16%] h-0.5 bg-slate-700/50 z-0"></div>

          {steps.map((step, index) => (
            <div key={index} className="relative z-10 flex flex-col items-center text-center">
              <div className="w-24 h-24 bg-slate-800 rounded-full border-4 border-slate-900 shadow-xl flex items-center justify-center mb-6 relative group hover:border-emerald-500 transition-colors duration-300">
                <step.icon size={32} className="text-emerald-400" />
                <div className="absolute -top-2 -right-2 w-8 h-8 bg-emerald-600 rounded-full flex items-center justify-center text-sm font-bold shadow-lg">
                  {step.number}
                </div>
              </div>
              <h3 className="text-xl font-bold mb-3">{step.title}</h3>
              <p className="text-slate-400 max-w-xs">{step.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};