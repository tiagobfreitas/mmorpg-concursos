import { motion } from 'motion/react';
import { useState } from 'react';
import { ChevronRight, Lock } from 'lucide-react';

interface DoorPortalProps {
  title: string;
  icon: string;
  description: string;
  position: { x: number; y: number };
  onClick: () => void;
  locked?: boolean;
  badge?: string;
}

export default function DoorPortal({ title, icon, description, position, onClick, locked = false, badge }: DoorPortalProps) {
  const [isHovered, setIsHovered] = useState(false);

  return (
    <motion.div
      className="absolute cursor-pointer"
      style={{
        left: `${position.x}%`,
        top: `${position.y}%`,
      }}
      initial={{ scale: 0, opacity: 0 }}
      animate={{ scale: 1, opacity: 1 }}
      transition={{ duration: 0.5, delay: position.x / 100 }}
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
      whileHover={{ scale: 1.05 }}
      whileTap={{ scale: 0.95 }}
      onClick={locked ? undefined : onClick}
    >
      <div className={`relative w-32 md:w-40 ${locked ? 'opacity-60' : ''}`}>
        {/* Porta */}
        <motion.div
          className={`bg-gradient-to-br ${
            locked 
              ? 'from-gray-600 to-gray-800' 
              : 'from-[#5D4E37] to-[#3E2F23]'
          } rounded-t-3xl p-4 md:p-6 shadow-2xl border-4 ${
            locked ? 'border-gray-500' : 'border-yellow-600'
          } relative overflow-hidden`}
          animate={!locked && isHovered ? {
            boxShadow: [
              '0 20px 40px rgba(255, 215, 0, 0.3)',
              '0 20px 60px rgba(255, 215, 0, 0.6)',
              '0 20px 40px rgba(255, 215, 0, 0.3)',
            ],
          } : {}}
          transition={{ duration: 1.5, repeat: Infinity }}
        >
          {/* Brilho mágico */}
          {!locked && isHovered && (
            <motion.div
              className="absolute inset-0 bg-gradient-to-t from-transparent via-yellow-400/20 to-transparent"
              animate={{
                y: ['-100%', '100%'],
              }}
              transition={{
                duration: 1.5,
                repeat: Infinity,
                ease: 'linear',
              }}
            />
          )}

          {/* Ícone */}
          <div className="text-5xl md:text-6xl mb-2 relative z-10">
            {locked ? '🔒' : icon}
          </div>

          {/* Badge (notificação) */}
          {badge && !locked && (
            <motion.div
              className="absolute top-2 right-2 bg-[#E63946] text-white text-xs font-bold rounded-full w-6 h-6 flex items-center justify-center"
              animate={{
                scale: [1, 1.2, 1],
              }}
              transition={{
                duration: 1,
                repeat: Infinity,
              }}
            >
              {badge}
            </motion.div>
          )}

          {/* Lock icon */}
          {locked && (
            <div className="absolute top-2 right-2 bg-gray-700 rounded-full p-1.5">
              <Lock className="w-4 h-4 text-gray-300" />
            </div>
          )}
        </motion.div>

        {/* Placa com nome */}
        <div className={`bg-gradient-to-r ${
          locked 
            ? 'from-gray-700 to-gray-800' 
            : 'from-yellow-600 to-yellow-700'
        } text-white px-3 py-2 rounded-b-2xl shadow-lg text-center`}>
          <div className="font-bold text-sm md:text-base">{title}</div>
          {!locked && (
            <div className="text-[10px] md:text-xs text-yellow-100 mt-0.5">
              {description}
            </div>
          )}
          {locked && (
            <div className="text-[10px] text-gray-300 mt-0.5">
              🔒 Bloqueado
            </div>
          )}
        </div>

        {/* Hover card */}
        {isHovered && !locked && (
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            className="absolute -bottom-16 left-1/2 -translate-x-1/2 bg-white rounded-xl shadow-2xl p-3 min-w-[180px] z-50 border-2 border-[#3A86FF]"
          >
            <div className="flex items-center justify-between gap-2">
              <span className="text-sm font-semibold text-gray-800">Clique para entrar</span>
              <ChevronRight className="w-4 h-4 text-[#3A86FF]" />
            </div>
            {/* Seta */}
            <div className="absolute -top-2 left-1/2 -translate-x-1/2 w-4 h-4 bg-white rotate-45 border-l-2 border-t-2 border-[#3A86FF]" />
          </motion.div>
        )}
      </div>
    </motion.div>
  );
}
