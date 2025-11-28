import { useState } from 'react';
import { motion } from 'motion/react';
import { 
  BookOpen, 
  Target, 
  Users, 
  Home as HomeIcon, 
  Sparkles, 
  Heart,
  Trophy,
  UserCircle,
  Gamepad2,
  GraduationCap,
  ArrowLeft,
  Info
} from 'lucide-react';
import { Button } from '../../components/ui/button';
import { Badge } from '../../components/ui/badge';
import { useModo } from '../../context/ModoContext';

interface VilaNinjaProps {
  navigate: (screen: string, data?: any) => void;
  userName: string;
}

// Definição dos castelos/edifícios
const castelos = [
  {
    id: 'estudos',
    nome: '📚 Castelo de Estudos',
    descricao: 'Matérias, Questões e Simulados',
    icon: BookOpen,
    cor: 'from-blue-500 to-blue-700',
    destino: 'hub-estudos',
    posicao: { x: 20, y: 30 }
  },
  {
    id: 'concursos',
    nome: '🎯 Castelo dos Concursos',
    descricao: 'PM-RJ, CBM-RJ, INSS, Alfabetização',
    icon: Target,
    cor: 'from-red-500 to-red-700',
    destino: 'hub-concursos',
    posicao: { x: 70, y: 25 }
  },
  {
    id: 'social',
    nome: '👥 Castelo Social',
    descricao: 'Comunidade e Grupos',
    icon: Users,
    cor: 'from-green-500 to-green-700',
    destino: 'comunidade',
    posicao: { x: 45, y: 45 }
  },
  {
    id: 'avatar',
    nome: '🏠 Castelo do Avatar',
    descricao: 'Minha Casa e Personalização',
    icon: HomeIcon,
    cor: 'from-purple-500 to-purple-700',
    destino: 'hub-avatar',
    posicao: { x: 15, y: 60 }
  },
  {
    id: 'einstein',
    nome: '⚡ Castelo Einstein',
    descricao: 'Incubadora e Negócios',
    icon: Sparkles,
    cor: 'from-yellow-500 to-yellow-700',
    destino: 'albert-einstein',
    posicao: { x: 75, y: 60 }
  },
  {
    id: 'social-impact',
    nome: '❤️ Castelo do Bem',
    descricao: 'Papai Noel Social e ONGs',
    icon: Heart,
    cor: 'from-pink-500 to-pink-700',
    destino: 'papai-noel',
    posicao: { x: 50, y: 75 }
  },
  {
    id: 'missoes',
    nome: '🏆 Castelo de Missões',
    descricao: 'Missões Diárias e Conquistas',
    icon: Trophy,
    cor: 'from-orange-500 to-orange-700',
    destino: 'hub-missoes',
    posicao: { x: 30, y: 15 }
  },
  {
    id: 'mentores',
    nome: '🧙 Castelo dos Mentores',
    descricao: 'Anjo da Guarda, Dra. Sofia, Sensei',
    icon: UserCircle,
    cor: 'from-indigo-500 to-indigo-700',
    destino: 'hub-mentores',
    posicao: { x: 60, y: 15 }
  }
];

