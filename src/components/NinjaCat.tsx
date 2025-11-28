import { motion } from 'motion/react';

interface NinjaCatProps {
  size?: 'sm' | 'md' | 'lg' | 'xl';
  animate?: boolean;
  expression?: 'happy' | 'thinking' | 'excited' | 'cool';
}

export default function NinjaCat({ size = 'md', animate = true, expression = 'cool' }: NinjaCatProps) {
  const sizes = {
    sm: 'w-12 h-12',
    md: 'w-20 h-20',
    lg: 'w-32 h-32',
    xl: 'w-48 h-48'
  };

  // Simplificado - sem motion para debug
  return (
    <div className={`${sizes[size]} relative flex items-center justify-center`}>
      {/* NinjaCat - Gato minimalista com faixa ninja */}
      <svg viewBox="0 0 100 100" className="w-full h-full">
        {/* Corpo do gato */}
        <ellipse cx="50" cy="60" rx="30" ry="35" fill="#0D1B2A" />
        
        {/* Cabeça */}
        <circle cx="50" cy="35" r="28" fill="#0D1B2A" />
        
        {/* Orelhas */}
        <path d="M 30 20 L 20 5 L 35 18 Z" fill="#0D1B2A" />
        <path d="M 70 20 L 80 5 L 65 18 Z" fill="#0D1B2A" />
        
        {/* Faixa ninja vermelha */}
        <rect x="20" y="30" width="60" height="10" fill="#E63946" rx="2" />
        
        {/* Olhos através da faixa */}
        <ellipse cx="38" cy="35" rx="4" ry="6" fill="#3A86FF" opacity="0.8" />
        <ellipse cx="62" cy="35" rx="4" ry="6" fill="#3A86FF" opacity="0.8" />
        
        {/* Focinho */}
        <circle cx="50" cy="48" r="3" fill="#E63946" />
        
        {/* Bigodes */}
        <line x1="30" y1="48" x2="15" y2="46" stroke="#ffffff" strokeWidth="1.5" />
        <line x1="30" y1="50" x2="15" y2="52" stroke="#ffffff" strokeWidth="1.5" />
        <line x1="70" y1="48" x2="85" y2="46" stroke="#ffffff" strokeWidth="1.5" />
        <line x1="70" y1="50" x2="85" y2="52" stroke="#ffffff" strokeWidth="1.5" />
        
        {/* Cauda */}
        <path d="M 75 65 Q 90 60 95 50" stroke="#0D1B2A" strokeWidth="6" fill="none" strokeLinecap="round" />
      </svg>
      
      {/* Emoji de expressão */}
      {expression === 'happy' && (
        <div className="absolute bottom-0 right-0 text-2xl">😊</div>
      )}
      {expression === 'excited' && (
        <div className="absolute bottom-0 right-0 text-2xl">🎉</div>
      )}
      {expression === 'thinking' && (
        <div className="absolute bottom-0 right-0 text-2xl">🤔</div>
      )}
    </div>
  );
}