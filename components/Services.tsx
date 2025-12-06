import React from 'react';
import { Home, Building2, Wrench, Briefcase } from 'lucide-react';
import { SectionTitle } from './SectionTitle';
import { ServiceItem } from '../types';

const services: ServiceItem[] = [
  {
    title: "Residencial",
    description: "Soluções completas para sua residência",
    icon: Home
  },
  {
    title: "Empresarial",
    description: "Infraestrutura para empresas e estacionamentos",
    icon: Briefcase
  },
  {
    title: "Condominial",
    description: "Soluções para condomínios e edifícios",
    icon: Building2
  },
  {
    title: "Manutenção",
    description: "Suporte técnico e manutenção preventiva",
    icon: Wrench
  }
];

export const Services: React.FC = () => {
  return (
    <section id="services" className="py-24 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <SectionTitle 
          title="Nossos Serviços" 
          subtitle="Atendemos todas as demandas de recarga elétrica com excelência."
        />

        <div className="grid md:grid-cols-2 gap-6 lg:gap-8 max-w-5xl mx-auto mt-12">
          {services.map((service, index) => (
            <div 
              key={index} 
              className="group p-8 rounded-2xl bg-white border border-slate-100 hover:border-emerald-200 hover:shadow-lg transition-all duration-300 flex flex-col items-center text-center"
            >
              <div className="w-16 h-16 bg-slate-50 rounded-full flex items-center justify-center mb-6 text-emerald-600 group-hover:bg-emerald-600 group-hover:text-white transition-colors duration-300">
                <service.icon size={32} strokeWidth={1.5} />
              </div>
              <h3 className="text-xl font-bold text-slate-900 mb-3">
                {service.title}
              </h3>
              <p className="text-slate-600 leading-relaxed font-light">
                {service.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};