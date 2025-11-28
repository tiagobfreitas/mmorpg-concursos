import { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { ArrowLeft, Lightbulb, Users, TrendingUp, Building2 } from 'lucide-react';
import { Button } from '../../components/ui/button';
import { AlbertEinstein } from '../../components/AlbertEinstein';
import { MuralInvestidores } from '../../components/MuralInvestidores';
import { MuralPatrocinadores } from '../../components/MuralPatrocinadores';
import { useModo } from '../../context/ModoContext';

interface AlbertEinsteinHubProps {
  navigate: (screen: string) => void;
}

export default function AlbertEinsteinHub({ navigate }: AlbertEinsteinHubProps) {
  const { getHomeScreen } = useModo();
  const voltarParaHome = () => navigate(getHomeScreen());
  const [showAlbert, setShowAlbert] = useState(false);
  const [activeTab, setActiveTab] = useState<'intro' | 'mural' | 'patrocinadores'>('intro');

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-900 via-purple-900 to-slate-900">
      {/* Header */}
      <div className="p-4 md:p-6">
        <div className="flex items-center justify-between max-w-7xl mx-auto">
          <Button
            onClick={voltarParaHome}
            variant="outline"
            size="sm"
            className="bg-white/10 border-white/20 text-white hover:bg-white/20"
          >
            <ArrowLeft className="w-4 h-4 mr-2" />
            Voltar ao Hall
          </Button>

          <div className="flex gap-2">
            <Button
              onClick={() => setActiveTab('intro')}
              variant={activeTab === 'intro' ? 'default' : 'outline'}
              size="sm"
              className={activeTab === 'intro' 
                ? 'bg-gradient-to-r from-yellow-500 to-orange-500 text-white' 
                : 'bg-white/10 border-white/20 text-white hover:bg-white/20'
              }
            >
              <Lightbulb className="w-4 h-4 mr-2" />
              Apresentar Ideia
            </Button>
            <Button
              onClick={() => setActiveTab('mural')}
              variant={activeTab === 'mural' ? 'default' : 'outline'}
              size="sm"
              className={activeTab === 'mural' 
                ? 'bg-gradient-to-r from-purple-500 to-blue-500 text-white' 
                : 'bg-white/10 border-white/20 text-white hover:bg-white/20'
              }
            >
              <Users className="w-4 h-4 mr-2" />
              Mural de Investidores
            </Button>
            <Button
              onClick={() => setActiveTab('patrocinadores')}
              variant={activeTab === 'patrocinadores' ? 'default' : 'outline'}
              size="sm"
              className={activeTab === 'patrocinadores' 
                ? 'bg-gradient-to-r from-blue-500 to-cyan-500 text-white' 
                : 'bg-white/10 border-white/20 text-white hover:bg-white/20'
              }
            >
              <Building2 className="w-4 h-4 mr-2" />
              Mural de Patrocinadores
            </Button>
          </div>
        </div>
      </div>

      {/* Content */}
      <AnimatePresence mode="wait">
        {activeTab === 'intro' ? (
          <motion.div
            key="intro"
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: 20 }}
            className="p-6 max-w-7xl mx-auto"
          >
            {/* Hero Section */}
            <div className="bg-gradient-to-r from-purple-600 via-pink-600 to-red-600 rounded-3xl p-8 md:p-12 relative overflow-hidden mb-8">
              <div className="absolute inset-0 bg-[url('https://images.unsplash.com/photo-1758685848783-90477ba42678?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxhbGJlcnQlMjBlaW5zdGVpbiUyMHNjaWVudGlzdCUyMG1lbnRvcnxlbnwxfHx8fDE3NjM5NjE1ODd8MA&ixlib=rb-4.1.0&q=80&w=1080')] bg-cover bg-center opacity-10" />
              
              {/* Particles */}
              <div className="absolute inset-0">
                {[...Array(30)].map((_, i) => (
                  <motion.div
                    key={i}
                    className="absolute w-2 h-2 bg-yellow-400 rounded-full"
                    initial={{ 
                      x: Math.random() * 100 + '%', 
                      y: Math.random() * 100 + '%',
                      scale: 0 
                    }}
                    animate={{ 
                      scale: [0, 1, 0],
                      opacity: [0, 1, 0]
                    }}
                    transition={{
                      duration: 3,
                      repeat: Infinity,
                      delay: Math.random() * 2
                    }}
                  />
                ))}
              </div>

              <div className="relative z-10 text-center">
                <motion.div
                  initial={{ scale: 0 }}
                  animate={{ scale: 1 }}
                  transition={{ type: "spring", damping: 10 }}
                  className="w-32 h-32 rounded-full bg-gradient-to-br from-yellow-400 to-orange-500 flex items-center justify-center mx-auto mb-6 shadow-2xl"
                >
                  <Lightbulb className="w-16 h-16 text-white" />
                </motion.div>

                <h1 className="text-white mb-4">
                  Albert Einstein
                </h1>
                <p className="text-white/90 text-xl md:text-2xl mb-2">
                  Mentor de Negócios & Inovação
                </p>
                <p className="text-white/70 max-w-2xl mx-auto">
                  "A imaginação é mais importante que o conhecimento. O conhecimento é limitado, 
                  mas a imaginação abraça o mundo inteiro."
                </p>
              </div>
            </div>

            {/* Features Grid */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.1 }}
                className="bg-white/5 backdrop-blur-lg rounded-2xl p-6 border border-white/10 hover:border-purple-500/50 transition-all"
              >
                <div className="w-16 h-16 rounded-full bg-gradient-to-br from-blue-500 to-purple-500 flex items-center justify-center mb-4 shadow-xl">
                  <Lightbulb className="w-8 h-8 text-white" />
                </div>
                <h3 className="text-white mb-2">1. Apresente sua Ideia</h3>
                <p className="text-white/70 text-sm">
                  Conte-nos sobre seu projeto de negócio. Descreva sua visão, público-alvo e 
                  diferenciais.
                </p>
              </motion.div>

              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.2 }}
                className="bg-white/5 backdrop-blur-lg rounded-2xl p-6 border border-white/10 hover:border-purple-500/50 transition-all"
              >
                <div className="w-16 h-16 rounded-full bg-gradient-to-br from-purple-500 to-pink-500 flex items-center justify-center mb-4 shadow-xl">
                  <Users className="w-8 h-8 text-white" />
                </div>
                <h3 className="text-white mb-2">2. Entre no Mural</h3>
                <p className="text-white/70 text-sm">
                  Sua ideia será exibida no Mural de Investidores, onde poderá ser vista por 
                  empreendedores e investidores.
                </p>
              </motion.div>

              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.3 }}
                className="bg-white/5 backdrop-blur-lg rounded-2xl p-6 border border-white/10 hover:border-purple-500/50 transition-all"
              >
                <div className="w-16 h-16 rounded-full bg-gradient-to-br from-green-500 to-emerald-500 flex items-center justify-center mb-4 shadow-xl">
                  <TrendingUp className="w-8 h-8 text-white" />
                </div>
                <h3 className="text-white mb-2">3. Receba Investimento</h3>
                <p className="text-white/70 text-sm">
                  Investidores interessados podem entrar em contato e financiar seu projeto, 
                  transformando sua ideia em realidade.
                </p>
              </motion.div>
            </div>

            {/* CTA */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.4 }}
              className="bg-gradient-to-r from-yellow-500/20 to-orange-500/20 border border-yellow-500/30 rounded-2xl p-8 text-center"
            >
              <h3 className="text-white mb-4">
                Pronto para transformar sua ideia em negócio?
              </h3>
              <p className="text-white/70 mb-6 max-w-2xl mx-auto">
                Não importa se você está começando agora ou já tem experiência. 
                O importante é dar o primeiro passo!
              </p>
              <Button
                onClick={() => setShowAlbert(true)}
                size="lg"
                className="bg-gradient-to-r from-yellow-500 to-orange-500 hover:from-yellow-600 hover:to-orange-600 text-white text-lg px-8 py-6"
              >
                <Lightbulb className="w-6 h-6 mr-2" />
                Apresentar Minha Ideia
              </Button>
            </motion.div>

            {/* Success Stories */}
            <div className="mt-12">
              <h3 className="text-white text-center mb-8">
                💫 Ideias que se tornaram realidade
              </h3>
              
              <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                {[
                  {
                    name: 'App de Delivery Saudável',
                    category: '🍔',
                    investment: 'R$ 50.000',
                    investor: 'Venture Capital BR'
                  },
                  {
                    name: 'Plataforma de Aulas Online',
                    category: '📚',
                    investment: 'R$ 100.000',
                    investor: 'Inovação Investimentos'
                  },
                  {
                    name: 'E-commerce de Moda Sustentável',
                    category: '🌱',
                    investment: 'R$ 75.000',
                    investor: 'StartUp Angels'
                  }
                ].map((story, index) => (
                  <motion.div
                    key={index}
                    initial={{ opacity: 0, scale: 0.9 }}
                    animate={{ opacity: 1, scale: 1 }}
                    transition={{ delay: 0.5 + index * 0.1 }}
                    className="bg-white/5 backdrop-blur-lg rounded-xl p-6 border border-green-500/30"
                  >
                    <div className="flex items-center gap-3 mb-3">
                      <span className="text-3xl">{story.category}</span>
                      <div className="flex-1">
                        <h4 className="text-white text-sm">{story.name}</h4>
                        <p className="text-green-400 text-xs">✅ Financiado</p>
                      </div>
                    </div>
                    <div className="bg-green-500/20 rounded-lg p-3">
                      <p className="text-white text-sm mb-1">💰 {story.investment}</p>
                      <p className="text-white/60 text-xs">{story.investor}</p>
                    </div>
                  </motion.div>
                ))}
              </div>
            </div>
          </motion.div>
        ) : activeTab === 'mural' ? (
          <motion.div
            key="mural"
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: -20 }}
          >
            <MuralInvestidores />
          </motion.div>
        ) : (
          <motion.div
            key="patrocinadores"
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: -20 }}
          >
            <MuralPatrocinadores />
          </motion.div>
        )}
      </AnimatePresence>

      {/* Albert Einstein Modal */}
      <AnimatePresence>
        {showAlbert && <AlbertEinstein onClose={() => setShowAlbert(false)} />}
      </AnimatePresence>
    </div>
  );
}