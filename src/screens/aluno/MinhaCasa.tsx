import { useState } from 'react';
import { motion } from 'motion/react';
import { ArrowLeft, Trophy, Lock, Star, Users, Heart } from 'lucide-react';
import { Button } from '../../components/ui/button';
import { houseComponents } from '../../data/dailyMissionsData';
import { familyMembers, pets, businesses } from '../../data/familyMissionsData';
import { HouseComponent } from '../../types/mission';
import FamilyMemberAvatar from '../../components/FamilyMemberAvatar';
import PetAvatar from '../../components/PetAvatar';
import { useModo } from '../../context/ModoContext';

interface MinhaCasaProps {
  navigate: (screen: string) => void;
}

export default function MinhaCasa({ navigate }: MinhaCasaProps) {
  const { getHomeScreen } = useModo();
  const voltarParaHome = () => navigate(getHomeScreen());
  const [selectedCategory, setSelectedCategory] = useState<'all' | 'estrutura' | 'mobilia' | 'eletronicos' | 'area-externa' | 'familia' | 'pets' | 'negocios'>('familia');

  // Mock: alguns componentes desbloqueados
  const [unlockedComponents] = useState<string[]>([
    'armario-1', 
    'telhado-1',
  ]);

  // Mock: familiares e pets desbloqueados
  const [unlockedFamily] = useState<string[]>(['vova-1', 'mae-1']);
  const [unlockedPets] = useState<string[]>(['cachorro-1', 'papagaio-1']);
  const [unlockedBusinesses] = useState<string[]>(['padaria-1']);

  const components = houseComponents.map(c => ({
    ...c,
    unlocked: unlockedComponents.includes(c.id),
  }));

  const myFamily = familyMembers.map(f => ({
    ...f,
    unlocked: unlockedFamily.includes(f.id),
  }));

  const myPets = pets.map(p => ({
    ...p,
    unlocked: unlockedPets.includes(p.id),
  }));

  const myBusinesses = businesses.map(b => ({
    ...b,
    unlocked: unlockedBusinesses.includes(b.id),
  }));

  const filteredComponents = components.filter(c => 
    selectedCategory === 'all' || c.category === selectedCategory
  );

  const stats = {
    total: components.length,
    unlocked: components.filter(c => c.unlocked).length,
    points: components.filter(c => c.unlocked).reduce((sum, c) => sum + c.value, 0),
    progress: Math.round((components.filter(c => c.unlocked).length / components.length) * 100),
  };

  const categories = [
    { id: 'all', label: '🏠 Todos', count: components.length },
    { id: 'estrutura', label: '🏗️ Estrutura', count: components.filter(c => c.category === 'estrutura').length },
    { id: 'mobilia', label: '🛋️ Mobília', count: components.filter(c => c.category === 'mobilia').length },
    { id: 'eletronicos', label: '📺 Eletrônicos', count: components.filter(c => c.category === 'eletronicos').length },
    { id: 'area-externa', label: '🌳 Área Externa', count: components.filter(c => c.category === 'area-externa').length },
    { id: 'familia', label: '👨‍👩‍👧‍👦 Família', count: myFamily.length },
    { id: 'pets', label: '🦴 Pets', count: myPets.length },
    { id: 'negocios', label: '💼 Negócios', count: myBusinesses.length },
  ];

  return (
    <div className="min-h-screen bg-gradient-to-br from-[#F0F4FF] to-[#FFE5E5] pb-20">
      {/* Header */}
      <div className="bg-gradient-to-br from-[#0D1B2A] via-[#3A86FF] to-[#E63946] px-4 md:px-8 lg:px-12 pt-6 pb-12 rounded-b-3xl shadow-xl">
        <div className="max-w-7xl mx-auto">
          <div className="flex items-center justify-between mb-6">
            <Button
              onClick={() => navigate('missoes')}
              variant="outline"
              size="sm"
              className="bg-white/10 border-white/20 text-white hover:bg-white/20"
            >
              <ArrowLeft className="w-4 h-4 mr-2" />
              Missões
            </Button>

            <Button
              onClick={voltarParaHome}
              variant="outline"
              size="sm"
              className="bg-white/10 border-white/20 text-white hover:bg-white/20"
            >
              Home
            </Button>
          </div>

          <div className="text-center mb-6">
            <motion.div
              initial={{ scale: 0 }}
              animate={{ scale: 1 }}
              transition={{ type: 'spring', bounce: 0.5 }}
              className="text-6xl md:text-7xl mb-3"
            >
              🏠
            </motion.div>
            <h1 className="text-white text-3xl md:text-4xl mb-2">
              Minha Casa dos Sonhos
            </h1>
            <p className="text-white/90 text-base md:text-lg">
              Colete componentes completando missões e construa a casa perfeita! ✨
            </p>
          </div>

          {/* Stats */}
          <div className="grid grid-cols-2 md:grid-cols-4 gap-3 md:gap-4 mt-8">
            <motion.div
              initial={{ y: 20, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              className="bg-white/10 backdrop-blur-md rounded-xl p-4 text-center border border-white/20"
            >
              <div className="text-3xl mb-2">🏆</div>
              <div className="text-2xl font-bold text-white">{stats.unlocked}/{stats.total}</div>
              <div className="text-xs text-white/80">Componentes</div>
            </motion.div>

            <motion.div
              initial={{ y: 20, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              transition={{ delay: 0.1 }}
              className="bg-white/10 backdrop-blur-md rounded-xl p-4 text-center border border-white/20"
            >
              <div className="text-3xl mb-2">💰</div>
              <div className="text-2xl font-bold text-yellow-300">{stats.points}</div>
              <div className="text-xs text-white/80">Pontos Totais</div>
            </motion.div>

            <motion.div
              initial={{ y: 20, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              transition={{ delay: 0.2 }}
              className="bg-white/10 backdrop-blur-md rounded-xl p-4 text-center border border-white/20"
            >
              <div className="text-3xl mb-2">📊</div>
              <div className="text-2xl font-bold text-green-300">{stats.progress}%</div>
              <div className="text-xs text-white/80">Progresso</div>
            </motion.div>

            <motion.div
              initial={{ y: 20, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              transition={{ delay: 0.3 }}
              className="bg-white/10 backdrop-blur-md rounded-xl p-4 text-center border border-white/20"
            >
              <div className="text-3xl mb-2">⭐</div>
              <div className="text-2xl font-bold text-purple-300">5</div>
              <div className="text-xs text-white/80">Nível</div>
            </motion.div>
          </div>

          {/* Progress Bar */}
          <div className="mt-6">
            <div className="flex items-center justify-between mb-2 text-white text-sm">
              <span>Construção da Casa</span>
              <span className="font-bold">{stats.progress}%</span>
            </div>
            <div className="w-full bg-white/20 rounded-full h-4 overflow-hidden">
              <motion.div
                className="bg-gradient-to-r from-[#FFBE0B] via-[#E63946] to-[#3A86FF] h-full"
                initial={{ width: 0 }}
                animate={{ width: `${stats.progress}%` }}
                transition={{ duration: 1, delay: 0.5 }}
              />
            </div>
          </div>
        </div>
      </div>

      {/* Content */}
      <div className="px-4 md:px-8 lg:px-12 -mt-8 max-w-7xl mx-auto">
        {/* Categorias */}
        <div className="bg-white rounded-2xl shadow-lg p-4 mb-6">
          <div className="flex items-center gap-2 overflow-x-auto">
            {categories.map((cat) => (
              <button
                key={cat.id}
                onClick={() => setSelectedCategory(cat.id as any)}
                className={`px-4 py-2 rounded-lg text-sm font-semibold whitespace-nowrap transition-all ${
                  selectedCategory === cat.id
                    ? 'bg-gradient-to-r from-[#3A86FF] to-[#E63946] text-white'
                    : 'bg-gray-100 text-gray-600 hover:bg-gray-200'
                }`}
              >
                {cat.label} ({cat.count})
              </button>
            ))}
          </div>
        </div>

        {/* Info */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="bg-gradient-to-r from-blue-50 to-purple-50 border-2 border-blue-300 rounded-2xl p-6 mb-8"
        >
          <div className="flex items-start gap-4">
            <div className="text-5xl">💡</div>
            <div className="flex-1">
              <h3 className="font-bold text-gray-800 mb-2">Como Desbloquear Componentes?</h3>
              <ul className="space-y-2 text-sm text-gray-700">
                <li className="flex items-start gap-2">
                  <Star className="w-4 h-4 text-yellow-500 mt-0.5 flex-shrink-0" />
                  <span>Complete missões diárias para desbloquear componentes específicos</span>
                </li>
                <li className="flex items-start gap-2">
                  <Star className="w-4 h-4 text-yellow-500 mt-0.5 flex-shrink-0" />
                  <span>Cada componente vale pontos que somam ao seu progresso total</span>
                </li>
                <li className="flex items-start gap-2">
                  <Star className="w-4 h-4 text-yellow-500 mt-0.5 flex-shrink-0" />
                  <span>Quanto mais completa sua casa, maior seu nível e reputação! 🏆</span>
                </li>
              </ul>
            </div>
          </div>
        </motion.div>

        {/* Grid de Componentes */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4 mb-8">
          {filteredComponents.map((component, index) => (
            <motion.div
              key={component.id}
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ delay: index * 0.05 }}
              className={`relative bg-white rounded-xl shadow-lg overflow-hidden ${
                component.unlocked ? 'border-2 border-green-400' : 'opacity-70'
              }`}
            >
              {/* Badge */}
              {component.unlocked ? (
                <div className="absolute top-2 right-2 bg-green-500 text-white px-2 py-1 rounded-full text-xs font-bold flex items-center gap-1 shadow-lg z-10">
                  <Trophy className="w-3 h-3" />
                  Desbloqueado
                </div>
              ) : (
                <div className="absolute top-2 right-2 bg-gray-500 text-white px-2 py-1 rounded-full text-xs font-bold flex items-center gap-1 shadow-lg z-10">
                  <Lock className="w-3 h-3" />
                  Bloqueado
                </div>
              )}

              {/* Content */}
              <div className="p-6 text-center">
                <div className={`text-6xl mb-3 ${!component.unlocked ? 'grayscale' : ''}`}>
                  {component.icon}
                </div>
                <h4 className="font-bold text-gray-800 mb-1">{component.name}</h4>
                <p className="text-xs text-gray-600 mb-3">{component.description}</p>
                
                <div className="flex items-center justify-center gap-2">
                  <span className="bg-gradient-to-r from-yellow-400 to-orange-500 text-white px-3 py-1 rounded-full text-xs font-bold">
                    {component.value} pts
                  </span>
                </div>
              </div>

              {/* Footer */}
              <div className={`px-4 py-2 text-xs text-center ${
                component.unlocked ? 'bg-green-50 text-green-700' : 'bg-gray-100 text-gray-600'
              }`}>
                {component.unlocked ? '✅ Adicionado à sua casa' : '🔒 Complete a missão para desbloquear'}
              </div>
            </motion.div>
          ))}
        </div>

        {/* CTA */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="bg-gradient-to-r from-[#3A86FF] to-[#E63946] rounded-2xl p-8 text-center text-white shadow-2xl"
        >
          <div className="text-6xl mb-4">🎯</div>
          <h3 className="text-2xl font-bold mb-2">Pronto para Construir Mais?</h3>
          <p className="text-white/90 mb-6">
            Complete mais missões para desbloquear novos componentes e tornar sua casa ainda mais incrível!
          </p>
          <Button
            onClick={() => navigate('missoes')}
            size="lg"
            className="bg-white text-[#3A86FF] hover:bg-gray-100 font-bold"
          >
            🚀 Ver Missões Disponíveis
          </Button>
        </motion.div>
      </div>
    </div>
  );
}