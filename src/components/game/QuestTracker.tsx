/**
 * 📋 RASTREADOR DE QUEST
 * Mostra progresso da quest ativa
 */

import { CheckCircle2, Circle } from 'lucide-react';

interface QuestTrackerProps {
  quest: {
    questId: string;
    questName: string;
    progress: number;
    objectives?: string[];
  };
}

export default function QuestTracker({ quest }: QuestTrackerProps) {
  const objectives = quest.objectives || [
    'Completar 10 questões',
    'Não errar mais de 2',
    'Tempo máximo: 20 minutos'
  ];

  return (
    <div className="bg-black/80 backdrop-blur-sm border-2 border-yellow-600/50 rounded-xl p-4 w-80 shadow-xl">
      {/* Header */}
      <div className="flex items-start gap-2 mb-3">
        <div className="text-2xl">📜</div>
        <div className="flex-1">
          <h3 className="font-bold text-yellow-400 text-sm">{quest.questName}</h3>
          <div className="text-xs text-gray-400 mt-1">
            Progresso: {quest.progress}%
          </div>
        </div>
      </div>

      {/* Progress Bar */}
      <div className="mb-3">
        <div className="h-2 bg-gray-700 rounded-full overflow-hidden">
          <div 
            className="h-full bg-gradient-to-r from-yellow-600 to-orange-600 transition-all duration-300"
            style={{ width: `${quest.progress}%` }}
          />
        </div>
      </div>

      {/* Objetivos */}
      <div className="space-y-2">
        {objectives.map((obj, idx) => {
          const completed = (idx / objectives.length) * 100 < quest.progress;
          
          return (
            <div key={idx} className="flex items-start gap-2">
              {completed ? (
                <CheckCircle2 className="w-4 h-4 text-green-500 mt-0.5 flex-shrink-0" />
              ) : (
                <Circle className="w-4 h-4 text-gray-500 mt-0.5 flex-shrink-0" />
              )}
              <span className={`text-xs ${completed ? 'text-green-400 line-through' : 'text-gray-300'}`}>
                {obj}
              </span>
            </div>
          );
        })}
      </div>

      {/* Dica */}
      <div className="mt-3 pt-3 border-t border-yellow-600/30">
        <p className="text-xs text-gray-500 italic">
          💡 Fale com o NPC novamente para ver detalhes
        </p>
      </div>
    </div>
  );
}
