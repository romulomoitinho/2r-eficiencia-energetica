import React from 'react';
import { Instagram, Phone } from 'lucide-react';
import { COMPANY_NAME, WHATSAPP_LINK } from '../constants';
import { Logo } from './Logo';

export const Footer: React.FC = () => {
  return (
    <footer className="bg-slate-900 text-slate-300 py-12 border-t border-slate-800">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid md:grid-cols-3 gap-8 mb-8">
          
          {/* Brand */}
          <div className="col-span-1">
            <div className="mb-6">
              <Logo className="h-12 w-auto" variant="light" />
            </div>
            <p className="text-sm text-slate-400 mb-6 max-w-xs">
              Especialistas em infraestrutura de recarga para veículos elétricos. Tecnologia e sustentabilidade para o seu dia a dia.
            </p>
          </div>

          {/* Contact */}
          <div className="col-span-1">
            <h3 className="text-white font-semibold mb-4">Contato</h3>
            <ul className="space-y-3">
              <li>
                <a href={WHATSAPP_LINK} target="_blank" rel="noopener noreferrer" className="flex items-center hover:text-emerald-400 transition-colors">
                  <Phone size={18} className="mr-2" />
                  (91) 98137-9498
                </a>
              </li>
            </ul>
          </div>

          {/* Social / Links */}
          <div className="col-span-1">
            <h3 className="text-white font-semibold mb-4">Redes Sociais</h3>
            <div className="flex space-x-4">
              <a href="https://www.instagram.com/2r_eficiencia_energetica/" target="_blank" rel="noopener noreferrer" className="w-10 h-10 rounded-full bg-slate-800 flex items-center justify-center hover:bg-emerald-600 hover:text-white transition-all">
                <Instagram size={20} />
              </a>
            </div>
          </div>
        </div>

        <div className="border-t border-slate-800 pt-8 flex flex-col md:flex-row justify-between items-center text-sm text-slate-500">
          <p>&copy; {new Date().getFullYear()} {COMPANY_NAME}. Todos os direitos reservados.</p>
          <p className="mt-2 md:mt-0">Desenvolvido com tecnologia de ponta.</p>
        </div>
      </div>
    </footer>
  );
};
