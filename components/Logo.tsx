import React from 'react';

interface LogoProps {
  className?: string;
  variant?: 'default' | 'light';
}

export const Logo: React.FC<LogoProps> = ({ className = "", variant = 'default' }) => {
  // Cores extraídas/aproximadas da marca
  const primaryColor = "#cba135"; // Dourado/Amarelo queimado
  const secondaryColor = variant === 'light' ? "#ffffff" : "#1e1b4b"; // Azul muito escuro ou Branco (para fundo escuro)
  const textColorTop = variant === 'light' ? "#e2e8f0" : "#4b5563"; // Cinza claro ou escuro para "EFICIÊNCIA"

  return (
    <svg 
      xmlns="http://www.w3.org/2000/svg" 
      viewBox="0 0 360 90" 
      className={className}
      aria-label="Logo 2R Eficiência Energética"
      fill="none"
    >
      <defs>
        <linearGradient id="goldGradient" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" style={{stopColor: '#eab308', stopOpacity: 1}} />
          <stop offset="100%" style={{stopColor: '#a16207', stopOpacity: 1}} />
        </linearGradient>
      </defs>

      {/* Símbolo 2R */}
      <g style={{ fontFamily: 'Arial, Helvetica, sans-serif', fontWeight: '900' }}>
        {/* R - Camada de trás */}
        <text x="50" y="75" fontSize="90" fill={secondaryColor} style={{ letterSpacing: '-2px' }}>R</text>
        
        {/* 2 - Camada da frente */}
        <text x="0" y="75" fontSize="90" fill="url(#goldGradient)" style={{ letterSpacing: '-2px' }}>2</text>
        
        {/* Elementos decorativos (barras inferiores) */}
        <rect x="5" y="80" width="45" height="5" rx="2" fill="url(#goldGradient)" />
        <rect x="58" y="80" width="30" height="5" rx="2" fill={secondaryColor} />
      </g>

      {/* Texto Lateral */}
      <g style={{ fontFamily: 'Inter, sans-serif', fontWeight: '700', textTransform: 'uppercase' }}>
        <text x="135" y="42" fontSize="28" fill={textColorTop} letterSpacing="0.5">Eficiência</text>
        <text x="135" y="75" fontSize="28" fill={primaryColor} letterSpacing="0.5">Energética</text>
      </g>
    </svg>
  );
};
