import { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { ArrowLeft, Heart, Gift, TrendingUp, Users } from 'lucide-react';
import { Button } from '../../components/ui/button';
import { PapaiNoelSocial } from '../../components/PapaiNoelSocial';
import { MuralImpactoSocial } from '../../components/MuralImpactoSocial';
import { useModo } from '../../context/ModoContext';

interface PapaiNoelHubProps {
  navigate: (screen: string) => void;
}

export default function PapaiNoelHub({ navigate }: PapaiNoelHubProps) {
  const { getHomeScreen } = useModo();
  const voltarParaHome = () => navigate(getHomeScreen());
  const [showModal, setShowModal] = useState(false);
  const [activeTab, setActiveTab] = useState<'intro' | 'galeria' | 'ranking'>('intro');

  // Mock de ranking de doadores
  const topDoadores = [
    { nome: 'Maria Silva', total: 15000, doacoes: 12, anonimo: false },
    { nome: 'Doador Anônimo', total: 12000, doacoes: 8, anonimo: true },
    { nome: 'João Santos', total: 10000, doacoes: 15, anonimo: false },
    { nome: 'Empresa Tech Ltd', total: 8500, doacoes: 3, anonimo: false },
    { nome: 'Ana Costa', total: 7200, doacoes: 10, anonimo: false }
  ];

  const formatCurrency = (value: number) => {
    return new Intl.NumberFormat('pt-BR', {
      style: 'currency',
      currency: 'BRL',
      minimumFractionDigits: 0
    }).format(value);
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-red-900 via-green-900 to-red-900">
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
                ? 'bg-gradient-to-r from-red-500 to-pink-500 text-white' 
                : 'bg-white/10 border-white/20 text-white hover:bg-white/20'
              }
            >
              <Heart className="w-4 h-4 mr-2" />
              Sobre
            </Button>
            <Button
              onClick={() => setActiveTab('galeria')}
              variant={activeTab === 'galeria' ? 'default' : 'outline'}
              size="sm"
              className={activeTab === 'galeria' 
                ? 'bg-gradient-to-r from-green-500 to-emerald-500 text-white' 
                : 'bg-white/10 border-white/20 text-white hover:bg-white/20'
              }
            >
              <Gift className="w-4 h-4 mr-2" />
              Galeria de Impacto
            </Button>
            <Button
              onClick={() => setActiveTab('ranking')}
              variant={activeTab === 'ranking' ? 'default' : 'outline'}
              size="sm"
              className={activeTab === 'ranking' 
                ? 'bg-gradient-to-r from-yellow-500 to-orange-500 text-white' 
                : 'bg-white/10 border-white/20 text-white hover:bg-white/20'
              }
            >
              <TrendingUp className="w-4 h-4 mr-2" />
              Ranking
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
            {/* Hero */}
            <div className="bg-gradient-to-r from-red-600 via-green-600 to-red-600 rounded-3xl p-8 md:p-12 relative overflow-hidden mb-8">
              <div className="absolute inset-0 bg-[url('https://images.unsplash.com/photo-1734570983963-bcd387d45621?w=1200')] bg-cover bg-center opacity-10" />
              
              {/* Neve */}
              <div className="absolute inset-0">
                {[...Array(40)].map((_, i) => (
                  <motion.div
                    key={i}
                    className="absolute w-2 h-2 bg-white rounded-full"
                    initial={{ x: `${Math.random() * 100}%`, y: -20 }}
                    animate={{ y: '120vh' }}
                    transition={{
                      duration: 5 + Math.random() * 3,
                      repeat: Infinity,
                      delay: Math.random() * 3
                    }}
                  />
                ))}
              </div>

              <div className="relative z-10 text-center">
                <motion.div
                  initial={{ scale: 0 }}
                  animate={{ scale: 1 }}
                  transition={{ type: "spring", damping: 10 }}
                  className="text-9xl mb-6"
                >
                  🎅
                </motion.div>

                <h1 className="text-white mb-4">
                  Papai Noel Social
                </h1>
                <div className="bg-white/20 backdrop-blur-sm rounded-xl px-6 py-3 mb-4 inline-block border border-white/30">
                  <div className="text-white font-bold text-3xl mb-1">
                    PROJETO AMAI
                  </div>
                  <div className="text-white/90 text-lg">
                    Diretora: Vinilce
                  </div>
                </div>
                <p className="text-white/90 text-xl md:text-2xl mb-6 max-w-3xl mx-auto">
                  20% de toda receita da plataforma é destinada automaticamente para ajudar 
                  famílias carentes e pessoas em situação de vulnerabilidade
                </p>
                <p className="text-white/80 text-lg">
                  ❤️ Transparência Total • 🎁 Impacto Real • 📸 Prestação de Contas
                </p>
              </div>
            </div>

            {/* Missão */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.1 }}
                className="bg-white/5 backdrop-blur-lg rounded-2xl p-6 border border-white/10"
              >
                <div className="w-16 h-16 rounded-full bg-gradient-to-br from-red-500 to-pink-500 flex items-center justify-center mb-4 mx-auto">
                  <Heart className="w-8 h-8 text-white" />
                </div>
                <h3 className="text-white text-center mb-3">Nossa Missão</h3>
                <p className="text-white/70 text-sm text-center">
                  Transformar doações em alegria, levando presentes, alimentos e esperança 
                  para quem mais precisa.
                </p>
              </motion.div>

              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.2 }}
                className="bg-white/5 backdrop-blur-lg rounded-2xl p-6 border border-white/10"
              >
                <div className="w-16 h-16 rounded-full bg-gradient-to-br from-green-500 to-emerald-500 flex items-center justify-center mb-4 mx-auto">
                  <Gift className="w-8 h-8 text-white" />
                </div>
                <h3 className="text-white text-center mb-3">Transparência</h3>
                <p className="text-white/70 text-sm text-center">
                  Cada centavo é rastreado. Veja fotos, vídeos e relatórios detalhados de 
                  todas as entregas realizadas.
                </p>
              </motion.div>

              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.3 }}
                className="bg-white/5 backdrop-blur-lg rounded-2xl p-6 border border-white/10"
              >
                <div className="w-16 h-16 rounded-full bg-gradient-to-br from-blue-500 to-cyan-500 flex items-center justify-center mb-4 mx-auto">
                  <Users className="w-8 h-8 text-white" />
                </div>
                <h3 className="text-white text-center mb-3">Impacto Real</h3>
                <p className="text-white/70 text-sm text-center">
                  Já ajudamos centenas de famílias com cestas básicas, roupas, brinquedos 
                  e material escolar.
                </p>
              </motion.div>
            </div>

            {/* Como funciona o 20% */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.4 }}
              className="bg-gradient-to-r from-green-500/20 to-emerald-500/20 border-2 border-green-500/50 rounded-2xl p-8 mb-8"
            >
              <h2 className="text-white text-center mb-6">
                💚 Como funciona os 20% Automáticos
              </h2>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-6 text-center">
                <div>
                  <div className="text-4xl mb-2">💰</div>
                  <h4 className="text-white mb-2">1. Receita</h4>
                  <p className="text-white/70 text-sm">
                    Toda vez que a plataforma recebe pagamento (patrocínios, premium, investimentos)
                  </p>
                </div>
                <div>
                  <div className="text-4xl mb-2">🔄</div>
                  <h4 className="text-white mb-2">2. Separação</h4>
                  <p className="text-white/70 text-sm">
                    20% é automaticamente separado e vai para o fundo social
                  </p>
                </div>
                <div>
                  <div className="text-4xl mb-2">🎁</div>
                  <h4 className="text-white mb-2">3. Transformação</h4>
                  <p className="text-white/70 text-sm">
                    Dinheiro vira presentes e é entregue para famílias necessitadas
                  </p>
                </div>
              </div>
            </motion.div>

            {/* O que entregamos */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.5 }}
              className="bg-white/5 backdrop-blur-lg rounded-2xl p-8 border border-white/10 mb-8"
            >
              <h3 className="text-white text-center mb-6">
                🎁 O que entregamos
              </h3>
              <div className="grid grid-cols-2 md:grid-cols-5 gap-4">
                {[
                  { icon: '🍞', label: 'Cestas Básicas' },
                  { icon: '👕', label: 'Roupas' },
                  { icon: '🎮', label: 'Brinquedos' },
                  { icon: '📚', label: 'Material Escolar' },
                  { icon: '🧼', label: 'Higiene Pessoal' }
                ].map((item, i) => (
                  <div key={i} className="bg-white/10 rounded-xl p-4 text-center hover:bg-white/20 transition-all">
                    <div className="text-4xl mb-2">{item.icon}</div>
                    <div className="text-white text-sm">{item.label}</div>
                  </div>
                ))}
              </div>
            </motion.div>

            {/* CTA */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.6 }}
              className="bg-gradient-to-r from-red-500/20 to-pink-500/20 border border-red-500/30 rounded-2xl p-8 text-center"
            >
              <h3 className="text-white mb-4">
                Quer contribuir ainda mais?
              </h3>
              <p className="text-white/70 mb-6 max-w-2xl mx-auto">
                Além dos 20% automáticos, você pode fazer doações diretas e ver o impacto 
                em tempo real através da nossa galeria!
              </p>
              <Button
                onClick={() => setShowModal(true)}
                size="lg"
                className="bg-gradient-to-r from-red-500 to-pink-500 hover:from-red-600 hover:to-pink-600 text-white text-lg px-8 py-6"
              >
                <Heart className="w-6 h-6 mr-2" />
                Fazer uma Doação
              </Button>
            </motion.div>
          </motion.div>
        ) : activeTab === 'galeria' ? (
          <motion.div
            key="galeria"
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: -20 }}
          >
            <MuralImpactoSocial />
          </motion.div>
        ) : (
          <motion.div
            key="ranking"
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: -20 }}
            className="p-6 max-w-4xl mx-auto"
          >
            <div className="bg-white/5 backdrop-blur-lg rounded-2xl p-8 border border-white/10">
              <h2 className="text-white text-center mb-8">
                🏆 Hall da Generosidade
              </h2>

              <div className="space-y-4">
                {topDoadores.map((doador, index) => (
                  <motion.div
                    key={index}
                    initial={{ opacity: 0, x: -20 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: index * 0.1 }}
                    className={`bg-white/10 rounded-xl p-6 border-2 ${
                      index === 0 ? 'border-yellow-500' :
                      index === 1 ? 'border-gray-400' :
                      index === 2 ? 'border-orange-600' :
                      'border-white/20'
                    }`}
                  >
                    <div className="flex items-center gap-4">
                      <div className={`w-16 h-16 rounded-full flex items-center justify-center text-2xl ${
                        index === 0 ? 'bg-yellow-500 text-white' :
                        index === 1 ? 'bg-gray-400 text-white' :
                        index === 2 ? 'bg-orange-600 text-white' :
                        'bg-white/10 text-white'
                      }`}>
                        {index === 0 ? '🥇' :
                         index === 1 ? '🥈' :
                         index === 2 ? '🥉' :
                         `#${index + 1}`}
                      </div>
                      <div className="flex-1">
                        <div className="flex items-center gap-2 mb-1">
                          <h4 className="text-white">{doador.nome}</h4>
                          {doador.anonimo && <span className="text-xs bg-purple-500/30 text-purple-300 px-2 py-1 rounded">Anônimo</span>}
                        </div>
                        <div className="text-white/60 text-sm">
                          {doador.doacoes} doações realizadas
                        </div>
                      </div>
                      <div className="text-right">
                        <div className="text-green-400 font-bold text-xl">
                          {formatCurrency(doador.total)}
                        </div>
                        <div className="text-white/60 text-xs">Total doado</div>
                      </div>
                    </div>
                  </motion.div>
                ))}
              </div>

              <div className="mt-8 text-center">
                <Button
                  onClick={() => setShowModal(true)}
                  className="bg-gradient-to-r from-red-500 to-pink-500 hover:from-red-600 hover:to-pink-600 text-white"
                >
                  <Heart className="w-4 h-4 mr-2" />
                  Entrar para o Ranking
                </Button>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Modal de Doação */}
      <AnimatePresence>
        {showModal && <PapaiNoelSocial onClose={() => setShowModal(false)} />}
      </AnimatePresence>
    </div>
  );
}