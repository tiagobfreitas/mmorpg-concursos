import { motion } from 'motion/react';

interface AvatarWithBackpackProps {
  gender: 'male' | 'female';
  size?: number;
  animate?: boolean;
}

export default function AvatarWithBackpack({ gender, size = 120, animate = false }: AvatarWithBackpackProps) {
  const isMale = gender === 'male';
  
  return (
    <motion.div
      className="relative"
      style={{ width: size, height: size * 1.5 }}
      animate={animate ? {
        y: [0, -5, 0],
      } : {}}
      transition={{
        duration: 0.8,
        repeat: Infinity,
        ease: "easeInOut"
      }}
    >
      <svg
        width={size}
        height={size * 1.5}
        viewBox="0 0 120 180"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
      >
        {/* Sombra */}
        <ellipse cx="60" cy="170" rx="30" ry="8" fill="rgba(0,0,0,0.2)" />
        
        {/* Mochila */}
        <motion.g
          animate={animate ? {
            rotate: [-2, 2, -2],
          } : {}}
          transition={{
            duration: 0.6,
            repeat: Infinity,
            ease: "easeInOut"
          }}
          style={{ transformOrigin: '65px 85px' }}
        >
          <rect x="50" y="75" width="30" height="35" rx="4" fill="#E63946" />
          <rect x="52" y="77" width="26" height="31" rx="3" fill="#C1121F" />
          <circle cx="58" cy="90" r="3" fill="#FFD700" />
          <circle cx="72" cy="90" r="3" fill="#FFD700" />
          {/* Alças */}
          <path d="M 54 75 Q 50 65 54 55" stroke="#8B4513" strokeWidth="3" fill="none" />
          <path d="M 76 75 Q 80 65 76 55" stroke="#8B4513" strokeWidth="3" fill="none" />
        </motion.g>

        {/* Corpo */}
        <g>
          {/* Pernas */}
          <rect x="48" y="110" width="10" height="35" rx="5" fill={isMale ? "#1E40AF" : "#8B5CF6"} />
          <rect x="62" y="110" width="10" height="35" rx="5" fill={isMale ? "#1E40AF" : "#8B5CF6"} />
          
          {/* Sapatos */}
          <ellipse cx="53" cy="148" rx="8" ry="5" fill="#1F2937" />
          <ellipse cx="67" cy="148" rx="8" ry="5" fill="#1F2937" />
          
          {/* Torso */}
          <rect x="42" y="70" width="36" height="45" rx="6" fill={isMale ? "#3B82F6" : "#A78BFA"} />
          
          {/* Gola */}
          <rect x="42" y="70" width="36" height="8" rx="3" fill={isMale ? "#1E40AF" : "#7C3AED"} />
          
          {/* Braços */}
          <rect x="30" y="75" width="10" height="30" rx="5" fill="#FCD34D" />
          <rect x="80" y="75" width="10" height="30" rx="5" fill="#FCD34D" />
          
          {/* Mãos */}
          <circle cx="35" cy="107" r="6" fill="#FDE68A" />
          <circle cx="85" cy="107" r="6" fill="#FDE68A" />
          
          {/* Pescoço */}
          <rect x="52" y="60" width="16" height="12" rx="3" fill="#FCD34D" />
          
          {/* Cabeça */}
          <circle cx="60" cy="45" r="20" fill="#FCD34D" />
          
          {/* Cabelo */}
          {isMale ? (
            <>
              {/* Cabelo masculino (espetado) */}
              <path d="M 40 45 Q 40 25 60 20 Q 80 25 80 45" fill="#1F2937" />
              <path d="M 45 30 L 48 20 L 51 30" fill="#1F2937" />
              <path d="M 55 28 L 58 18 L 61 28" fill="#1F2937" />
              <path d="M 65 30 L 68 20 L 71 30" fill="#1F2937" />
            </>
          ) : (
            <>
              {/* Cabelo feminino (longo com rabo de cavalo) */}
              <ellipse cx="60" cy="40" rx="22" ry="20" fill="#1F2937" />
              <ellipse cx="60" cy="65" rx="8" ry="15" fill="#1F2937" />
              {/* Laço */}
              <circle cx="60" cy="30" r="4" fill="#EC4899" />
            </>
          )}
          
          {/* Rosto */}
          {/* Olhos */}
          <circle cx="52" cy="45" r="3" fill="#1F2937" />
          <circle cx="68" cy="45" r="3" fill="#1F2937" />
          <circle cx="53" cy="44" r="1.5" fill="white" />
          <circle cx="69" cy="44" r="1.5" fill="white" />
          
          {/* Sorriso */}
          <path d="M 50 52 Q 60 58 70 52" stroke="#1F2937" strokeWidth="2" fill="none" strokeLinecap="round" />
          
          {/* Bochecha rosada */}
          <circle cx="48" cy="50" r="4" fill="#FCA5A5" opacity="0.5" />
          <circle cx="72" cy="50" r="4" fill="#FCA5A5" opacity="0.5" />
        </g>

        {/* Faixa Ninja (headband) */}
        <rect x="42" y="38" width="36" height="6" rx="3" fill="#E63946" />
        <circle cx="60" cy="41" r="4" fill="#FFD700" />
        
        {/* Símbolo ninja no headband */}
        <text x="60" y="43" fontSize="6" fill="#E63946" textAnchor="middle" fontWeight="bold">忍</text>
      </svg>
    </motion.div>
  );
}
