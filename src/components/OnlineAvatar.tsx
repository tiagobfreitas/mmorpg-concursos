import { motion } from 'motion/react';
import { useState } from 'react';

interface OnlineAvatarProps {
  name: string;
  gender: 'male' | 'female';
  position: { x: number; y: number };
  level: number;
  onClick?: () => void;
}

export default function OnlineAvatar({ name, gender, position, level, onClick }: OnlineAvatarProps) {
  const [isHovered, setIsHovered] = useState(false);

  return (
    <motion.div
      className="absolute cursor-pointer z-10"
      style={{
        left: `${position.x}%`,
        top: `${position.y}%`,
      }}
      initial={{ scale: 0, opacity: 0 }}
      animate={{ 
        scale: 1, 
        opacity: 1,
        y: [0, -5, 0],
      }}
      transition={{
        scale: { duration: 0.3 },
        y: { duration: 2, repeat: Infinity, ease: "easeInOut" }
      }}
      whileHover={{ scale: 1.1 }}
      onClick={onClick}
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
    >
      {/* Avatar mini */}
      <div className="relative">
        <svg width="40" height="60" viewBox="0 0 40 60" className="drop-shadow-lg">
          {/* Sombra */}
          <ellipse cx="20" cy="57" rx="12" ry="3" fill="rgba(0,0,0,0.2)" />
          
          {/* Corpo */}
          <rect x="15" y="30" width="10" height="20" rx="2" fill={gender === 'male' ? '#3B82F6' : '#A78BFA'} />
          
          {/* Cabeça */}
          <circle cx="20" cy="20" r="8" fill="#FCD34D" />
          
          {/* Cabelo */}
          {gender === 'male' ? (
            <path d="M 12 20 Q 12 12 20 10 Q 28 12 28 20" fill="#1F2937" />
          ) : (
            <>
              <ellipse cx="20" cy="18" rx="9" ry="8" fill="#1F2937" />
              <ellipse cx="20" cy="28" rx="3" ry="6" fill="#1F2937" />
            </>
          )}
          
          {/* Olhos */}
          <circle cx="17" cy="20" r="1.5" fill="#1F2937" />
          <circle cx="23" cy="20" r="1.5" fill="#1F2937" />
          
          {/* Headband ninja */}
          <rect x="13" y="16" width="14" height="3" rx="1.5" fill="#E63946" />
          <circle cx="20" cy="17.5" r="2" fill="#FFD700" />
        </svg>

        {/* Level badge */}
        <div className="absolute -top-2 -right-2 bg-gradient-to-br from-yellow-400 to-orange-500 text-white text-xs font-bold rounded-full w-5 h-5 flex items-center justify-center border-2 border-white">
          {level}
        </div>

        {/* Nome no hover */}
        {isHovered && (
          <motion.div
            initial={{ opacity: 0, y: 5 }}
            animate={{ opacity: 1, y: 0 }}
            className="absolute -top-12 left-1/2 -translate-x-1/2 bg-gray-900 text-white text-xs px-3 py-1.5 rounded-lg whitespace-nowrap shadow-xl"
          >
            <div className="font-semibold">{name}</div>
            <div className="text-gray-400 text-[10px]">Nível {level}</div>
            {/* Seta */}
            <div className="absolute -bottom-1 left-1/2 -translate-x-1/2 w-2 h-2 bg-gray-900 rotate-45" />
          </motion.div>
        )}
      </div>
    </motion.div>
  );
}
