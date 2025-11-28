import { motion } from 'motion/react';
import { useState } from 'react';
import { MessageCircle } from 'lucide-react';

interface NPCCharacterProps {
  name: string;
  type: 'sensei' | 'ninjacat';
  position: { x: number; y: number };
  message?: string;
  onClick?: () => void;
}

export default function NPCCharacter({ name, type, position, message, onClick }: NPCCharacterProps) {
  const [isHovered, setIsHovered] = useState(false);

  return (
    <motion.div
      className="absolute cursor-pointer z-20"
      style={{
        left: `${position.x}%`,
        top: `${position.y}%`,
      }}
      initial={{ scale: 0, opacity: 0 }}
      animate={{ 
        scale: 1, 
        opacity: 1,
        y: [0, -8, 0],
      }}
      transition={{
        scale: { duration: 0.5, delay: 0.3 },
        y: { duration: 2.5, repeat: Infinity, ease: "easeInOut" }
      }}
      whileHover={{ scale: 1.15 }}
      onClick={onClick}
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
    >
      <div className="relative">
        {type === 'sensei' ? (
          // Sensei Ninja
          <svg width="60" height="90" viewBox="0 0 60 90" className="drop-shadow-2xl">
            {/* Sombra */}
            <ellipse cx="30" cy="85" rx="20" ry="4" fill="rgba(0,0,0,0.3)" />
            
            {/* Kimono */}
            <path d="M 20 45 L 15 80 L 45 80 L 40 45 Z" fill="#8B0000" />
            <path d="M 22 47 L 17 80 L 43 80 L 38 47 Z" fill="#DC143C" />
            
            {/* Cinto */}
            <rect x="18" y="50" width="24" height="4" fill="#1F2937" />
            
            {/* Braços */}
            <rect x="10" y="48" width="8" height="25" rx="4" fill="#FCD34D" />
            <rect x="42" y="48" width="8" height="25" rx="4" fill="#FCD34D" />
            
            {/* Mãos */}
            <circle cx="14" cy="75" r="5" fill="#FDE68A" />
            <circle cx="46" cy="75" r="5" fill="#FDE68A" />
            
            {/* Pescoço */}
            <rect x="25" y="35" width="10" height="10" rx="2" fill="#FCD34D" />
            
            {/* Cabeça */}
            <circle cx="30" cy="27" r="13" fill="#FCD34D" />
            
            {/* Barba branca */}
            <path d="M 20 30 Q 30 35 40 30 Q 35 38 30 38 Q 25 38 20 30" fill="white" />
            
            {/* Bigode */}
            <path d="M 22 28 L 15 27 M 38 28 L 45 27" stroke="white" strokeWidth="2" strokeLinecap="round" />
            
            {/* Olhos (fechados, sábio) */}
            <path d="M 23 25 Q 25 27 27 25" stroke="#1F2937" strokeWidth="2" fill="none" strokeLinecap="round" />
            <path d="M 33 25 Q 35 27 37 25" stroke="#1F2937" strokeWidth="2" fill="none" strokeLinecap="round" />
            
            {/* Chapéu cônico (kasa) */}
            <path d="M 10 20 L 30 5 L 50 20 L 45 22 L 30 10 L 15 22 Z" fill="#8B4513" />
            <ellipse cx="30" cy="20" rx="20" ry="4" fill="#654321" />
            
            {/* Bastão */}
            <rect x="48" y="55" width="3" height="30" rx="1.5" fill="#8B4513" />
            <circle cx="49.5" cy="55" r="4" fill="#FFD700" />
          </svg>
        ) : (
          // NinjaCat
          <svg width="50" height="50" viewBox="0 0 50 50" className="drop-shadow-2xl">
            {/* Sombra */}
            <ellipse cx="25" cy="47" rx="15" ry="3" fill="rgba(0,0,0,0.2)" />
            
            {/* Corpo */}
            <ellipse cx="25" cy="32" rx="12" ry="10" fill="#1F2937" />
            
            {/* Cabeça */}
            <circle cx="25" cy="20" r="12" fill="#1F2937" />
            
            {/* Orelhas */}
            <path d="M 16 15 L 18 5 L 22 13 Z" fill="#1F2937" />
            <path d="M 34 15 L 32 5 L 28 13 Z" fill="#1F2937" />
            <path d="M 18 10 L 19 7 L 21 12 Z" fill="#EC4899" />
            <path d="M 32 10 L 31 7 L 29 12 Z" fill="#EC4899" />
            
            {/* Rosto branco */}
            <ellipse cx="25" cy="22" rx="8" ry="7" fill="white" />
            
            {/* Olhos */}
            <ellipse cx="21" cy="21" rx="2.5" ry="3.5" fill="#22C55E" />
            <ellipse cx="29" cy="21" rx="2.5" ry="3.5" fill="#22C55E" />
            <circle cx="21.5" cy="20.5" r="1.5" fill="#1F2937" />
            <circle cx="29.5" cy="20.5" r="1.5" fill="#1F2937" />
            <circle cx="22" cy="20" r="0.8" fill="white" />
            <circle cx="30" cy="20" r="0.8" fill="white" />
            
            {/* Nariz */}
            <path d="M 25 23 L 23 25 L 25 26 L 27 25 Z" fill="#EC4899" />
            
            {/* Boca */}
            <path d="M 25 26 L 25 27 M 25 27 Q 22 28 20 27 M 25 27 Q 28 28 30 27" stroke="#1F2937" strokeWidth="1" fill="none" />
            
            {/* Bigodes */}
            <path d="M 17 22 L 10 21 M 17 24 L 10 25" stroke="#1F2937" strokeWidth="1.5" strokeLinecap="round" />
            <path d="M 33 22 L 40 21 M 33 24 L 40 25" stroke="#1F2937" strokeWidth="1.5" strokeLinecap="round" />
            
            {/* Patas */}
            <ellipse cx="20" cy="42" rx="4" ry="5" fill="#1F2937" />
            <ellipse cx="30" cy="42" rx="4" ry="5" fill="#1F2937" />
            
            {/* Headband ninja */}
            <rect x="16" y="17" width="18" height="3" rx="1.5" fill="#E63946" />
            <circle cx="25" cy="18.5" r="2" fill="#FFD700" />
            
            {/* Cauda */}
            <path d="M 35 30 Q 45 28 42 20" stroke="#1F2937" strokeWidth="4" fill="none" strokeLinecap="round" />
          </svg>
        )}

        {/* Indicador de conversa */}
        {message && (
          <motion.div
            animate={{
              y: [-2, 2, -2],
            }}
            transition={{
              duration: 1.5,
              repeat: Infinity,
            }}
            className="absolute -top-8 -right-2 bg-white rounded-full p-1.5 shadow-lg"
          >
            <MessageCircle className="w-4 h-4 text-[#E63946]" />
          </motion.div>
        )}

        {/* Nome e mensagem no hover */}
        {isHovered && (
          <motion.div
            initial={{ opacity: 0, y: 5 }}
            animate={{ opacity: 1, y: 0 }}
            className="absolute -top-16 left-1/2 -translate-x-1/2 bg-gradient-to-br from-[#E63946] to-[#DC143C] text-white text-xs px-4 py-2 rounded-xl whitespace-nowrap shadow-2xl border-2 border-yellow-400 min-w-[150px]"
          >
            <div className="font-bold text-center">{name}</div>
            {message && <div className="text-[10px] text-yellow-200 mt-1 text-center">{message}</div>}
            {/* Seta */}
            <div className="absolute -bottom-1.5 left-1/2 -translate-x-1/2 w-3 h-3 bg-[#E63946] rotate-45 border-r-2 border-b-2 border-yellow-400" />
          </motion.div>
        )}

        {/* Nome sempre visível */}
        <div className="absolute -bottom-6 left-1/2 -translate-x-1/2 bg-gray-900 text-white text-[10px] px-2 py-0.5 rounded-full whitespace-nowrap font-bold">
          {name}
        </div>
      </div>
    </motion.div>
  );
}
