import { motion } from 'motion/react';
import { DailyMission } from '../types/mission';
import { FamilyMission } from '../types/family';
import { Clock, Lock, CheckCircle, Trophy, Heart } from 'lucide-react';
import { Button } from './ui/button';

interface MissionCardProps {
  mission: DailyMission | FamilyMission;
  onClick: () => void;
}

export default function MissionCard({ mission, onClick }: MissionCardProps) {
  const isFamilyMission = 'rewardType' in mission;
  
  const getDifficultyColor = () => {
    switch (mission.difficulty) {
      case 'facil': return 'from-green-400 to-green-600';
      case 'medio': return 'from-yellow-400 to-orange-500';
      case 'dificil': return 'from-red-500 to-red-700';
      default: return 'from-blue-400 to-blue-600';
    }
  };

  const getDifficultyLabel = () => {
    switch (mission.difficulty) {
      case 'facil': return '⭐ Fácil';
      case 'medio': return '⭐⭐ Médio';
      case 'dificil': return '⭐⭐⭐ Difícil';
      default: return '';
    }
  };

  const getSubjectLabel = () => {
    const labels: Record<string, string> = {
      'matematica': '📐 Matemática',
      'portugues': '📝 Português',
      'direito-constitucional': '⚖️ Direito Constitucional',
      'raciocinio-logico': '🧩 Raciocínio Lógico',
      'informatica': '💻 Informática',
      'direito-administrativo': '🏛️ Direito Administrativo',
      'atualidades': '📰 Atualidades',
    };
    return labels[mission.subject] || mission.subject;
  };

  const progress = (mission.completedQuestions / mission.totalQuestions) * 100;

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      whileHover={{ scale: mission.locked ? 1 : 1.02 }}
      className={`relative bg-white rounded-2xl shadow-lg overflow-hidden ${
        mission.locked ? 'opacity-60' : ''
      }`}
    >
      {/* Ribbon de status */}
      {mission.completed && (
        <div className="absolute top-4 -right-10 bg-green-500 text-white px-12 py-1 rotate-45 text-xs font-bold shadow-lg z-10">
          COMPLETA ✓
        </div>
      )}

      {mission.locked && (
        <div className="absolute top-4 -right-10 bg-gray-600 text-white px-12 py-1 rotate-45 text-xs font-bold shadow-lg z-10">
          BLOQUEADA 🔒
        </div>
      )}

      {/* Header com gradiente */}
      <div className={`bg-gradient-to-r ${getDifficultyColor()} p-6 text-white`}>
        <div className="flex items-start justify-between mb-3">
          <div className="flex-1">
            <h3 className="text-white mb-1">{mission.title}</h3>
            <p className="text-white/90 text-sm">{mission.description}</p>
          </div>
          <div className="text-5xl ml-3">{mission.reward.icon}</div>
        </div>

        {/* Tags */}
        <div className="flex flex-wrap gap-2">
          <span className="bg-white/20 backdrop-blur-sm px-3 py-1 rounded-full text-xs font-semibold">
            {getSubjectLabel()}
          </span>
          <span className="bg-white/20 backdrop-blur-sm px-3 py-1 rounded-full text-xs font-semibold">
            {getDifficultyLabel()}
          </span>
          {mission.timeLimit && (
            <span className="bg-white/20 backdrop-blur-sm px-3 py-1 rounded-full text-xs font-semibold flex items-center gap-1">
              <Clock className="w-3 h-3" />
              {mission.timeLimit} min
            </span>
          )}
        </div>
      </div>

      {/* Body */}
      <div className="p-6">
        {/* História */}
        <div className="bg-blue-50 border-l-4 border-blue-500 p-4 rounded-r-lg mb-4">
          <p className="text-sm text-gray-700 italic">{mission.story}</p>
        </div>

        {/* Progresso */}
        <div className="mb-4">
          <div className="flex items-center justify-between mb-2">
            <span className="text-sm font-semibold text-gray-700">
              Progresso: {mission.completedQuestions}/{mission.totalQuestions} questões
            </span>
            <span className="text-sm font-bold text-[#3A86FF]">
              {Math.round(progress)}%
            </span>
          </div>
          <div className="w-full bg-gray-200 rounded-full h-3 overflow-hidden">
            <motion.div
              className="bg-gradient-to-r from-[#3A86FF] to-[#E63946] h-full rounded-full"
              initial={{ width: 0 }}
              animate={{ width: `${progress}%` }}
              transition={{ duration: 0.5 }}
            />
          </div>
        </div>

        {/* Recompensa */}
        <div className="bg-gradient-to-r from-yellow-50 to-orange-50 border-2 border-yellow-400 rounded-xl p-4 mb-4">
          <div className="flex items-center gap-3">
            <Trophy className="w-10 h-10 text-yellow-600" />
            <div className="flex-1">
              <p className="text-xs text-gray-600 mb-1">Recompensa:</p>
              <p className="font-bold text-gray-800 flex items-center gap-2">
                {mission.reward.icon} {mission.reward.name}
                <span className="text-xs bg-yellow-400 text-gray-900 px-2 py-0.5 rounded-full">
                  +{mission.reward.value} pts
                </span>
              </p>
            </div>
          </div>
        </div>

        {/* Ação */}
        {mission.locked ? (
          <div className="bg-gray-100 rounded-xl p-4 text-center">
            <Lock className="w-8 h-8 text-gray-400 mx-auto mb-2" />
            <p className="text-sm text-gray-600 font-semibold">
              Desbloqueie no nível {mission.requiredLevel}
            </p>
          </div>
        ) : mission.completed ? (
          <div className="bg-green-100 rounded-xl p-4 text-center">
            <CheckCircle className="w-8 h-8 text-green-600 mx-auto mb-2" />
            <p className="text-sm text-green-700 font-semibold">
              Missão Concluída! 🎉
            </p>
          </div>
        ) : (
          <Button
            onClick={onClick}
            size="lg"
            className="w-full bg-gradient-to-r from-[#3A86FF] to-[#E63946] hover:opacity-90"
          >
            {mission.completedQuestions > 0 ? 'Continuar Missão' : 'Iniciar Missão'} 🚀
          </Button>
        )}

        {/* Timer de expiração */}
        <div className="mt-3 text-center text-xs text-gray-500">
          ⏰ Expira em: {new Date(mission.expiresAt).toLocaleDateString('pt-BR')}
        </div>
      </div>
    </motion.div>
  );
}