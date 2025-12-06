import React from 'react';
import { SectionTitle } from './SectionTitle';
import { Check, Shield, Zap, Clock } from 'lucide-react';

export const Benefits: React.FC = () => {
  const benefitsList = [
    {
      title: "Carregamento Rápido",
      desc: "Até 8x mais rápido que tomadas comuns, otimizando seu tempo.",
      icon: Zap
    },
    {
      title: "Segurança Total",
      desc: "Proteção contra sobrecarga e curto-circuito para seu veículo e imóvel.",
      icon: Shield
    },
    {
      title: "Valorização",
      desc: "Imóveis com infraestrutura de recarga são mais valorizados no mercado.",
      icon: Check
    },
    {
      title: "Comodidade",
      desc: "A conveniência de ter seu posto de abastecimento em casa ou no trabalho.",
      icon: Clock
    }
  ];

  return (
    <section id="benefits" className="py-24 bg-slate-50 border-t border-slate-100">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <SectionTitle 
          title="Por que escolher a 2R?" 
          subtitle="Garantimos a melhor experiência em instalação e manutenção."
        />
        
        <div className="mt-12 grid md:grid-cols-2 gap-6 lg:gap-8 max-w-5xl mx-auto">
           {benefitsList.map((item, idx) => (
             <div key={idx} className="flex items-start p-6 rounded-2xl bg-white shadow-sm border border-slate-100 hover:shadow-md transition-shadow duration-300">
                <div className="flex-shrink-0 mr-5">
                  <div className="w-12 h-12 rounded-xl bg-emerald-50 flex items-center justify-center text-emerald-600">
                    <item.icon size={24} strokeWidth={2} />
                  </div>
                </div>
                <div>
                  <h3 className="text-lg font-bold text-slate-900 mb-2">{item.title}</h3>
                  <p className="text-slate-600 leading-relaxed text-sm lg:text-base">{item.desc}</p>
                </div>
             </div>
           ))}
        </div>
      </div>
    </section>
  );
};