export default function VilaNinja({ navigate, userName }: VilaNinjaProps) {
  const { getHomeScreen } = useModo();
  const [modoEstudo, setModoEstudo] = useState<'jogando' | 'normal' | null>(null);
  const [showInfo, setShowInfo] = useState(false);

  const voltarParaHome = () => navigate(getHomeScreen());

  // Se ainda não escolheu o modo, mostrar seleção
  if (!modoEstudo) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-slate-900 via-purple-900 to-slate-900 flex items-center justify-center p-4 relative overflow-hidden">
        {/* ESTRELAS ANIMADAS - EFEITO DIMENSÃO */}
        <div className="absolute inset-0">
          {[...Array(100)].map((_, i) => (
            <motion.div
              key={i}
              className="absolute bg-white rounded-full"
              style={{
                width: Math.random() * 3 + 1 + 'px',
                height: Math.random() * 3 + 1 + 'px',
                top: Math.random() * 100 + '%',
                left: Math.random() * 100 + '%',
                boxShadow: '0 0 10px rgba(255,255,255,0.8)'
              }}
              animate={{
                opacity: [0.2, 1, 0.2],
                scale: [1, 1.5, 1]
              }}
              transition={{
                duration: Math.random() * 3 + 2,
                repeat: Infinity,
                delay: Math.random() * 2
              }}
            />
          ))}
        </div>

        {/* PARTÍCULAS FLUTUANTES */}
        <div className="absolute inset-0">
          {[...Array(20)].map((_, i) => (
            <motion.div
              key={`particle-${i}`}
              className="absolute w-2 h-2 bg-purple-400 rounded-full blur-sm"
              style={{
                top: Math.random() * 100 + '%',
                left: Math.random() * 100 + '%',
              }}
              animate={{
                y: [0, -100, 0],
                x: [0, Math.random() * 50 - 25, 0],
                opacity: [0, 1, 0]
              }}
              transition={{
                duration: Math.random() * 5 + 5,
                repeat: Infinity,
                delay: Math.random() * 3
              }}
            />
          ))}
        </div>

        {/* NEBULOSA DE FUNDO */}
        <div className="absolute inset-0 bg-gradient-radial from-purple-500/20 via-transparent to-transparent" />
        
        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          className="max-w-4xl w-full relative z-10"
        >
          <div className="text-center mb-8">
            <h1 className="text-4xl md:text-5xl font-bold text-white mb-4">
              🏰 Bem-vindo à Vila Ninja!
            </h1>
            <p className="text-xl text-purple-200">
              Olá, {userName}! Escolha seu modo de aprendizado:
            </p>
          </div>

          <div className="grid md:grid-cols-2 gap-6">
            {/* Modo Aprender Jogando */}
            <motion.div
              whileHover={{ scale: 1.05, y: -10 }}
              whileTap={{ scale: 0.95 }}
              onClick={() => setModoEstudo('jogando')}
              className="cursor-pointer"
            >
              <div className="bg-gradient-to-br from-purple-600 to-pink-600 rounded-3xl p-8 shadow-2xl border-4 border-yellow-400 relative overflow-hidden">
                <div className="absolute top-0 right-0 w-32 h-32 bg-yellow-400/20 rounded-full -mr-16 -mt-16" />
                <div className="relative z-10">
                  <div className="flex items-center justify-center mb-6">
                    <Gamepad2 className="w-20 h-20 text-white" />
                  </div>
                  <h2 className="text-3xl font-bold text-white mb-4 text-center">
                    🎮 Aprender Jogando
                  </h2>
                  <p className="text-white/90 text-center mb-6">
                    Modo completo com personagens, missões, avatares, conquistas e toda a experiência imersiva!
                  </p>
                  <div className="space-y-2">
                    <div className="flex items-center text-white/90">
                      <span className="mr-2">✨</span>
                      <span>Personagens interativos</span>
                    </div>
                    <div className="flex items-center text-white/90">
                      <span className="mr-2">🏆</span>
                      <span>Missões e recompensas</span>
                    </div>
                    <div className="flex items-center text-white/90">
                      <span className="mr-2">🎭</span>
                      <span>Avatares e customização</span>
                    </div>
                    <div className="flex items-center text-white/90">
                      <span className="mr-2">🏠</span>
                      <span>Construa sua casa</span>
                    </div>
                  </div>
                  <div className="mt-6 text-center">
                    <Badge className="bg-yellow-400 text-purple-900 text-lg px-4 py-2">
                      Recomendado para jovens
                    </Badge>
                  </div>
                </div>
              </div>
            </motion.div>

            {/* Modo Aprender Normal */}
            <motion.div
              whileHover={{ scale: 1.05, y: -10 }}
              whileTap={{ scale: 0.95 }}
              onClick={() => setModoEstudo('normal')}
              className="cursor-pointer"
            >
              <div className="bg-gradient-to-br from-blue-600 to-cyan-600 rounded-3xl p-8 shadow-2xl border-4 border-green-400 relative overflow-hidden">
                <div className="absolute top-0 right-0 w-32 h-32 bg-green-400/20 rounded-full -mr-16 -mt-16" />
                <div className="relative z-10">
                  <div className="flex items-center justify-center mb-6">
                    <GraduationCap className="w-20 h-20 text-white" />
                  </div>
                  <h2 className="text-3xl font-bold text-white mb-4 text-center">
                    📖 Aprender Normal
                  </h2>
                  <p className="text-white/90 text-center mb-6">
                    Modo focado e direto, sem distrações. Ideal para quem quer concentração máxima nos estudos!
                  </p>
                  <div className="space-y-2">
                    <div className="flex items-center text-white/90">
                      <span className="mr-2">🎯</span>
                      <span>Foco total nos estudos</span>
                    </div>
                    <div className="flex items-center text-white/90">
                      <span className="mr-2">📚</span>
                      <span>Interface limpa</span>
                    </div>
                    <div className="flex items-center text-white/90">
                      <span className="mr-2">⚡</span>
                      <span>Acesso direto ao conteúdo</span>
                    </div>
                    <div className="flex items-center text-white/90">
                      <span className="mr-2">📊</span>
                      <span>Estatísticas detalhadas</span>
                    </div>
                  </div>
                  <div className="mt-6 text-center">
                    <Badge className="bg-green-400 text-blue-900 text-lg px-4 py-2">
                      Recomendado para adultos
                    </Badge>
                  </div>
                </div>
              </div>
            </motion.div>
          </div>

          <div className="text-center mt-8">
            <p className="text-purple-200 text-sm">
              💡 Você pode alternar entre os modos a qualquer momento nas configurações
            </p>
          </div>
        </motion.div>
      </div>
    );
  }

  // Renderizar vila baseado no modo escolhido
  if (modoEstudo === 'normal') {
    // Modo Normal - Interface limpa e direta
    return (
      <div className="min-h-screen bg-gradient-to-br from-slate-100 to-blue-50">
        {/* Header */}
        <div className="bg-white border-b shadow-sm sticky top-0 z-50">
          <div className="max-w-7xl mx-auto px-4 py-4">
            <div className="flex items-center justify-between">
              <Button
                onClick={voltarParaHome}
                variant="outline"
                size="sm"
              >
                <ArrowLeft className="w-4 h-4 mr-2" />
                Voltar
              </Button>
              <div className="text-center">
                <h1 className="text-2xl font-bold text-slate-800">
                  📚 Área de Estudos
                </h1>
                <p className="text-sm text-slate-600">Olá, {userName}</p>
              </div>
              <Button
                onClick={() => setModoEstudo(null)}
                variant="outline"
                size="sm"
              >
                <Gamepad2 className="w-4 h-4 mr-2" />
                Modo Jogando
              </Button>
            </div>
          </div>
        </div>

        {/* Grid de Acesso Rápido */}
        <div className="max-w-7xl mx-auto px-4 py-8">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            {castelos.map((castelo, index) => (
              <motion.div
                key={castelo.id}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.1 }}
                whileHover={{ scale: 1.05 }}
                onClick={() => navigate(castelo.destino)}
                className="cursor-pointer"
              >
                <div className="bg-white rounded-xl p-6 shadow-md hover:shadow-xl transition-shadow border-2 border-slate-200">
                  <div className={`w-16 h-16 mx-auto mb-4 rounded-full bg-gradient-to-br ${castelo.cor} flex items-center justify-center`}>
                    <castelo.icon className="w-8 h-8 text-white" />
                  </div>
                  <h3 className="font-bold text-slate-800 text-center mb-2">
                    {castelo.nome}
                  </h3>
                  <p className="text-xs text-slate-600 text-center">
                    {castelo.descricao}
                  </p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    );
  }

  // Modo Jogando - Experiência completa tipo Clash of Clans
  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 via-blue-50 to-purple-50">
      {/* Header Profissional */}
      <div className="bg-white border-b shadow-sm sticky top-0 z-50">
        <div className="max-w-7xl mx-auto px-6 py-4">
          <div className="flex items-center justify-between">
            <Button
              onClick={voltarParaHome}
              variant="outline"
              size="lg"
            >
              <ArrowLeft className="w-5 h-5 mr-2" />
              Voltar
            </Button>

            <div className="text-center">
              <h1 className="text-3xl font-bold text-slate-800">
                🏰 Vila Ninja - Hub Principal
              </h1>
              <p className="text-slate-600">
                Olá, {userName}! Escolha uma área para começar
              </p>
            </div>

            <Button
              onClick={() => setModoEstudo(null)}
              variant="outline"
              size="lg"
            >
              <GraduationCap className="w-5 h-5 mr-2" />
              Trocar Modo
            </Button>
          </div>
        </div>
      </div>

      {/* Grid Profissional de Cards */}
      <div className="max-w-7xl mx-auto px-6 py-12">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {castelos.map((castelo, index) => (
            <motion.div
              key={castelo.id}
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.1, duration: 0.5 }}
              whileHover={{ y: -8, transition: { duration: 0.2 } }}
              onClick={() => navigate(castelo.destino)}
              className="cursor-pointer"
            >
              <div className="bg-white rounded-2xl shadow-lg hover:shadow-2xl transition-all duration-300 border-2 border-slate-200 hover:border-slate-300 overflow-hidden h-full">
                {/* Header Colorido */}
                <div className={`bg-gradient-to-r ${castelo.cor} p-6 relative overflow-hidden`}>
                  <div className="absolute top-0 right-0 w-32 h-32 bg-white/10 rounded-full -mr-16 -mt-16" />
                  <div className="absolute bottom-0 left-0 w-24 h-24 bg-black/10 rounded-full -ml-12 -mb-12" />
                  
                  <div className="relative z-10 text-center">
                    <div className="inline-flex items-center justify-center w-20 h-20 bg-white/20 backdrop-blur rounded-2xl mb-4 border-2 border-white/30">
                      <castelo.icon className="w-10 h-10 text-white drop-shadow-lg" />
                    </div>
                    <h3 className="text-2xl font-bold text-white drop-shadow-md">
                      {castelo.nome}
                    </h3>
                  </div>
                </div>

                {/* Conteúdo */}
                <div className="p-6">
                  <p className="text-slate-700 text-center mb-6 leading-relaxed">
                    {castelo.descricao}
                  </p>

                  {/* Botão de Ação */}
                  <div className="flex items-center justify-center">
                    <div className={`inline-flex items-center px-6 py-3 bg-gradient-to-r ${castelo.cor} text-white rounded-xl font-medium shadow-md hover:shadow-lg transition-all`}>
                      <span>Acessar Agora</span>
                      <ArrowLeft className="w-4 h-4 ml-2 rotate-180" />
                    </div>
                  </div>

                  {/* Badge de Status */}
                  <div className="mt-4 text-center">
                    <span className="inline-flex items-center px-3 py-1 bg-green-100 text-green-700 rounded-full text-xs font-medium">
                      <span className="w-2 h-2 bg-green-500 rounded-full mr-2 animate-pulse" />
                      Disponível
                    </span>
                  </div>
                </div>
              </div>
            </motion.div>
          ))}
        </div>

        {/* Seção de Ajuda */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1 }}
          className="mt-12 bg-gradient-to-r from-blue-600 to-purple-600 rounded-2xl p-8 text-white shadow-xl"
        >
          <div className="text-center">
            <h2 className="text-2xl font-bold mb-3">
              💡 Como Funciona?
            </h2>
            <p className="text-white/90 mb-6 max-w-2xl mx-auto">
              Cada castelo representa uma área diferente da plataforma. Clique em qualquer card acima para explorar suas funcionalidades e começar sua jornada de aprendizado!
            </p>
            <div className="flex flex-wrap justify-center gap-4">
              <div className="bg-white/20 backdrop-blur rounded-lg px-4 py-2">
                <span className="font-medium">8 Áreas Principais</span>
              </div>
              <div className="bg-white/20 backdrop-blur rounded-lg px-4 py-2">
                <span className="font-medium">Totalmente Integrado</span>
              </div>
              <div className="bg-white/20 backdrop-blur rounded-lg px-4 py-2">
                <span className="font-medium">Gamificação Completa</span>
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </div>
  );
}