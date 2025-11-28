import { motion } from 'motion/react';
import { 
  Trophy, 
  Target, 
  Award, 
  Star,
  ArrowLeft,
  Zap,
  Gift,
  Medal
} from 'lucide-react';
import { Button } from '../../components/ui/button';
import { Card } from '../../components/ui/card';
import { Badge } from '../../components/ui/badge';
import { useModo } from '../../context/ModoContext';

interface HubMissoesProps {
  navigate: (screen: string, data?: any) => void;
}

const opcoes = [
  {
    id: 'missoes-diarias',
    titulo: '⭐ Missões Diárias',
    descricao: 'Complete desafios todos os dias',
    icon: Star,
    cor: 'from-yellow-500 to-orange-700',
    destino: 'missoes',
    recompensa: '100 moedas/dia'
  },
  {
    id: 'conquistas',
    titulo: '🏆 Conquistas',
    descricao: 'Desbloqueie troféus especiais',
    icon: Trophy,
    cor: 'from-purple-500 to-purple-700',
    destino: 'conquistas',
    recompensa: 'Troféus únicos'
  },
  {
    id: 'metas-semanais',
    titulo: '🎯 Metas Semanais',
    descricao: 'Objetivos de longo prazo',
    icon: Target,
    cor: 'from-blue-500 to-blue-700',
    destino: 'metas-semanais',
    recompensa: '500 moedas'
  },
  {
    id: 'desafios-especiais',
    titulo: '⚡ Desafios Especiais',
    descricao: 'Eventos limitados por tempo',
    icon: Zap,
    cor: 'from-red-500 to-red-700',
    destino: 'desafios-especiais',
    recompensa: 'Itens exclusivos'
  }
];

const missoesAtivas = [
  {
    id: 1,
    titulo: 'Responda 10 questões',
    progresso: 7,
    total: 10,
    recompensa: 50,
    tipo: 'diaria'
  },
  {
    id: 2,
    titulo: 'Estude por 30 minutos',
    progresso: 15,
    total: 30,
    recompensa: 30,
    tipo: 'diaria'
  },
  {
    id: 3,
    titulo: 'Complete um simulado',
    progresso: 0,
    total: 1,
    recompensa: 100,
    tipo: 'diaria'
  }
];

