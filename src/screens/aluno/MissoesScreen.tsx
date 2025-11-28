import { useState, useEffect } from 'react';
import { motion } from 'motion/react';
import { ArrowLeft, Home as HomeIcon, Trophy, Star } from 'lucide-react';
import { Button } from '../../components/ui/button';
import MissionCard from '../../components/MissionCard';
import { loadDailyMissions, loadFamilyMissions, loadCareerMissions } from '../../data/missionsLoader';
import { DailyMission } from '../../types/mission';
import { FamilyMission } from '../../types/family';

interface MissoesScreenProps {
  navigate: (screen: string, data?: any) => void;
}

export default function MissoesScreen({ navigate }: MissoesScreenProps) {
  const [houseMissions, setHouseMissions] = useState<DailyMission[]>([]);
  const [familyMissions, setFamilyMissions] = useState<FamilyMission[]>([]);
  const [careerMissions, setCareerMissions] = useState<FamilyMission[]>([]);
  const [selectedTab, setSelectedTab] = useState<'house' | 'family' | 'career'>('family');
  const [selectedFilter, setSelectedFilter] = useState<'all' | 'available' | 'completed'>('all');
  const [isLoading, setIsLoading] = useState(false);

  // Carregar missões sob demanda
  useEffect(() => {
    let isMounted = true;
    
    const loadMissions = async () => {
      setIsLoading(true);
      try {
        if (selectedTab === 'house' && houseMissions.length === 0) {
          const missions = await loadDailyMissions();
          if (isMounted) setHouseMissions(missions);
        } else if (selectedTab === 'family' && familyMissions.length === 0) {
          const missions = await loadFamilyMissions();
          if (isMounted) setFamilyMissions(missions);
        } else if (selectedTab === 'career' && careerMissions.length === 0) {
          const missions = await loadCareerMissions();
          if (isMounted) setCareerMissions(missions);
        }
      } catch (error) {
        console.error('Erro ao carregar missões:', error);
      } finally {
        if (isMounted) setIsLoading(false);
      }
    };

    loadMissions();
    
    return () => {
      isMounted = false;
    };
  }, [selectedTab]);

  const allMissions = selectedTab === 'house' ? houseMissions : selectedTab === 'family' ? familyMissions : careerMissions;

  const handleMissionClick = (mission: DailyMission | FamilyMission) => {
    if (mission.locked || mission.completed) return;
    navigate('missao-questoes', { missao: mission });
  };

  const filteredMissions = allMissions.filter(mission => {
    if (selectedFilter === 'all') return true;
    if (selectedFilter === 'available') return !mission.locked && !mission.completed;
    if (selectedFilter === 'completed') return mission.completed;
    return true;
  });

  const stats = {
    total: allMissions.length,
    completed: allMissions.filter(m => m.completed).length,
    available: allMissions.filter(m => !m.locked && !m.completed).length,
    locked: allMissions.filter(m => m.locked).length,
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-[#F0F4FF] to-[#FFE5E5] pb-20">
      {/* Header */}
      <div className="bg-gradient-to-br from-[#0D1B2A] via-[#3A86FF] to-[#E63946] px-4 md:px-8 lg:px-12 pt-6 pb-16 rounded-b-3xl shadow-xl relative overflow-hidden">
        {/* Padrão de fundo */}
        <div className="absolute inset-0 opacity-10">
          {[...Array(20)].map((_, i) => (
            <motion.div
              key={i}
              className="absolute text-6xl"
              style={{
                left: `${Math.random() * 100}%`,
                top: `${Math.random() * 100}%`,
              }}
              animate={{
                y: [0, -20, 0],
                opacity: [0.3, 0.6, 0.3],
              }}
              transition={{
                duration: 3 + Math.random() * 2,
                repeat: Infinity,
                delay: Math.random() * 2,
              }}
            >
              🏗️
            </motion.div>
          ))}
        </div>

        <div className="relative z-10">
          <div className="max-w-7xl mx-auto">
            {/* Navegação */}
            <div className="flex items-center justify-between mb-6">
              <Button
                onClick={() => navigate('home')}
                variant="outline"
                size="sm"
                className="bg-white/10 border-white/20 text-white hover:bg-white/20"
              >
                <ArrowLeft className="w-4 h-4 mr-2" />
                Voltar
              </Button>

              <Button
                onClick={() => navigate('minha-casa')}
                variant="outline"
                size="sm"
                className="bg-white/10 border-white/20 text-white hover:bg-white/20"
              >
                <HomeIcon className="w-4 h-4 mr-2" />
                Minha Casa
              </Button>
            </div>

            {/* Título */}
            <div className="text-center mb-6">
              <motion.div
                initial={{ scale: 0 }}
                animate={{ scale: 1 }}
                transition={{ type: 'spring', bounce: 0.5 }}
                className="text-6xl md:text-7xl mb-3"
              >
                🏗️
              </motion.div>
              <h1 className="text-white text-3xl md:text-4xl mb-2">
                Missões de Construção
              </h1>
              <p className="text-white/90 text-base md:text-lg max-w-2xl mx-auto">
                Complete questões temáticas para desbloquear componentes e construir a casa dos seus sonhos! 🏠✨
              </p>
            </div>

            {/* Stats Cards */}
            <div className="grid grid-cols-2 md:grid-cols-4 gap-3 md:gap-4 mt-6">
              <motion.div
                initial={{ y: 20, opacity: 0 }}
                animate={{ y: 0, opacity: 1 }}
                transition={{ delay: 0.1 }}
                className="bg-white/10 backdrop-blur-md rounded-xl p-4 text-center border border-white/20"
              >
                <div className="text-3xl md:text-4xl mb-2">📋</div>
                <div className="text-2xl md:text-3xl font-bold text-white">{stats.total}</div>
                <div className="text-xs md:text-sm text-white/80">Missões Totais</div>
              </motion.div>

              <motion.div
                initial={{ y: 20, opacity: 0 }}
                animate={{ y: 0, opacity: 1 }}
                transition={{ delay: 0.2 }}
                className="bg-white/10 backdrop-blur-md rounded-xl p-4 text-center border border-white/20"
              >
                <div className="text-3xl md:text-4xl mb-2">✅</div>
                <div className="text-2xl md:text-3xl font-bold text-green-300">{stats.completed}</div>
                <div className="text-xs md:text-sm text-white/80">Concluídas</div>
              </motion.div>

              <motion.div
                initial={{ y: 20, opacity: 0 }}
                animate={{ y: 0, opacity: 1 }}
                transition={{ delay: 0.3 }}
                className="bg-white/10 backdrop-blur-md rounded-xl p-4 text-center border border-white/20"
              >
                <div className="text-3xl md:text-4xl mb-2">🎯</div>
                <div className="text-2xl md:text-3xl font-bold text-yellow-300">{stats.available}</div>
                <div className="text-xs md:text-sm text-white/80">Disponíveis</div>
              </motion.div>

              <motion.div
                initial={{ y: 20, opacity: 0 }}
                animate={{ y: 0, opacity: 1 }}
                transition={{ delay: 0.4 }}
                className="bg-white/10 backdrop-blur-md rounded-xl p-4 text-center border border-white/20"
              >
                <div className="text-3xl md:text-4xl mb-2">🔒</div>
                <div className="text-2xl md:text-3xl font-bold text-gray-300">{stats.locked}</div>
                <div className="text-xs md:text-sm text-white/80">Bloqueadas</div>
              </motion.div>
            </div>
          </div>
        </div>
      </div>

      {/* Content */}
      <div className="px-4 md:px-8 lg:px-12 mt-6 max-w-7xl mx-auto">
        {/* Tabs */}
        <div className="bg-white rounded-2xl shadow-lg p-4 mb-6">
          <div className="flex items-center gap-2 overflow-x-auto">
            <button
              onClick={() => setSelectedTab('family')}
              className={`px-4 py-2 rounded-lg text-sm font-semibold whitespace-nowrap transition-all ${
                selectedTab === 'family'
                  ? 'bg-gradient-to-r from-[#3A86FF] to-[#E63946] text-white'
                  : 'bg-gray-100 text-gray-600 hover:bg-gray-200'
              }`}
            >
              🏠 Missões da Família
            </button>
            <button
              onClick={() => setSelectedTab('house')}
              className={`px-4 py-2 rounded-lg text-sm font-semibold whitespace-nowrap transition-all ${
                selectedTab === 'house'
                  ? 'bg-gradient-to-r from-[#3A86FF] to-[#E63946] text-white'
                  : 'bg-gray-100 text-gray-600 hover:bg-gray-200'
              }`}
            >
              🏗️ Missões da Casa
            </button>
            <button
              onClick={() => setSelectedTab('career')}
              className={`px-4 py-2 rounded-lg text-sm font-semibold whitespace-nowrap transition-all ${
                selectedTab === 'career'
                  ? 'bg-gradient-to-r from-[#3A86FF] to-[#E63946] text-white'
                  : 'bg-gray-100 text-gray-600 hover:bg-gray-200'
              }`}
            >
              💼 Missões de Carreira
            </button>
          </div>
        </div>

        {/* Filtros */}
        <div className="bg-white rounded-2xl shadow-lg p-4 mb-6">
          <div className="flex items-center gap-2 overflow-x-auto">
            <button
              onClick={() => setSelectedFilter('all')}
              className={`px-4 py-2 rounded-lg text-sm font-semibold whitespace-nowrap transition-all ${
                selectedFilter === 'all'
                  ? 'bg-gradient-to-r from-[#3A86FF] to-[#E63946] text-white'
                  : 'bg-gray-100 text-gray-600 hover:bg-gray-200'
              }`}
            >
              🎯 Todas ({stats.total})
            </button>
            <button
              onClick={() => setSelectedFilter('available')}
              className={`px-4 py-2 rounded-lg text-sm font-semibold whitespace-nowrap transition-all ${
                selectedFilter === 'available'
                  ? 'bg-gradient-to-r from-[#3A86FF] to-[#E63946] text-white'
                  : 'bg-gray-100 text-gray-600 hover:bg-gray-200'
              }`}
            >
              ✨ Disponíveis ({stats.available})
            </button>
            <button
              onClick={() => setSelectedFilter('completed')}
              className={`px-4 py-2 rounded-lg text-sm font-semibold whitespace-nowrap transition-all ${
                selectedFilter === 'completed'
                  ? 'bg-gradient-to-r from-[#3A86FF] to-[#E63946] text-white'
                  : 'bg-gray-100 text-gray-600 hover:bg-gray-200'
              }`}
            >
              ✅ Completas ({stats.completed})
            </button>
          </div>
        </div>

        {/* Info Box */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="bg-gradient-to-r from-blue-50 to-purple-50 border-2 border-blue-300 rounded-2xl p-6 mb-8"
        >
          <div className="flex items-start gap-4">
            <div className="text-5xl">💡</div>
            <div className="flex-1">
              <h3 className="font-bold text-gray-800 mb-2">Como Funciona?</h3>
              <ul className="space-y-2 text-sm text-gray-700">
                <li className="flex items-start gap-2">
                  <Star className="w-4 h-4 text-yellow-500 mt-0.5 flex-shrink-0" />
                  <span>Cada missão tem uma história única e questões temáticas sobre o componente</span>
                </li>
                <li className="flex items-start gap-2">
                  <Star className="w-4 h-4 text-yellow-500 mt-0.5 flex-shrink-0" />
                  <span>Acerte todas as questões para desbloquear o componente e pontos</span>
                </li>
                <li className="flex items-start gap-2">
                  <Star className="w-4 h-4 text-yellow-500 mt-0.5 flex-shrink-0" />
                  <span>Use os componentes desbloqueados para construir e decorar sua casa</span>
                </li>
                <li className="flex items-start gap-2">
                  <Star className="w-4 h-4 text-yellow-500 mt-0.5 flex-shrink-0" />
                  <span>Novas missões aparecem todos os dias às 00h! ⏰</span>
                </li>
              </ul>
            </div>
          </div>
        </motion.div>

        {/* Grid de Missões */}
        {isLoading ? (
          <div className="flex flex-col items-center justify-center py-20">
            <motion.div
              animate={{ rotate: 360 }}
              transition={{ duration: 1, repeat: Infinity, ease: 'linear' }}
              className="text-6xl mb-4"
            >
              🏗️
            </motion.div>
            <p className="text-gray-600 text-lg">Carregando missões...</p>
          </div>
        ) : (
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-8">
            {filteredMissions.map((mission, index) => (
              <motion.div
                key={mission.id}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.1 }}
              >
                <MissionCard
                  mission={mission}
                  onClick={() => handleMissionClick(mission)}
                />
              </motion.div>
            ))}
          </div>
        )}

        {/* Empty State */}
        {filteredMissions.length === 0 && (
          <div className="text-center py-12">
            <div className="text-6xl mb-4">🤷</div>
            <p className="text-gray-600 text-lg">
              Nenhuma missão encontrada com esse filtro.
            </p>
          </div>
        )}
      </div>
    </div>
  );
}