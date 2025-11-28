import { motion } from 'motion/react';
import { 
  Target, 
  Shield, 
  Flame, 
  Briefcase, 
  BookA,
  ArrowLeft,
  TrendingUp,
  Calendar,
  Users
} from 'lucide-react';
import { Button } from '../../components/ui/button';
import { Card } from '../../components/ui/card';
import { Badge } from '../../components/ui/badge';
import { useModo } from '../../context/ModoContext';

interface HubConcursosProps {
  navigate: (screen: string, data?: any) => void;
}

const concursos = [
  {
    id: 'pm-rj',
    titulo: '👮 PM-RJ',
    nomeCompleto: 'Polícia Militar do Rio de Janeiro',
    descricao: 'Prepare-se para a carreira de Soldado PM',
    icon: Shield,
    cor: 'from-blue-600 to-blue-800',
    vagas: '2.000 vagas previstas',
    salario: 'R$ 4.916,00',
    proximaProva: '15/03/2026',
    status: 'Edital Previsto',
    destino: 'concurso-detail',
    dados: { id: 'pm-rj', nome: 'PM-RJ' }
  },
  {
    id: 'cbm-rj',
    titulo: '🚒 CBM-RJ',
    nomeCompleto: 'Corpo de Bombeiros Militar do RJ',
    descricao: 'Torne-se um Soldado Bombeiro Militar',
    icon: Flame,
    cor: 'from-red-600 to-red-800',
    vagas: '800 vagas previstas',
    salario: 'R$ 4.916,00',
    proximaProva: '22/03/2026',
    status: 'Em Preparação',
    destino: 'concurso-detail',
    dados: { id: 'cbm-rj', nome: 'CBM-RJ' }
  },
  {
    id: 'inss',
    titulo: '🏛️ INSS',
    nomeCompleto: 'Instituto Nacional do Seguro Social',
    descricao: 'Concurso para Técnico do Seguro Social',
    icon: Briefcase,
    cor: 'from-green-600 to-green-800',
    vagas: '1.000 vagas',
    salario: 'R$ 6.275,00',
    proximaProva: '10/04/2026',
    status: 'Inscrições Abertas',
    destino: 'concurso-detail',
    dados: { id: 'inss', nome: 'INSS' }
  },
  {
    id: 'alfabetizacao',
    titulo: '📚 Alfabetização',
    nomeCompleto: 'Programa de Alfabetização',
    descricao: 'Aprenda a ler e escrever do zero',
    icon: BookA,
    cor: 'from-purple-600 to-purple-800',
    vagas: 'Sem limite de alunos',
    salario: 'Educação gratuita',
    proximaProva: 'Início imediato',
    status: 'Matrículas Abertas',
    destino: 'concurso-detail',
    dados: { id: 'alfabetizacao', nome: 'Alfabetização' }
  }
];

