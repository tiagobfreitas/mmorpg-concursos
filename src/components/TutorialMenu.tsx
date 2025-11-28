import { useState } from 'react';
import { X, Play, CheckCircle, Clock, BookOpen, Gamepad2, Users, Sparkles } from 'lucide-react';
import { tutorialsData, getTutorialsByCategory, getTutorialStats } from '../data/tutorialsData';
import type { Tutorial, TutorialProgress } from '../data/tutorialsData';

interface TutorialMenuProps {
  onClose: () => void;
  onSelectTutorial: (tutorial: Tutorial) => void;
  progress: TutorialProgress[];
}

export default function TutorialMenu({ onClose, onSelectTutorial, progress }: TutorialMenuProps) {
  const [selectedCategory, setSelectedCategory] = useState<string>('inicio');

  const stats = getTutorialStats(progress);
  
  const categories = [
    { id: 'inicio', name: 'Início', icon: Sparkles, color: '#E63946' },
    { id: 'estudo', name: 'Estudo', icon: BookOpen, color: '#3A86FF' },
    { id: 'gamificacao', name: 'Gamificação', icon: Gamepad2, color: '#FFBE0B' },
    { id: 'social', name: 'Social', icon: Users, color: '#06A77D' }
  ];

  const isTutorialCompleted = (tutorialId: string) => {
    return progress.some(p => p.tutorialId === tutorialId && p.completed);
  };

  const filteredTutorials = getTutorialsByCategory(selectedCategory);

  return (
    <div className="fixed inset-0 z-[10001] flex items-center justify-center p-4 bg-black/80 backdrop-blur-sm animate-fade-in">
      <div className="bg-gradient-to-br from-[#1B2838] to-[#0D1B2A] rounded-2xl shadow-2xl w-full max-w-4xl max-h-[90vh] overflow-hidden border-2 border-[#E63946]">
        
        {/* Header */}
        <div className="p-6 border-b border-gray-700">
          <div className="flex items-center justify-between mb-4">
            <div>
              <h2 className="text-3xl font-bold bg-gradient-to-r from-[#E63946] to-[#3A86FF] bg-clip-text text-transparent">
                Central de Tutoriais
              </h2>
              <p className="text-gray-400 mt-1">Aprenda a usar todas as funcionalidades da plataforma</p>
            </div>
            <button
              onClick={onClose}
              className="p-2 hover:bg-gray-700 rounded-lg transition-colors"
            >
              <X className="w-6 h-6 text-gray-400" />
            </button>
          </div>

          {/* Progresso Geral */}
          <div className="bg-[#0D1B2A] rounded-xl p-4">
            <div className="flex items-center justify-between mb-2">
              <span className="text-sm text-gray-400">Seu Progresso</span>
              <span className="text-sm font-bold text-[#FFBE0B]">{stats.completed}/{stats.total} completos</span>
            </div>
            <div className="w-full h-3 bg-gray-700 rounded-full overflow-hidden">
              <div
                className="h-full bg-gradient-to-r from-[#E63946] to-[#3A86FF] transition-all duration-500"
                style={{ width: `${stats.percentage}%` }}
              />
            </div>
            <p className="text-xs text-gray-500 mt-2 text-center">{stats.percentage}% concluído</p>
          </div>
        </div>

        {/* Categorias */}
        <div className="px-6 py-4 border-b border-gray-700 overflow-x-auto">
          <div className="flex gap-2">
            {categories.map(category => {
              const CategoryIcon = category.icon;
              const count = getTutorialsByCategory(category.id).length;
              const completed = getTutorialsByCategory(category.id).filter(t => 
                isTutorialCompleted(t.id)
              ).length;
              
              return (
                <button
                  key={category.id}
                  onClick={() => setSelectedCategory(category.id)}
                  className={`flex items-center gap-2 px-4 py-2 rounded-lg transition-all whitespace-nowrap ${
                    selectedCategory === category.id
                      ? 'bg-[#E63946] text-white scale-105'
                      : 'bg-[#0D1B2A] text-gray-400 hover:bg-gray-700'
                  }`}
                  style={selectedCategory === category.id ? { backgroundColor: category.color } : {}}
                >
                  <CategoryIcon className="w-4 h-4" />
                  <span className="font-semibold">{category.name}</span>
                  <span className="text-xs opacity-75">({completed}/{count})</span>
                </button>
              );
            })}
          </div>
        </div>

        {/* Lista de Tutoriais */}
        <div className="p-6 overflow-y-auto max-h-[calc(90vh-300px)]">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {filteredTutorials.map(tutorial => {
              const completed = isTutorialCompleted(tutorial.id);
              
              return (
                <div
                  key={tutorial.id}
                  className={`bg-[#0D1B2A] rounded-xl p-5 border-2 transition-all hover:scale-105 cursor-pointer ${
                    completed
                      ? 'border-green-500 hover:border-green-400'
                      : 'border-gray-700 hover:border-[#E63946]'
                  }`}
                  onClick={() => onSelectTutorial(tutorial)}
                >
                  <div className="flex items-start gap-4 mb-3">
                    <div className="text-4xl">{tutorial.icon}</div>
                    <div className="flex-1">
                      <div className="flex items-start justify-between gap-2">
                        <h3 className="font-bold text-white">{tutorial.title}</h3>
                        {completed && (
                          <CheckCircle className="w-5 h-5 text-green-500 flex-shrink-0" />
                        )}
                      </div>
                      <p className="text-xs text-gray-400 mt-1 line-clamp-2">
                        {tutorial.description}
                      </p>
                    </div>
                  </div>

                  <div className="flex items-center justify-between text-xs text-gray-500 mb-3">
                    <div className="flex items-center gap-1">
                      <Clock className="w-3 h-3" />
                      <span>{tutorial.estimatedTime}</span>
                    </div>
                    <div className="flex items-center gap-1">
                      <BookOpen className="w-3 h-3" />
                      <span>{tutorial.steps.length} passos</span>
                    </div>
                  </div>

                  <button
                    className={`w-full py-2 rounded-lg font-semibold transition-all flex items-center justify-center gap-2 ${
                      completed
                        ? 'bg-green-500/20 text-green-400 hover:bg-green-500/30'
                        : 'bg-[#E63946] text-white hover:bg-[#C1121F]'
                    }`}
                  >
                    {completed ? (
                      <>
                        <CheckCircle className="w-4 h-4" />
                        <span>Revisar</span>
                      </>
                    ) : (
                      <>
                        <Play className="w-4 h-4" />
                        <span>Iniciar Tutorial</span>
                      </>
                    )}
                  </button>
                </div>
              );
            })}
          </div>

          {filteredTutorials.length === 0 && (
            <div className="text-center py-12 text-gray-400">
              <BookOpen className="w-16 h-16 mx-auto mb-4 opacity-50" />
              <p>Nenhum tutorial disponível nesta categoria</p>
            </div>
          )}
        </div>

        {/* Footer */}
        <div className="p-4 border-t border-gray-700 bg-[#0D1B2A]">
          <p className="text-xs text-gray-500 text-center">
            💡 Dica: Complete todos os tutoriais para dominar a plataforma!
          </p>
        </div>
      </div>
    </div>
  );
}
