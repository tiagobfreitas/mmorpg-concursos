import { motion } from 'motion/react';
import { 
  Heart, 
  Stethoscope, 
  Swords,
  ArrowLeft,
  MessageCircle,
  Sparkles,
  UserCircle
} from 'lucide-react';
import { Button } from '../../components/ui/button';
import { Card } from '../../components/ui/card';
import { Badge } from '../../components/ui/badge';
import { useModo } from '../../context/ModoContext';

interface HubMentoresProps {
  navigate: (screen: string, data?: any) => void;
}

const mentores = [
  {
    id: 'anjo-da-guarda',
    nome: '😇 Anjo da Guarda',
    titulo: 'Guardião Espiritual',
    descricao: 'Seu mentor espiritual que traz mensagens de motivação e proteção',
    icon: Heart,
    cor: 'from-blue-400 to-cyan-400',
    especialidade: 'Motivação e bem-estar emocional',
    disponibilidade: 'Sempre disponível',
    mensagens: 127,
    foto: '😇'
  },
  {
    id: 'dra-sofia',
    nome: '👩‍⚕️ Dra. Sofia Montenegro',
    titulo: 'Mentora de Saúde Mental',
    descricao: 'Psicóloga especializada em ansiedade e estresse de concursos',
    icon: Stethoscope,
    cor: 'from-pink-400 to-rose-400',
    especialidade: 'Saúde mental e equilíbrio',
    disponibilidade: 'Seg-Sex, 8h-18h',
    mensagens: 89,
    foto: '👩‍⚕️'
  },
  {
    id: 'sensei-ninja',
    nome: '🥋 Sensei Ninja',
    titulo: 'Mestre dos Estudos',
    descricao: 'Especialista em técnicas de aprendizado e disciplina',
    icon: Swords,
    cor: 'from-orange-400 to-red-400',
    especialidade: 'Técnicas de estudo e foco',
    disponibilidade: 'Sempre ativo',
    mensagens: 203,
    foto: '🥋'
  }
];