export default function HubConcursos({ navigate }: HubConcursosProps) {
  const { getHomeScreen } = useModo();
  const voltarParaHome = () => navigate(getHomeScreen());

  return (
    <div className="min-h-screen bg-gradient-to-br from-red-50 via-orange-50 to-yellow-50">
      {/* Header */}
      <div className="bg-gradient-to-r from-red-600 to-orange-600 text-white shadow-xl">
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
                <Target className="w-8 h-8" />
                Castelo dos Concursos
              </h1>
              <p className="text-orange-100 mt-1">
                Escolha seu objetivo e comece a jornada
              </p>
            </div>
            <div className="w-24" />
          </div>
        </div>
      </div>

      {/* Conteúdo */}
      <div className="max-w-7xl mx-auto px-4 py-8">
        {/* Mensagem motivacional */}
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          className="bg-gradient-to-r from-orange-500 to-red-500 text-white rounded-2xl p-6 mb-8 shadow-lg"
        >
          <h2 className="text-2xl font-bold mb-2">
            🎯 Seu Futuro Começa Aqui!
          </h2>
          <p className="text-orange-50">
            Escolha o concurso dos seus sonhos e prepare-se com o melhor conteúdo disponível. 
            Estamos aqui para te ajudar a conquistar a aprovação!
          </p>
        </motion.div>

        {/* Grid de Concursos */}
        <div className="grid lg:grid-cols-2 gap-6">
          {concursos.map((concurso, index) => (
            <motion.div
              key={concurso.id}
              initial={{ opacity: 0, x: index % 2 === 0 ? -50 : 50 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: index * 0.2 }}
              whileHover={{ scale: 1.02 }}
              onClick={() => navigate(concurso.destino, concurso.dados)}
              className="cursor-pointer"
            >
              <Card className="overflow-hidden bg-white hover:shadow-2xl transition-all border-2 border-transparent hover:border-orange-300">
                {/* Header do Card */}
                <div className={`bg-gradient-to-r ${concurso.cor} text-white p-6 relative overflow-hidden`}>
                  <div className="absolute top-0 right-0 opacity-10">
                    <concurso.icon className="w-32 h-32" />
                  </div>
                  <div className="relative z-10">
                    <div className="flex items-center justify-between mb-3">
                      <div className="flex items-center gap-3">
                        <div className="w-12 h-12 bg-white/20 rounded-xl flex items-center justify-center">
                          <concurso.icon className="w-6 h-6" />
                        </div>
                        <div>
                          <h3 className="text-2xl font-bold">{concurso.titulo}</h3>
                          <p className="text-sm opacity-90">{concurso.nomeCompleto}</p>
                        </div>
                      </div>
                      <Badge className="bg-white/20 text-white border-white/30">
                        {concurso.status}
                      </Badge>
                    </div>
                    <p className="text-white/90">{concurso.descricao}</p>
                  </div>
                </div>

                {/* Informações */}
                <div className="p-6 space-y-4">
                  <div className="grid grid-cols-2 gap-4">
                    <div className="flex items-start gap-3">
                      <Users className="w-5 h-5 text-blue-600 mt-1" />
                      <div>
                        <p className="text-sm text-slate-600">Vagas</p>
                        <p className="font-bold text-slate-800">{concurso.vagas}</p>
                      </div>
                    </div>
                    <div className="flex items-start gap-3">
                      <TrendingUp className="w-5 h-5 text-green-600 mt-1" />
                      <div>
                        <p className="text-sm text-slate-600">Salário</p>
                        <p className="font-bold text-slate-800">{concurso.salario}</p>
                      </div>
                    </div>
                  </div>

                  <div className="flex items-center gap-3 p-3 bg-slate-50 rounded-lg">
                    <Calendar className="w-5 h-5 text-orange-600" />
                    <div>
                      <p className="text-sm text-slate-600">Próxima Prova</p>
                      <p className="font-bold text-slate-800">{concurso.proximaProva}</p>
                    </div>
                  </div>

                  <Button 
                    className={`w-full bg-gradient-to-r ${concurso.cor} hover:opacity-90`}
                    onClick={() => navigate(concurso.destino, concurso.dados)}
                  >
                    Acessar Conteúdo
                  </Button>
                </div>
              </Card>
            </motion.div>
          ))}
        </div>

        {/* Estatísticas Gerais */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.8 }}
          className="mt-8"
        >
          <h3 className="text-2xl font-bold text-slate-800 mb-4 text-center">
            📊 Estatísticas da Plataforma
          </h3>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            <Card className="p-4 text-center bg-white">
              <p className="text-3xl font-bold text-blue-600">15.234</p>
              <p className="text-sm text-slate-600">Alunos Ativos</p>
            </Card>
            <Card className="p-4 text-center bg-white">
              <p className="text-3xl font-bold text-green-600">87%</p>
              <p className="text-sm text-slate-600">Taxa de Aprovação</p>
            </Card>
            <Card className="p-4 text-center bg-white">
              <p className="text-3xl font-bold text-orange-600">50K+</p>
              <p className="text-sm text-slate-600">Questões Disponíveis</p>
            </Card>
            <Card className="p-4 text-center bg-white">
              <p className="text-3xl font-bold text-purple-600">500+</p>
              <p className="text-sm text-slate-600">Videoaulas</p>
            </Card>
          </div>
        </motion.div>

        {/* Depoimentos */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1 }}
          className="mt-8 bg-gradient-to-r from-green-400 to-emerald-400 rounded-2xl p-6 shadow-lg"
        >
          <div className="text-center mb-4">
            <h3 className="text-2xl font-bold text-slate-800">
              ⭐ Depoimento de Aprovado
            </h3>
          </div>
          <div className="bg-white rounded-xl p-6">
            <p className="text-slate-700 italic mb-4">
              "Graças ao Concurseiro Ninja, consegui minha aprovação na PM-RJ! 
              A plataforma é completa, com questões atualizadas e simulados que realmente 
              preparam para o dia da prova. Super recomendo!"
            </p>
            <div className="flex items-center gap-3">
              <div className="w-12 h-12 bg-gradient-to-br from-blue-500 to-purple-500 rounded-full flex items-center justify-center text-white font-bold">
                JM
              </div>
              <div>
                <p className="font-bold text-slate-800">João Marcos Silva</p>
                <p className="text-sm text-slate-600">Aprovado PM-RJ 2025 - 5º lugar</p>
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </div>
  );
}
