import { motion } from 'motion/react';
import { 
  BookOpen, 
  FileText, 
  Target, 
  ArrowLeft, 
  Brain,
  ClipboardList,
  Video,
  BookMarked
} from 'lucide-react';
import { Button } from '../../components/ui/button';
import { Card } from '../../components/ui/card';
import { useApp } from '../../context/AppContext';
import { useModo } from '../../context/ModoContext';
import { useEffect } from 'react';

interface HubEstudosProps {
  navigate: (screen: string, data?: any) => void;
}

const opcoes = [
  {
    id: 'grade-materias',
    titulo: '📚 Grade de Matérias',
    descricao: 'Acesse todas as matérias do seu concurso',
    icon: BookOpen,
    cor: 'from-blue-500 to-blue-700',
    destino: 'grade-materias'
  },
  {
    id: 'questoes',
    titulo: '❓ Banco de Questões',
    descricao: 'Pratique com milhares de questões',
    icon: FileText,
    cor: 'from-green-500 to-green-700',
    destino: 'questoes'
  },
  {
    id: 'simulados',
    titulo: '🎯 Simulados',
    descricao: 'Teste seus conhecimentos com provas completas',
    icon: Target,
    cor: 'from-orange-500 to-orange-700',
    destino: 'simulado'
  },
  {
    id: 'questoes-cotidianas',
    titulo: '🧠 Questões do Dia',
    descricao: 'Resolva suas questões diárias',
    icon: Brain,
    cor: 'from-purple-500 to-purple-700',
    destino: 'missao-questoes'
  },
  {
    id: 'lousa',
    titulo: '📝 Lousa Explicativa',
    descricao: 'Resolva exercícios na lousa interativa',
    icon: ClipboardList,
    cor: 'from-yellow-500 to-yellow-700',
    destino: 'quadro-rascunho'
  },
  {
    id: 'videos',
    titulo: '🎥 Videoaulas',
    descricao: 'Assista aulas gravadas pelos professores',
    icon: Video,
    cor: 'from-red-500 to-red-700',
    destino: 'videos'
  },
  {
    id: 'regras',
    titulo: '📖 Regras e Resumos',
    descricao: 'Acesse resumos e macetes importantes',
    icon: BookMarked,
    cor: 'from-indigo-500 to-indigo-700',
    destino: 'regras-materia'
  },
  {
    id: 'edital',
    titulo: '📋 Edital',
    descricao: 'Consulte o edital do seu concurso',
    icon: ClipboardList,
    cor: 'from-cyan-500 to-cyan-700',
    destino: 'edital'
  }
];

export default function HubEstudos({ navigate }: HubEstudosProps) {
  const { concursos, currentConcurso, setCurrentConcurso, setCurrentMateria } = useApp();
  const { getHomeScreen } = useModo();

  const voltarParaHome = () => navigate(getHomeScreen());

  // Selecionar o primeiro concurso se não houver nenhum selecionado
  useEffect(() => {
    if (!currentConcurso && concursos.length > 0) {
      setCurrentConcurso(concursos[0]);
    }
  }, [currentConcurso, concursos, setCurrentConcurso]);

  // Função para navegar com configuração de matéria
  const handleNavegacao = (destino: string) => {
    if (destino === 'questoes' && currentConcurso) {
      // Se for para questões, definir a primeira matéria
      if (currentConcurso.materias && currentConcurso.materias.length > 0) {
        setCurrentMateria(currentConcurso.materias[0]);
      }
    }
    navigate(destino);
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 via-indigo-50 to-purple-50">
      {/* Header */}
      <div className="bg-gradient-to-r from-blue-600 to-indigo-700 text-white shadow-xl">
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
                <BookOpen className="w-8 h-8" />
                Castelo de Estudos
              </h1>
              <p className="text-blue-100 mt-1">
                Seu centro de aprendizado completo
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
          className="bg-gradient-to-r from-blue-500 to-purple-500 text-white rounded-2xl p-6 mb-8 shadow-lg"
        >
          <h2 className="text-2xl font-bold mb-2">
            🎓 Bem-vindo ao Castelo de Estudos!
          </h2>
          <p className="text-blue-50">
            Aqui você encontra tudo o que precisa para dominar o conteúdo do seu concurso. 
            Escolha uma das opções abaixo e comece a estudar agora mesmo!
          </p>
        </motion.div>

        {/* Grid de Opções */}
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
          {opcoes.map((opcao, index) => (
            <motion.div
              key={opcao.id}
              initial={{ opacity: 0, scale: 0.8, y: 20 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              transition={{ delay: index * 0.1 }}
              whileHover={{ scale: 1.05, y: -5 }}
              onClick={() => handleNavegacao(opcao.destino)}
              className="cursor-pointer"
            >
              <Card className="h-full p-6 bg-white hover:shadow-2xl transition-all border-2 border-transparent hover:border-blue-300">
                <div className={`w-16 h-16 mx-auto mb-4 rounded-2xl bg-gradient-to-br ${opcao.cor} flex items-center justify-center shadow-lg`}>
                  <opcao.icon className="w-8 h-8 text-white" />
                </div>
                <h3 className="font-bold text-lg text-slate-800 text-center mb-2">
                  {opcao.titulo}
                </h3>
                <p className="text-sm text-slate-600 text-center">
                  {opcao.descricao}
                </p>
              </Card>
            </motion.div>
          ))}
        </div>

        {/* Estatísticas Rápidas */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.8 }}
          className="mt-8 grid grid-cols-2 md:grid-cols-4 gap-4"
        >
          <Card className="p-4 text-center bg-white">
            <p className="text-3xl font-bold text-blue-600">1.250</p>
            <p className="text-sm text-slate-600">Questões Resolvidas</p>
          </Card>
          <Card className="p-4 text-center bg-white">
            <p className="text-3xl font-bold text-green-600">78%</p>
            <p className="text-sm text-slate-600">Taxa de Acerto</p>
          </Card>
          <Card className="p-4 text-center bg-white">
            <p className="text-3xl font-bold text-orange-600">15</p>
            <p className="text-sm text-slate-600">Simulados Feitos</p>
          </Card>
          <Card className="p-4 text-center bg-white">
            <p className="text-3xl font-bold text-purple-600">32h</p>
            <p className="text-sm text-slate-600">Horas de Estudo</p>
          </Card>
        </motion.div>

        {/* Dicas do Sensei */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1 }}
          className="mt-8 bg-gradient-to-r from-yellow-400 to-orange-400 rounded-2xl p-6 shadow-lg"
        >
          <div className="flex items-start gap-4">
            <div className="text-4xl">🥋</div>
            <div>
              <h3 className="font-bold text-xl text-slate-800 mb-2">
                💡 Dica do Sensei Ninja
              </h3>
              <p className="text-slate-700">
                "A consistência é a chave do sucesso! Estude um pouco todos os dias em vez de muito tempo de vez em quando. 
                Seu cérebro absorve melhor o conteúdo com revisões espaçadas."
              </p>
            </div>
          </div>
        </motion.div>
      </div>
    </div>
  );
}
