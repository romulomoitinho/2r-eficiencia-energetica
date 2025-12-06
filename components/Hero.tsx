import React from 'react';
import { ArrowRight, CheckCircle } from 'lucide-react';
import { Button } from './Button';
import { WHATSAPP_LINK } from '../constants';

export const Hero: React.FC = () => {
  return (
    <section className="relative pt-32 pb-20 lg:pt-48 lg:pb-32 overflow-hidden bg-slate-50">
      {/* Elementos decorativos sutis de fundo */}
      <div className="absolute top-0 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] bg-emerald-100/40 rounded-full blur-3xl pointer-events-none" />

      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 text-center">
        
        <h1 className="text-5xl sm:text-6xl lg:text-7xl font-bold tracking-tight text-slate-900 mb-8 leading-tight">
          Especialistas em <br />
          <span className="text-emerald-600">
            Carregadores para Carros Elétricos.
          </span>
        </h1>
        
        <p className="text-xl text-slate-600 mb-10 max-w-2xl mx-auto leading-relaxed">
          Instalação profissional de carregadores para veículos elétricos com segurança, eficiência e garantia.
        </p>

        <div className="flex flex-col sm:flex-row gap-4 justify-center mb-12">
          <Button href={WHATSAPP_LINK} target="_blank" className="flex items-center gap-2 px-8 shadow-emerald-200 shadow-lg hover:shadow-xl transform hover:-translate-y-0.5 transition-all">
            Solicitar Orçamento
            <ArrowRight size={20} />
          </Button>
        </div>

        <div className="flex flex-wrap gap-x-8 gap-y-4 justify-center text-sm font-medium text-slate-500">
          {['Instalação Certificada', 'Atendimento Rápido', 'Suporte Técnico'].map((item) => (
            <div key={item} className="flex items-center gap-2">
              <CheckCircle size={18} className="text-emerald-500" />
              {item}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};