export default function HubMissoes({ navigate }: HubMissoesProps) {
  const { getHomeScreen } = useModo();
  const voltarParaHome = () => navigate(getHomeScreen());

  return (
    <div className="min-h-screen bg-gradient-to-br from-orange-50 via-yellow-50 to-amber-50">
      {/* Header */}
      <div className="bg-gradient-to-r from-orange-600 to-yellow-600 text-white shadow-xl">
        <div className="max-w-7xl mx-auto px-4 py-6">
          <div className="flex items-center justify-between">
            <Button
              onClick={voltarParaHome}
              variant="outline"
              size="sm"
              className="bg-white/20 border-white/30 text-white hover:bg-white/30"
            >
              <ArrowLeft className="w-4 h-4 mr-2" />
              Voltar à Vila
            </Button>
            <div className="text-center">
              <h1 className="text-3xl md:text-4xl font-bold flex items-center justify-center gap-3">
                <Trophy className="w-8 h-8" />
                Castelo de Missões
              </h1>
              <p className="text-yellow-100 mt-1">
                Complete desafios e ganhe recompensas
              </p>
            </div>
            <div className="w-24" />
          </div>
        </div>
      </div>

      {/* Conteúdo */}
      <div className="max-w-7xl mx-auto px-4 py-8">
        {/* Progresso Diário */}
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          className="bg-gradient-to-r from-yellow-500 to-orange-500 text-white rounded-2xl p-6 mb-8 shadow-lg"
        >
          <div className="flex items-center justify-between mb-4">
            <h2 className="text-2xl font-bold flex items-center gap-2">
              <Star className="w-6 h-6" />
              Progresso de Hoje
            </h2>
            <Badge className="bg-white text-orange-600 text-lg px-4 py-2">
              7/10 Missões
            </Badge>
          </div>
          <div className="bg-white/20 rounded-full h-4 mb-2 overflow-hidden">
            <motion.div
              initial={{ width: 0 }}
              animate={{ width: '70%' }}
              transition={{ duration: 1, delay: 0.5 }}
              className="h-full bg-white rounded-full"
            />
          </div>
          <p className="text-yellow-50 text-sm">
            Continue assim! Você está a 3 missões de completar todas as tarefas diárias! 🎉
          </p>
        </motion.div>

        {/* Missões Ativas Hoje */}
        <div className="mb-8">
          <h3 className="text-2xl font-bold text-slate-800 mb-4 flex items-center gap-2">
            <Zap className="w-6 h-6 text-orange-600" />
            Missões de Hoje
          </h3>
          <div className="grid md:grid-cols-3 gap-4">
            {missoesAtivas.map((missao, index) => (
              <motion.div
                key={missao.id}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.1 }}
              >
                <Card className="p-4 bg-white hover:shadow-lg transition-shadow">
                  <div className="flex items-start justify-between mb-3">
                    <h4 className="font-bold text-slate-800">{missao.titulo}</h4>
                    <Badge className="bg-yellow-500 text-white">
                      +{missao.recompensa} 💰
                    </Badge>
                  </div>
                  <div className="space-y-2">
                    <div className="flex justify-between text-sm text-slate-600">
                      <span>Progresso</span>
                      <span className="font-bold">{missao.progresso}/{missao.total}</span>
                    </div>
                    <div className="bg-slate-200 rounded-full h-2 overflow-hidden">
                      <motion.div
                        initial={{ width: 0 }}
                        animate={{ width: `${(missao.progresso / missao.total) * 100}%` }}
                        transition={{ duration: 0.8, delay: 0.2 + index * 0.1 }}
                        className="h-full bg-gradient-to-r from-orange-500 to-yellow-500 rounded-full"
                      />
                    </div>
                  </div>
                  {missao.progresso === missao.total && (
                    <Button className="w-full mt-3 bg-green-600 hover:bg-green-700">
                      <Gift className="w-4 h-4 mr-2" />
                      Coletar Recompensa
                    </Button>
                  )}
                </Card>
              </motion.div>
            ))}
          </div>
        </div>

        {/* Grid de Tipos de Missões */}
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
          {opcoes.map((opcao, index) => (
            <motion.div
              key={opcao.id}
              initial={{ opacity: 0, scale: 0.8 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ delay: 0.3 + index * 0.1 }}
              whileHover={{ scale: 1.05, y: -5 }}
              onClick={() => navigate(opcao.destino)}
              className="cursor-pointer"
            >
              <Card className="h-full p-6 bg-white hover:shadow-2xl transition-all border-2 border-transparent hover:border-orange-300">
                <div className={`w-16 h-16 mx-auto mb-4 rounded-2xl bg-gradient-to-br ${opcao.cor} flex items-center justify-center shadow-lg`}>
                  <opcao.icon className="w-8 h-8 text-white" />
                </div>
                <h3 className="font-bold text-lg text-slate-800 text-center mb-2">
                  {opcao.titulo}
                </h3>
                <p className="text-sm text-slate-600 text-center mb-3">
                  {opcao.descricao}
                </p>
                <div className="text-center">
                  <Badge className="bg-slate-100 text-slate-700">
                    {opcao.recompensa}
                  </Badge>
                </div>
              </Card>
            </motion.div>
          ))}
        </div>

        {/* Ranking de Conquistas */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.7 }}
          className="bg-white rounded-2xl p-6 shadow-lg"
        >
          <h3 className="text-2xl font-bold text-slate-800 mb-4 flex items-center gap-2">
            <Medal className="w-6 h-6 text-yellow-600" />
            Suas Conquistas
          </h3>
          <div className="grid grid-cols-2 md:grid-cols-5 gap-4">
            {[
              { emoji: '🔥', nome: 'Sequência 7 dias', desbloqueado: true },
              { emoji: '⚡', nome: '100 questões', desbloqueado: true },
              { emoji: '🎯', nome: '10 simulados', desbloqueado: true },
              { emoji: '📚', nome: 'Todas matérias', desbloqueado: false },
              { emoji: '👑', nome: 'Nível 50', desbloqueado: false },
            ].map((conquista, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, scale: 0 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ delay: 0.9 + index * 0.1 }}
                className={`text-center p-4 rounded-xl ${
                  conquista.desbloqueado 
                    ? 'bg-gradient-to-br from-yellow-400 to-orange-400' 
                    : 'bg-slate-100 opacity-50'
                }`}
              >
                <div className={`text-4xl mb-2 ${!conquista.desbloqueado && 'grayscale'}`}>
                  {conquista.emoji}
                </div>
                <p className={`text-xs font-medium ${
                  conquista.desbloqueado ? 'text-white' : 'text-slate-600'
                }`}>
                  {conquista.nome}
                </p>
              </motion.div>
            ))}
          </div>
        </motion.div>

        {/* Sistema de Recompensas */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1 }}
          className="mt-8 bg-gradient-to-r from-purple-500 to-pink-500 text-white rounded-2xl p-6 shadow-lg"
        >
          <div className="flex items-start gap-4">
            <div className="text-4xl">🎁</div>
            <div>
              <h3 className="font-bold text-2xl mb-2">
                Sistema de Recompensas
              </h3>
              <p className="text-purple-50 mb-4">
                Complete missões e conquistas para ganhar moedas, itens exclusivos e desbloqueios especiais! 
                Quanto mais você estuda, mais você ganha!
              </p>
              <div className="grid grid-cols-3 gap-3">
                <div className="bg-white/20 rounded-lg p-3 text-center">
                  <p className="text-2xl font-bold">5.420</p>
                  <p className="text-xs text-purple-100">Moedas Ganhas</p>
                </div>
                <div className="bg-white/20 rounded-lg p-3 text-center">
                  <p className="text-2xl font-bold">87</p>
                  <p className="text-xs text-purple-100">Missões Completas</p>
                </div>
                <div className="bg-white/20 rounded-lg p-3 text-center">
                  <p className="text-2xl font-bold">23</p>
                  <p className="text-xs text-purple-100">Conquistas</p>
                </div>
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </div>
  );
}
