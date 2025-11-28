import { motion } from 'motion/react';
import { useState } from 'react';
import { Pet } from '../types/family';

interface PetAvatarProps {
  pet: Pet;
  position: { x: number; y: number };
  onClick?: () => void;
}

export default function PetAvatar({ pet, position, onClick }: PetAvatarProps) {
  const [isHovered, setIsHovered] = useState(false);

  const getAnimation = () => {
    switch (pet.type) {
      case 'cachorro':
        return {
          y: [0, -10, 0],
          rotate: [0, 5, -5, 0],
        };
      case 'gato':
        return {
          y: [0, -3, 0],
          x: [0, 2, -2, 0],
        };
      case 'papagaio':
        return {
          y: [0, -15, -10, -15, 0],
        };
      case 'peixe':
        return {
          x: [0, 5, -5, 0],
        };
      default:
        return {
          y: [0, -5, 0],
        };
    }
  };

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
        ...getAnimation(),
      }}
      transition={{
        scale: { duration: 0.3 },
        y: { duration: 2 + Math.random(), repeat: Infinity, ease: "easeInOut" },
        x: { duration: 1.5 + Math.random(), repeat: Infinity, ease: "easeInOut" },
        rotate: { duration: 2, repeat: Infinity, ease: "easeInOut" },
      }}
      whileHover={{ scale: 1.15 }}
      onClick={onClick}
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
    >
      <div className="relative">
        {/* Pet */}
        <div className="text-5xl drop-shadow-lg">{pet.icon}</div>

        {/* Speech bubble (som) */}
        {isHovered && (
          <motion.div
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            className="absolute -top-16 left-1/2 -translate-x-1/2 bg-white rounded-2xl px-4 py-2 shadow-xl border-2 border-yellow-400 whitespace-nowrap"
          >
            <div className="text-sm font-semibold text-gray-800">{pet.sound}</div>
            {/* Seta */}
            <div className="absolute -bottom-2 left-1/2 -translate-x-1/2 w-3 h-3 bg-white rotate-45 border-r-2 border-b-2 border-yellow-400" />
          </motion.div>
        )}

        {/* Status bars (hover) */}
        {isHovered && (
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            className="absolute -bottom-24 left-1/2 -translate-x-1/2 bg-white rounded-xl shadow-xl p-3 min-w-[180px] z-50 border-2 border-yellow-400"
          >
            <div className="text-center mb-2">
              <div className="font-bold text-gray-800">{pet.name}</div>
              <div className="text-xs text-gray-500">{pet.description}</div>
            </div>

            <div className="space-y-2 text-xs">
              {/* Happiness */}
              <div>
                <div className="flex items-center justify-between mb-1">
                  <span className="text-gray-600">😊 Felicidade</span>
                  <span className="font-bold text-pink-600">{pet.happiness}%</span>
                </div>
                <div className="w-full bg-gray-200 rounded-full h-2">
                  <div 
                    className="bg-gradient-to-r from-pink-400 to-pink-600 h-2 rounded-full"
                    style={{ width: `${pet.happiness}%` }}
                  />
                </div>
              </div>

              {/* Hunger */}
              <div>
                <div className="flex items-center justify-between mb-1">
                  <span className="text-gray-600">🍖 Fome</span>
                  <span className="font-bold text-orange-600">{pet.hunger}%</span>
                </div>
                <div className="w-full bg-gray-200 rounded-full h-2">
                  <div 
                    className="bg-gradient-to-r from-orange-400 to-orange-600 h-2 rounded-full"
                    style={{ width: `${pet.hunger}%` }}
                  />
                </div>
              </div>

              {/* Energy */}
              <div>
                <div className="flex items-center justify-between mb-1">
                  <span className="text-gray-600">⚡ Energia</span>
                  <span className="font-bold text-blue-600">{pet.energy}%</span>
                </div>
                <div className="w-full bg-gray-200 rounded-full h-2">
                  <div 
                    className="bg-gradient-to-r from-blue-400 to-blue-600 h-2 rounded-full"
                    style={{ width: `${pet.energy}%` }}
                  />
                </div>
              </div>

              <div className="pt-2 border-t text-center flex gap-2">
                <button className="flex-1 bg-orange-100 text-orange-700 px-2 py-1 rounded-lg text-[10px] font-bold hover:bg-orange-200">
                  🍖 Alimentar
                </button>
                <button className="flex-1 bg-blue-100 text-blue-700 px-2 py-1 rounded-lg text-[10px] font-bold hover:bg-blue-200">
                  🎾 Brincar
                </button>
              </div>
            </div>

            {/* Seta */}
            <div className="absolute -bottom-2 left-1/2 -translate-x-1/2 w-4 h-4 bg-white rotate-45 border-r-2 border-b-2 border-yellow-400" />
          </motion.div>
        )}

        {/* Nome */}
        <div className="absolute -bottom-6 left-1/2 -translate-x-1/2 bg-yellow-500 text-white text-[10px] px-3 py-1 rounded-full whitespace-nowrap font-bold shadow-lg">
          {pet.name}
        </div>
      </div>
    </motion.div>
  );
}
