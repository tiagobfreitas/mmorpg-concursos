import { motion } from 'motion/react';

interface SenseiNinjaProps {
  message?: string;
  size?: 'sm' | 'md' | 'lg';
  show?: boolean;
}

export default function SenseiNinja({ message, size = 'md', show = true }: SenseiNinjaProps) {
  if (!show) return null;

  const sizes = {
    sm: 'w-16 h-16',
    md: 'w-24 h-24',
    lg: 'w-32 h-32'
  };

  return (
    <motion.div
      initial={{ scale: 0, y: 50 }}
      animate={{ scale: 1, y: 0 }}
      exit={{ scale: 0, y: 50 }}
      className="fixed bottom-20 right-6 z-50"
    >
      {message && (
        <motion.div
          initial={{ opacity: 0, x: 20 }}
          animate={{ opacity: 1, x: 0 }}
          className="bg-navy text-white p-4 rounded-2xl shadow-lg mb-4 max-w-xs relative"
        >
          <p className="text-sm">{message}</p>
          <div className="absolute bottom-0 right-4 w-0 h-0 border-l-8 border-l-transparent border-r-8 border-r-transparent border-t-8 border-t-navy translate-y-full"></div>
        </motion.div>
      )}
      
      <div className={`${sizes[size]} rounded-full bg-gradient-to-br from-navy to-gray-ninja shadow-2xl flex items-center justify-center border-4 border-ninja-red`}>
        <svg viewBox="0 0 100 100" className="w-full h-full p-2">
          {/* Sensei - Figura humana minimalista */}
          <circle cx="50" cy="30" r="18" fill="#ffffff" />
          
          {/* Faixa preta de sensei */}
          <rect x="30" y="25" width="40" height="8" fill="#000000" rx="2" />
          
          {/* Olhos sábios */}
          <circle cx="43" cy="30" r="2" fill="#0D1B2A" />
          <circle cx="57" cy="30" r="2" fill="#0D1B2A" />
          
          {/* Corpo (kimono) */}
          <path d="M 35 45 L 35 75 L 45 80 L 50 75 L 55 80 L 65 75 L 65 45 Z" fill="#ffffff" />
          
          {/* Faixa do kimono (vermelho ninja) */}
          <rect x="35" y="55" width="30" height="6" fill="#E63946" />
          
          {/* Barba de mestre */}
          <path d="M 40 38 Q 50 42 60 38" stroke="#ffffff" strokeWidth="3" fill="none" strokeLinecap="round" />
        </svg>
      </div>
    </motion.div>
  );
}