export default function HubMentores({ navigate }: HubMentoresProps) {
  const { getHomeScreen } = useModo();
  const voltarParaHome = () => navigate(getHomeScreen());

  return (
    <div className="min-h-screen bg-gradient-to-br from-indigo-50 via-purple-50 to-pink-50">
      {/* Header */}
      <div className="bg-gradient-to-r from-indigo-600 to-purple-600 text-white shadow-xl">
        <div className="max-w-7xl mx-auto px-4 py-6">
          <div className="flex items-center justify-between">
            <Button
              onClick={voltarParaHome}
              variant="outline"
              size="sm"
              className="bg-white/20 border-white/30 text-white hover:bg-white/30"
            >
              <ArrowLeft className="w-4 h-4 mr-2" />
              Voltar
            </Button>
            <div className="text-center">
              <h1 className="text-3xl md:text-4xl font-bold flex items-center justify-center gap-3">
                <UserCircle className="w-8 h-8" />
                Castelo dos Mentores
              </h1>
              <p className="text-purple-100 mt-1">
                Seus guias na jornada de aprendizado
              </p>
            </div>
            <div className="w-24" />
          </div>
        </div>
      </div>

      {/* Conteúdo */}
      <div className="max-w-7xl mx-auto px-4 py-8">
        {/* Mensagem de boas-vindas */}
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          className="bg-gradient-to-r from-purple-500 to-pink-500 text-white rounded-2xl p-6 mb-8 shadow-lg"
        >
          <h2 className="text-2xl font-bold mb-2 flex items-center gap-2">
            <Sparkles className="w-6 h-6" />
            Converse com Seus Mentores
          </h2>
          <p className="text-purple-50">
            Nossos mentores estão aqui para te ajudar em todas as etapas da sua jornada. 
            Seja motivação, saúde mental ou técnicas de estudo, eles estão prontos para te auxiliar!
          </p>
        </motion.div>

        {/* Grid de Mentores */}
        <div className="grid lg:grid-cols-3 gap-6 mb-8">
          {mentores.map((mentor, index) => (
            <motion.div
              key={mentor.id}
              initial={{ opacity: 0, y: 20, rotate: -5 }}
              animate={{ opacity: 1, y: 0, rotate: 0 }}
              transition={{ delay: index * 0.2 }}
              whileHover={{ scale: 1.03, y: -8 }}
              className="cursor-pointer"
            >
              <Card className="h-full bg-white hover:shadow-2xl transition-all border-2 border-transparent hover:border-purple-300 overflow-hidden">
                {/* Header do Card */}
                <div className={`bg-gradient-to-br ${mentor.cor} text-white p-6 relative overflow-hidden`}>
                  <div className="absolute top-0 right-0 opacity-20">
                    <mentor.icon className="w-24 h-24" />
                  </div>
                  <div className="relative z-10 text-center">
                    <div className="text-6xl mb-3">{mentor.foto}</div>
                    <h3 className="text-xl font-bold mb-1">{mentor.nome}</h3>
                    <Badge className="bg-white/30 text-white border-white/50">
                      {mentor.titulo}
                    </Badge>
                  </div>
                </div>

                {/* Informações */}
                <div className="p-6 space-y-4">
                  <p className="text-sm text-slate-600 text-center">
                    {mentor.descricao}
                  </p>

                  <div className="space-y-2">
                    <div className="flex items-start gap-2">
                      <Sparkles className="w-4 h-4 text-purple-600 mt-0.5 flex-shrink-0" />
                      <div>
                        <p className="text-xs text-slate-500">Especialidade</p>
                        <p className="text-sm font-medium text-slate-800">{mentor.especialidade}</p>
                      </div>
                    </div>
                    <div className="flex items-start gap-2">
                      <MessageCircle className="w-4 h-4 text-green-600 mt-0.5 flex-shrink-0" />
                      <div>
                        <p className="text-xs text-slate-500">Disponibilidade</p>
                        <p className="text-sm font-medium text-slate-800">{mentor.disponibilidade}</p>
                      </div>
                    </div>
                  </div>

                  <div className="pt-4 border-t border-slate-200">
                    <p className="text-center text-sm text-slate-600 mb-3">
                      <span className="font-bold text-purple-600">{mentor.mensagens}</span> conversas realizadas
                    </p>
                    <Button 
                      className={`w-full bg-gradient-to-r ${mentor.cor} hover:opacity-90`}
                      onClick={() => alert(`Em breve você poderá conversar com ${mentor.nome}!`)}
                    >
                      <MessageCircle className="w-4 h-4 mr-2" />
                      Conversar Agora
                    </Button>
                  </div>
                </div>
              </Card>
            </motion.div>
          ))}
        </div>

        {/* Sistema de Visitas do Anjo */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.6 }}
          className="bg-white rounded-2xl p-6 shadow-lg mb-8"
        >
          <h3 className="text-2xl font-bold text-slate-800 mb-4 flex items-center gap-2">
            😇 Sistema de Visitas do Anjo da Guarda
          </h3>
          <p className="text-slate-600 mb-4">
            O Anjo da Guarda te visita automaticamente em momentos importantes da sua jornada, 
            trazendo mensagens especiais de motivação e orientação espiritual.
          </p>
          <div className="grid md:grid-cols-3 gap-4">
            <div className="bg-gradient-to-br from-blue-50 to-cyan-50 rounded-xl p-4">
              <div className="text-3xl mb-2">🌅</div>
              <p className="font-bold text-slate-800">Início do Dia</p>
              <p className="text-xs text-slate-600">Mensagem matinal de motivação</p>
            </div>
            <div className="bg-gradient-to-br from-blue-50 to-cyan-50 rounded-xl p-4">
              <div className="text-3xl mb-2">🎯</div>
              <p className="font-bold text-slate-800">Após Conquistas</p>
              <p className="text-xs text-slate-600">Parabeniza suas vitórias</p>
            </div>
            <div className="bg-gradient-to-br from-blue-50 to-cyan-50 rounded-xl p-4">
              <div className="text-3xl mb-2">💪</div>
              <p className="font-bold text-slate-800">Momentos Difíceis</p>
              <p className="text-xs text-slate-600">Te fortalece nos desafios</p>
            </div>
          </div>
        </motion.div>

        {/* Dra. Sofia - Saúde Mental */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.8 }}
          className="bg-gradient-to-r from-pink-500 to-rose-500 text-white rounded-2xl p-6 shadow-lg mb-8"
        >
          <div className="flex items-start gap-4">
            <div className="text-5xl">👩‍⚕️</div>
            <div>
              <h3 className="font-bold text-2xl mb-2">
                Dra. Sofia Montenegro - Sua Aliada na Saúde Mental
              </h3>
              <p className="text-pink-50 mb-4">
                A Dra. Sofia é especialista em ajudar concurseiros a lidar com ansiedade, 
                estresse e manter o equilíbrio emocional durante os estudos. 
                Ela oferece técnicas de respiração, mindfulness e muito mais!
              </p>
              <div className="grid grid-cols-2 gap-3">
                <div className="bg-white/20 rounded-lg p-3">
                  <p className="font-bold">🧘 Técnicas de Relaxamento</p>
                  <p className="text-xs text-pink-100">Combate à ansiedade</p>
                </div>
                <div className="bg-white/20 rounded-lg p-3">
                  <p className="font-bold">💭 Gestão de Pensamentos</p>
                  <p className="text-xs text-pink-100">Pensamento positivo</p>
                </div>
              </div>
            </div>
          </div>
        </motion.div>

        {/* Sensei Ninja - Técnicas de Estudo */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 1 }}
          className="bg-gradient-to-r from-orange-500 to-red-500 text-white rounded-2xl p-6 shadow-lg"
        >
          <div className="flex items-start gap-4">
            <div className="text-5xl">🥋</div>
            <div>
              <h3 className="font-bold text-2xl mb-2">
                Sensei Ninja - Mestre das Técnicas de Estudo
              </h3>
              <p className="text-orange-50 mb-4">
                O Sensei Ninja domina todas as técnicas de aprendizado: Pomodoro, Mapas Mentais, 
                Revisões Espaçadas, Flashcards e muito mais! Ele te ensina a estudar de forma inteligente.
              </p>
              <div className="grid grid-cols-3 gap-3">
                <div className="bg-white/20 rounded-lg p-3 text-center">
                  <p className="text-xl font-bold">⏱️</p>
                  <p className="text-xs text-orange-100">Pomodoro</p>
                </div>
                <div className="bg-white/20 rounded-lg p-3 text-center">
                  <p className="text-xl font-bold">🗺️</p>
                  <p className="text-xs text-orange-100">Mapas Mentais</p>
                </div>
                <div className="bg-white/20 rounded-lg p-3 text-center">
                  <p className="text-xl font-bold">📇</p>
                  <p className="text-xs text-orange-100">Flashcards</p>
                </div>
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </div>
  );
}
