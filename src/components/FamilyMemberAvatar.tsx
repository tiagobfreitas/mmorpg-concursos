import { motion } from 'motion/react';
import { useState } from 'react';
import { FamilyMember } from '../types/family';
import { Heart, MessageCircle } from 'lucide-react';

interface FamilyMemberAvatarProps {
  member: FamilyMember;
  position: { x: number; y: number };
  onClick?: () => void;
}

export default function FamilyMemberAvatar({ member, position, onClick }: FamilyMemberAvatarProps) {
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
        scale: { duration: 0.5 },
        y: { duration: 2.5, repeat: Infinity, ease: "easeInOut" }
      }}
      whileHover={{ scale: 1.1 }}
      onClick={onClick}
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
    >
      <div className="relative">
        {/* Avatar */}
        <div className="relative">
          <div className="text-6xl drop-shadow-2xl">{member.icon}</div>
          
          {/* Happiness indicator */}
          <div className="absolute -top-2 -right-2 bg-gradient-to-br from-pink-400 to-red-500 text-white rounded-full w-8 h-8 flex items-center justify-center border-2 border-white shadow-lg">
            <Heart className="w-4 h-4 fill-current" />
          </div>

          {/* Activity bubble */}
          {member.dailyQuest && (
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
              <MessageCircle className="w-4 h-4 text-[#3A86FF]" />
            </motion.div>
          )}
        </div>

        {/* Hover card */}
        {isHovered && (
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            className="absolute -top-32 left-1/2 -translate-x-1/2 bg-white rounded-2xl shadow-2xl p-4 min-w-[220px] z-50 border-2 border-[#3A86FF]"
          >
            <div className="text-center mb-3">
              <div className="text-4xl mb-2">{member.icon}</div>
              <div className="font-bold text-gray-800">{member.nickname}</div>
              <div className="text-xs text-gray-500">{member.name}, {member.age} anos</div>
            </div>

            <div className="space-y-2 text-xs">
              <div className="bg-pink-50 rounded-lg p-2">
                <div className="text-gray-600 mb-1">Personalidade:</div>
                <div className="font-semibold text-gray-800">{member.personality}</div>
              </div>

              <div className="bg-blue-50 rounded-lg p-2">
                <div className="text-gray-600 mb-1">Felicidade:</div>
                <div className="flex items-center gap-2">
                  <div className="flex-1 bg-gray-200 rounded-full h-2">
                    <div 
                      className="bg-gradient-to-r from-pink-400 to-red-500 h-2 rounded-full"
                      style={{ width: `${member.happiness}%` }}
                    />
                  </div>
                  <span className="font-bold text-pink-600">{member.happiness}%</span>
                </div>
              </div>

              {member.dailyQuest && (
                <div className="bg-yellow-50 border border-yellow-300 rounded-lg p-2">
                  <div className="text-yellow-700 font-semibold text-[10px] mb-1">MISSÃO DIÁRIA:</div>
                  <div className="text-gray-700">{member.dailyQuest}</div>
                </div>
              )}

              <div className="pt-2 border-t text-center">
                <button className="text-[#3A86FF] font-semibold hover:underline">
                  💬 Conversar
                </button>
              </div>
            </div>

            {/* Seta */}
            <div className="absolute -bottom-2 left-1/2 -translate-x-1/2 w-4 h-4 bg-white rotate-45 border-r-2 border-b-2 border-[#3A86FF]" />
          </motion.div>
        )}

        {/* Nome sempre visível */}
        <div className="absolute -bottom-6 left-1/2 -translate-x-1/2 bg-gradient-to-r from-[#3A86FF] to-[#E63946] text-white text-[10px] px-3 py-1 rounded-full whitespace-nowrap font-bold shadow-lg">
          {member.nickname}
        </div>
      </div>
    </motion.div>
  );
}
