import { useState, useEffect } from 'react';
import { Heart, Brain, Sparkles, X, Trophy, Clock, MessageCircle, CheckCircle, Star, Gift, TrendingUp, User, ArrowLeft } from 'lucide-react';
import { useApp } from '../context/AppContext';
import { getQuestoesAleatorias, type QuestaoPsicologia } from '../data/questoesPsicologia';

interface Problema {
  id: number;
  categoria: 'concentracao-foco' | 'motivacao-animo' | 'tecnicas-estudo' | 'saude-mental';
  titulo: string;
  descricao: string;
  questaoCriada: {
    enunciado: string;
    alternativas: string[];
    respostaCorreta: number;
    explicacao: string;
    materia: string;
  };
  recompensa: number;
  resolvido: boolean;
  dataRecebimento: Date;
}

interface DraSofiaProps {
  onClose: () => void;
}

// Gerador de problemas diários usando as 100 questões
const gerarProblemasDoDia = (): Problema[] => {
  // Pegar 3 questões aleatórias das 100 disponíveis
  const questoesAleatorias = getQuestoesAleatorias(3);
  
  const categoriaNomes = {
    'concentracao-foco': 'Concentração & Foco',
    'motivacao-animo': 'Motivação & Ânimo',
    'tecnicas-estudo': 'Técnicas de Estudo',
    'saude-mental': 'Saúde Mental'
  };

  const categoriaDescricoes = {
    'concentracao-foco': 'Aprenda técnicas científicas para manter o foco e concentração nos estudos',
    'motivacao-animo': 'Descubra estratégias para manter-se motivado e animado na jornada de concursos',
    'tecnicas-estudo': 'Domine métodos comprovados para otimizar seu aprendizado e retenção',
    'saude-mental': 'Cuide da sua mente e bem-estar para uma preparação sustentável'
  };

  return questoesAleatorias.map((questao, index) => ({
    id: questao.id,
    categoria: questao.categoria,
    titulo: categoriaNomes[questao.categoria],
    descricao: categoriaDescricoes[questao.categoria],
    questaoCriada: {
      enunciado: questao.pergunta,
      alternativas: questao.alternativas,
      respostaCorreta: questao.respostaCorreta,
      explicacao: questao.explicacao,
      materia: categoriaNomes[questao.categoria]
    },
    recompensa: 150 + (index * 50),
    resolvido: false,
    dataRecebimento: new Date()
  }));
};

// BACKUP: Mantém gerador antigo como fallback
const gerarProblemasDoDiaAntigo = (): Problema[] => {
  const problemas: Problema[] = [
    {
      id: 1,
      categoria: 'ansiedade',
      paciente: 'João Silva',
      problema: 'Doutor, eu fico muito ansioso antes das provas. Meu coração dispara, minhas mãos suam e não consigo pensar direito. Como faço para controlar essa ansiedade?',
      questaoCriada: {
        enunciado: 'A ansiedade pré-prova é um fenômeno comum. Qual técnica de respiração é mais eficaz para reduzir a ansiedade rapidamente?',
        alternativas: [
          'Respiração rápida e superficial',
          'Respiração profunda e lenta (4-7-8)',
          'Prender a respiração por 30 segundos',
          'Respirar pela boca rapidamente',
          'Não existe técnica eficaz'
        ],
        respostaCorreta: 1,
        explicacao: 'A técnica 4-7-8 (inspire por 4s, segure por 7s, expire por 8s) ativa o sistema nervoso parassimpático, reduzindo a ansiedade instantaneamente.',
        materia: 'Saúde Mental'
      },
      recompensa: 150,
      resolvido: false,
      dataRecebimento: new Date()
    },
    {
      id: 2,
      categoria: 'motivacao',
      paciente: 'Maria Santos',
      problema: 'Dra. Sofia, eu comecei a estudar para o concurso com tanto ânimo, mas agora não consigo mais sair da cama. Perdi toda a motivação. O que faço?',
      questaoCriada: {
        enunciado: 'Segundo estudos de neurociência, qual neurotransmissor está mais relacionado à motivação e recompensa?',
        alternativas: [
          'Serotonina',
          'Dopamina',
          'Acetilcolina',
          'GABA',
          'Histamina'
        ],
        respostaCorreta: 1,
        explicacao: 'A dopamina é o principal neurotransmissor da motivação. Pequenas recompensas ao estudar (como as moedas no app!) estimulam sua liberação.',
        materia: 'Neurociência'
      },
      recompensa: 200,
      resolvido: false,
      dataRecebimento: new Date()
    },
    {
      id: 3,
      categoria: 'foco',
      paciente: 'Pedro Oliveira',
      problema: 'Toda vez que sento para estudar, minha mente fica vagando. Penso em mil coisas ao mesmo tempo. Não consigo focar nem 10 minutos seguidos!',
      questaoCriada: {
        enunciado: 'A técnica Pomodoro é eficaz para melhorar o foco. Qual é o ciclo básico recomendado?',
        alternativas: [
          '10 minutos de estudo + 2 minutos de pausa',
          '25 minutos de estudo + 5 minutos de pausa',
          '60 minutos de estudo + 15 minutos de pausa',
          '90 minutos de estudo + 30 minutos de pausa',
          '2 horas de estudo + 1 hora de pausa'
        ],
        respostaCorreta: 1,
        explicacao: 'O método Pomodoro clássico usa ciclos de 25 minutos de foco intenso + 5 minutos de pausa, otimizando a atenção e prevenindo fadiga mental.',
        materia: 'Produtividade'
      },
      recompensa: 180,
      resolvido: false,
      dataRecebimento: new Date()
    },
    {
      id: 4,
      categoria: 'disciplina',
      paciente: 'Ana Paula',
      problema: 'Eu faço planos incríveis de estudo, mas nunca consigo seguir. Sempre arrumo desculpas e deixo para depois. Como criar disciplina de verdade?',
      questaoCriada: {
        enunciado: 'Segundo Charles Duhigg no livro "O Poder do Hábito", quanto tempo em média leva para um hábito se consolidar?',
        alternativas: [
          '7 dias',
          '21 dias',
          '66 dias',
          '100 dias',
          '6 meses'
        ],
        respostaCorreta: 2,
        explicacao: 'Estudos mostram que leva em média 66 dias para um comportamento se tornar automático. Consistência diária é a chave!',
        materia: 'Psicologia Comportamental'
      },
      recompensa: 220,
      resolvido: false,
      dataRecebimento: new Date()
    },
    {
      id: 5,
      categoria: 'medo',
      paciente: 'Carlos Mendes',
      problema: 'Tenho pavor de não passar no concurso. E se eu falhar de novo? Já tentei 3 vezes e não consegui. Acho que não sou bom o suficiente...',
      questaoCriada: {
        enunciado: 'O medo do fracasso pode ser paralisante. Qual conceito psicológico descreve a crença de que habilidades podem ser desenvolvidas com esforço?',
        alternativas: [
          'Mentalidade Fixa',
          'Mentalidade de Crescimento',
          'Efeito Dunning-Kruger',
          'Viés de Confirmação',
          'Dissonância Cognitiva'
        ],
        respostaCorreta: 1,
        explicacao: 'A "Growth Mindset" de Carol Dweck mostra que quem acredita que pode melhorar com esforço tem mais chances de sucesso do que quem acha que habilidades são fixas.',
        materia: 'Psicologia do Sucesso'
      },
      recompensa: 250,
      resolvido: false,
      dataRecebimento: new Date()
    },
    {
      id: 6,
      categoria: 'autoestima',
      paciente: 'Juliana Costa',
      problema: 'Vejo meus amigos passando em concursos e eu aqui estudando sem resultado. Me sinto burra, incapaz. Será que devo desistir?',
      questaoCriada: {
        enunciado: 'A comparação social pode prejudicar a autoestima. Segundo a psicologia positiva, qual prática diária aumenta significativamente a autoestima?',
        alternativas: [
          'Comparar-se com pessoas menos bem-sucedidas',
          'Evitar desafios difíceis',
          'Gratidão e registro de conquistas diárias',
          'Buscar validação externa constante',
          'Ignorar completamente os próprios sentimentos'
        ],
        respostaCorreta: 2,
        explicacao: 'Estudos mostram que escrever 3 coisas pelas quais você é grato e suas pequenas vitórias diárias aumenta significativamente a autoestima e bem-estar.',
        materia: 'Psicologia Positiva'
      },
      recompensa: 200,
      resolvido: false,
      dataRecebimento: new Date()
    },
    {
      id: 7,
      categoria: 'ansiedade',
      paciente: 'Ricardo Alves',
      problema: 'Acordo às 3h da manhã pensando na prova. Fico remoendo as matérias que não sei. Durmo mal e acordo cansado. É um ciclo vicioso!',
      questaoCriada: {
        enunciado: 'A insônia relacionada à ansiedade afeta o desempenho cognitivo. Quantas horas de sono de qualidade são ideais para consolidação da memória?',
        alternativas: [
          '4-5 horas',
          '5-6 horas',
          '7-9 horas',
          '10-12 horas',
          'Não importa a quantidade'
        ],
        respostaCorreta: 2,
        explicacao: 'Durante 7-9h de sono, especialmente no sono REM, o cérebro consolida memórias e organiza informações aprendidas. Menos que isso prejudica o aprendizado.',
        materia: 'Neurociência do Sono'
      },
      recompensa: 180,
      resolvido: false,
      dataRecebimento: new Date()
    },
    {
      id: 8,
      categoria: 'motivacao',
      paciente: 'Fernanda Lima',
      problema: 'Quando vejo o edital com 30 matérias, sinto que nunca vou conseguir estudar tudo. É impossível! Fico paralisada sem saber por onde começar.',
      questaoCriada: {
        enunciado: 'A sensação de sobrecarga pode ser combatida com planejamento. Qual técnica divide grandes objetivos em partes menores e gerenciáveis?',
        alternativas: [
          'Procrastinação Estratégica',
          'Multitarefa Intensiva',
          'Método Chunking (fragmentação)',
          'Estudo em Maratona',
          'Espera da Motivação Perfeita'
        ],
        respostaCorreta: 2,
        explicacao: 'O Chunking divide grandes volumes de informação em "pedaços" menores e gerenciáveis, reduzindo ansiedade e aumentando a sensação de progresso.',
        materia: 'Gestão de Aprendizagem'
      },
      recompensa: 190,
      resolvido: false,
      dataRecebimento: new Date()
    }
  ];

  // Embaralhar e retornar 3 problemas aleatórios por dia
  return problemas.sort(() => Math.random() - 0.5).slice(0, 3);
};

export default function DraSofia({ onClose }: DraSofiaProps) {
  const { user, addCoins } = useApp();
  const [problemasDoDia] = useState<Problema[]>(gerarProblemasDoDia());
  const [problemaAtual, setProblemaAtual] = useState<Problema | null>(null);
  const [respostaSelecionada, setRespostaSelecionada] = useState<number | null>(null);
  const [mostrarResultado, setMostrarResultado] = useState(false);
  const [view, setView] = useState<'consultorio' | 'problema' | 'questao'>('consultorio');
  const [problemasResolvidos, setProblemasResolvidos] = useState<number[]>([]);

  const categoriaIcons = {
    'concentracao-foco': '🎯',
    'motivacao-animo': '💪',
    'tecnicas-estudo': '📚',
    'saude-mental': '💚'
  };

  const categoriaColors = {
    'concentracao-foco': 'from-blue-500/20 to-cyan-500/20 border-blue-500',
    'motivacao-animo': 'from-green-500/20 to-emerald-500/20 border-green-500',
    'tecnicas-estudo': 'from-purple-500/20 to-pink-500/20 border-purple-500',
    'saude-mental': 'from-pink-500/20 to-rose-500/20 border-pink-500'
  };

  const handleVerProblema = (problema: Problema) => {
    setProblemaAtual(problema);
    setView('problema');
  };

  const handleIniciarQuestao = () => {
    setView('questao');
    setRespostaSelecionada(null);
    setMostrarResultado(false);
  };

  const handleResposta = (alternativa: number) => {
    if (mostrarResultado || respostaSelecionada !== null) return;
    
    setRespostaSelecionada(alternativa);
    
    setTimeout(() => {
      setMostrarResultado(true);
      
      // Se acertou, dar recompensa
      if (problemaAtual && alternativa === problemaAtual.questaoCriada.respostaCorreta) {
        addCoins(problemaAtual.recompensa);
        setProblemasResolvidos([...problemasResolvidos, problemaAtual.id]);
        
        // Tocar som de acerto
        const audio = new Audio('data:audio/wav;base64,UklGRnoGAABXQVZFZm10IBAAAAABAAEAQB8AAEAfAAABAAgAZGF0YQoGAACBhYqFbF1fdJivrJBhNjVgodDbq2EcBj+a2/LDciUFLIHO8tiJNwgZaLvt559NEAxQp+PwtmMcBjiR1/LMeSwFJHfH8N2QQAoUXrTp66hVFApGn+DyvmwhBTGH0fPTgjMGHm7A7+OZSA0PVqzn77BdGAg+ltzy0H0pBSh+zPLaizsIGGS56+iYThAMUKrk8LRgHAU6ktjzzn4tBSh+zPLaizsIGGS56+iYThAMUKrk8LRgHAU6ktjzzn4tBSh+zPLaizsIGGS56+iYThAMUKrk8LRgHAU6ktjzzn4tBSh+zPLaizsIGGS56+iYThAMUKrk8LRgHAU6ktjzzn4tBSh+zPLaizsIGGS56+iYThAMUKrk8LRgHAU6ktjzzn4t');
        audio.play().catch(() => {});
      }
    }, 500);
  };

  const voltarConsultorio = () => {
    setView('consultorio');
    setProblemaAtual(null);
    setRespostaSelecionada(null);
    setMostrarResultado(false);
  };

  const problemasDisponiveis = problemasDoDia.filter(p => !problemasResolvidos.includes(p.id));
  const totalResolvidos = problemasResolvidos.length;

  return (
    <div className="fixed inset-0 bg-black/95 backdrop-blur-sm z-50 flex items-center justify-center p-4">
      <div className="bg-gradient-to-br from-[#1B2838] to-[#0D1B2A] rounded-2xl max-w-6xl w-full max-h-[95vh] overflow-y-auto border-2 border-purple-500/50">
        
        {/* CONSULTÓRIO - Tela Principal */}
        {view === 'consultorio' && (
          <div className="p-8">
            {/* Header com Avatar da Dra. Sofia */}
            <div className="flex flex-col md:flex-row items-center gap-6 mb-8">
              <div className="relative">
                <div className="w-32 h-32 rounded-full bg-gradient-to-br from-purple-500 to-pink-500 p-1">
                  <div className="w-full h-full rounded-full bg-[#1B2838] flex items-center justify-center text-6xl">
                    👩‍⚕️
                  </div>
                </div>
                <div className="absolute -bottom-2 -right-2 bg-green-500 text-white rounded-full px-3 py-1 text-xs font-bold flex items-center gap-1">
                  <Heart className="w-3 h-3" />
                  Online
                </div>
              </div>

              <div className="flex-1 text-center md:text-left">
                <h1 className="text-4xl font-bold bg-gradient-to-r from-purple-400 via-pink-400 to-purple-400 bg-clip-text text-transparent mb-2">
                  Dra. Sofia Montenegro
                </h1>
                <p className="text-xl text-gray-300 mb-2">Psicóloga Especialista em Alta Performance</p>
                <p className="text-gray-400 italic">CRP 05/12345 • 15 anos de experiência</p>
                
                <div className="flex flex-wrap gap-2 mt-4 justify-center md:justify-start">
                  <span className="bg-purple-500/20 text-purple-300 px-3 py-1 rounded-full text-sm">🧠 Neuropsicologia</span>
                  <span className="bg-pink-500/20 text-pink-300 px-3 py-1 rounded-full text-sm">💪 Coaching Mental</span>
                  <span className="bg-blue-500/20 text-blue-300 px-3 py-1 rounded-full text-sm">🎯 Performance</span>
                </div>
              </div>

              <button
                onClick={onClose}
                className="absolute top-4 right-4 p-2 hover:bg-white/10 rounded-lg transition-colors"
              >
                <X className="w-6 h-6 text-gray-400" />
              </button>
            </div>

            {/* Mensagem de Boas-Vindas */}
            <div className="bg-gradient-to-r from-purple-500/10 to-pink-500/10 border-2 border-purple-500/30 rounded-xl p-6 mb-6">
              <div className="flex items-start gap-4">
                <div className="text-4xl">💜</div>
                <div className="flex-1">
                  <h3 className="text-xl font-bold text-white mb-2">Olá, {user.name}!</h3>
                  <p className="text-gray-300 leading-relaxed">
                    Bem-vindo ao meu consultório! Todos os dias preparo missões especiais sobre psicologia educacional, 
                    técnicas de estudo e saúde mental para você dominar. São 100 questões científicas organizadas para sua evolução. 
                    <span className="text-purple-400 font-semibold"> Cada missão completa fortalece sua mente e seu conhecimento!</span>
                  </p>
                </div>
              </div>
            </div>

            {/* Estatísticas */}
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-6">
              <div className="bg-[#0D1B2A] rounded-xl p-4 border-2 border-green-500/30">
                <div className="flex items-center gap-2 mb-2">
                  <CheckCircle className="w-5 h-5 text-green-400" />
                  <span className="text-sm text-gray-400">Resolvidos Hoje</span>
                </div>
                <p className="text-3xl font-bold text-green-400">{totalResolvidos}/3</p>
              </div>

              <div className="bg-[#0D1B2A] rounded-xl p-4 border-2 border-blue-500/30">
                <div className="flex items-center gap-2 mb-2">
                  <Clock className="w-5 h-5 text-blue-400" />
                  <span className="text-sm text-gray-400">Disponíveis</span>
                </div>
                <p className="text-3xl font-bold text-blue-400">{problemasDisponiveis.length}</p>
              </div>

              <div className="bg-[#0D1B2A] rounded-xl p-4 border-2 border-yellow-500/30">
                <div className="flex items-center gap-2 mb-2">
                  <Gift className="w-5 h-5 text-yellow-400" />
                  <span className="text-sm text-gray-400">Recompensa Total</span>
                </div>
                <p className="text-3xl font-bold text-yellow-400">
                  {problemasDoDia.reduce((acc, p) => acc + p.recompensa, 0)} 🪙
                </p>
              </div>

              <div className="bg-[#0D1B2A] rounded-xl p-4 border-2 border-purple-500/30">
                <div className="flex items-center gap-2 mb-2">
                  <Star className="w-5 h-5 text-purple-400" />
                  <span className="text-sm text-gray-400">XP de Sabedoria</span>
                </div>
                <p className="text-3xl font-bold text-purple-400">{totalResolvidos * 50}</p>
              </div>
            </div>

            {/* Lista de Problemas do Dia */}
            <div className="mb-6">
              <h2 className="text-2xl font-bold text-white mb-4 flex items-center gap-2">
                <Brain className="w-7 h-7 text-purple-400" />
                Missões Diárias de Psicologia
              </h2>

              <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                {problemasDoDia.map((problema) => {
                  const resolvido = problemasResolvidos.includes(problema.id);
                  
                  return (
                    <div
                      key={problema.id}
                      className={`relative rounded-xl p-6 border-2 transition-all ${
                        resolvido
                          ? 'bg-green-500/10 border-green-500/30 opacity-75'
                          : `bg-gradient-to-br ${categoriaColors[problema.categoria]}`
                      }`}
                    >
                      {resolvido && (
                        <div className="absolute top-2 right-2 bg-green-500 text-white rounded-full p-2">
                          <CheckCircle className="w-5 h-5" />
                        </div>
                      )}

                      <div className="flex items-center gap-3 mb-4">
                        <div className="text-4xl">{categoriaIcons[problema.categoria]}</div>
                        <div>
                          <p className="text-xs text-gray-400 uppercase tracking-wide">{problema.categoria.replace('-', ' & ')}</p>
                          <p className="font-semibold text-white">{problema.titulo}</p>
                        </div>
                      </div>

                      <p className="text-sm text-gray-300 line-clamp-3 mb-4">
                        {problema.descricao}
                      </p>

                      <div className="flex items-center justify-between">
                        <div className="flex items-center gap-2">
                          <Gift className="w-4 h-4 text-yellow-400" />
                          <span className="text-yellow-400 font-bold">{problema.recompensa} 🪙</span>
                        </div>
                        
                        {!resolvido ? (
                          <button
                            onClick={() => handleVerProblema(problema)}
                            className="px-4 py-2 bg-white/10 hover:bg-white/20 text-white rounded-lg transition-all text-sm font-semibold"
                          >
                            Iniciar Missão
                          </button>
                        ) : (
                          <span className="text-green-400 text-sm font-semibold">✓ Resolvido</span>
                        )}
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>

            {/* Dica da Dra. Sofia */}
            <div className="bg-gradient-to-r from-pink-500/10 to-purple-500/10 border-2 border-pink-500/30 rounded-xl p-6">
              <div className="flex items-start gap-4">
                <Sparkles className="w-6 h-6 text-pink-400 flex-shrink-0 mt-1" />
                <div>
                  <h3 className="text-lg font-bold text-white mb-2">💡 Dica da Dra. Sofia</h3>
                  <p className="text-gray-300">
                    "Cada problema que você resolve aqui representa uma pessoa real buscando ajuda. 
                    Ao aprender com essas situações, você não só se prepara para o concurso, 
                    mas também desenvolve <span className="text-pink-400 font-semibold">inteligência emocional</span> e 
                    <span className="text-purple-400 font-semibold"> empatia</span> - habilidades essenciais para qualquer profissão!"
                  </p>
                </div>
              </div>
            </div>
          </div>
        )}

        {/* PROBLEMA - Leitura do Caso */}
        {view === 'problema' && problemaAtual && (
          <div className="p-8">
            <button
              onClick={voltarConsultorio}
              className="flex items-center gap-2 text-gray-400 hover:text-white mb-6 transition-colors"
            >
              <ArrowLeft className="w-5 h-5" />
              Voltar ao Consultório
            </button>

            <div className="max-w-3xl mx-auto">
              {/* Cabeçalho do Caso */}
              <div className={`bg-gradient-to-br ${categoriaColors[problemaAtual.categoria]} rounded-xl p-6 mb-6`}>
                <div className="flex items-center gap-4 mb-4">
                  <div className="text-6xl">{categoriaIcons[problemaAtual.categoria]}</div>
                  <div>
                    <p className="text-sm text-gray-400 uppercase tracking-wide mb-1">Missão #{problemaAtual.id}</p>
                    <h2 className="text-2xl font-bold text-white mb-1">{problemaAtual.titulo}</h2>
                    <p className="text-gray-300 capitalize">{problemaAtual.categoria.replace('-', ' & ')}</p>
                  </div>
                </div>
              </div>

              {/* Relato do Paciente */}
              <div className="bg-[#0D1B2A] rounded-xl p-6 mb-6">
                <div className="flex items-start gap-4 mb-4">
                  <div className="w-12 h-12 rounded-full bg-gray-600 flex items-center justify-center text-2xl">
                    <User className="w-6 h-6 text-gray-300" />
                  </div>
                  <div className="flex-1">
                    <p className="font-semibold text-white mb-1">Missão de Psicologia</p>
                    <p className="text-xs text-gray-400">Hoje às {new Date().getHours()}:{String(new Date().getMinutes()).padStart(2, '0')}</p>
                  </div>
                </div>

                <div className="bg-[#1B2838] rounded-xl p-6">
                  <p className="text-gray-200 leading-relaxed text-lg">
                    {problemaAtual.descricao}
                  </p>
                </div>
              </div>

              {/* Análise da Dra. Sofia */}
              <div className="bg-gradient-to-r from-purple-500/10 to-pink-500/10 border-2 border-purple-500/30 rounded-xl p-6 mb-6">
                <div className="flex items-start gap-4">
                  <div className="text-3xl">👩‍⚕️</div>
                  <div>
                    <p className="font-semibold text-purple-300 mb-2">Análise da Dra. Sofia:</p>
                    <p className="text-gray-300 leading-relaxed">
                      Este é um caso muito comum entre estudantes de concursos. 
                      Transformei esse problema real em uma questão educativa para você. 
                      Ao responder corretamente, você não só ajuda a entender a situação, 
                      mas também aprende algo valioso para sua própria jornada!
                    </p>
                  </div>
                </div>
              </div>

              {/* Recompensa */}
              <div className="bg-gradient-to-r from-yellow-500/10 to-orange-500/10 border-2 border-yellow-500/30 rounded-xl p-6 mb-6">
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-3">
                    <Gift className="w-8 h-8 text-yellow-400" />
                    <div>
                      <p className="text-sm text-gray-400">Recompensa por resolver:</p>
                      <p className="text-2xl font-bold text-yellow-400">{problemaAtual.recompensa} 🪙 + 50 XP</p>
                    </div>
                  </div>
                  <button
                    onClick={handleIniciarQuestao}
                    className="px-6 py-3 bg-gradient-to-r from-purple-500 to-pink-500 hover:from-purple-600 hover:to-pink-600 text-white font-bold rounded-xl transition-all flex items-center gap-2"
                  >
                    <Brain className="w-5 h-5" />
                    Resolver Questão
                  </button>
                </div>
              </div>
            </div>
          </div>
        )}

        {/* QUESTÃO - Resolução */}
        {view === 'questao' && problemaAtual && (
          <div className="p-8">
            <button
              onClick={() => setView('problema')}
              className="flex items-center gap-2 text-gray-400 hover:text-white mb-6 transition-colors"
            >
              <ArrowLeft className="w-5 h-5" />
              Voltar ao Caso
            </button>

            <div className="max-w-3xl mx-auto">
              {/* Header da Questão */}
              <div className="bg-gradient-to-r from-purple-500/20 to-pink-500/20 border-2 border-purple-500/30 rounded-xl p-6 mb-6">
                <div className="flex items-center justify-between mb-4">
                  <div>
                    <p className="text-sm text-gray-400 mb-1">Questão criada por:</p>
                    <p className="text-xl font-bold text-white">Dra. Sofia Montenegro 👩‍⚕️</p>
                  </div>
                  <div className="text-right">
                    <p className="text-sm text-gray-400">Matéria:</p>
                    <p className="text-lg font-bold text-purple-400">{problemaAtual.questaoCriada.materia}</p>
                  </div>
                </div>

                <div className="bg-[#0D1B2A] rounded-xl p-6">
                  <h3 className="text-xl text-white leading-relaxed">
                    {problemaAtual.questaoCriada.enunciado}
                  </h3>
                </div>
              </div>

              {/* Alternativas */}
              <div className="space-y-3 mb-6">
                {problemaAtual.questaoCriada.alternativas.map((alt, index) => {
                  const isSelected = respostaSelecionada === index;
                  const isCorrect = index === problemaAtual.questaoCriada.respostaCorreta;
                  const showResult = mostrarResultado;

                  return (
                    <button
                      key={index}
                      onClick={() => handleResposta(index)}
                      disabled={mostrarResultado || respostaSelecionada !== null}
                      className={`w-full p-5 rounded-xl border-2 transition-all text-left ${
                        showResult && isCorrect
                          ? 'bg-green-500/20 border-green-500 text-white'
                          : showResult && isSelected && !isCorrect
                          ? 'bg-red-500/20 border-red-500 text-white'
                          : isSelected
                          ? 'bg-purple-500/30 border-purple-500 text-white'
                          : 'bg-[#1B2838] border-gray-700 text-gray-300 hover:border-purple-500/50 hover:bg-[#1B2838]/80'
                      } ${(mostrarResultado || respostaSelecionada !== null) ? 'cursor-not-allowed' : 'cursor-pointer'}`}
                    >
                      <span className="font-bold text-lg">{String.fromCharCode(65 + index)})</span> {alt}
                    </button>
                  );
                })}
              </div>

              {/* Explicação após responder */}
              {mostrarResultado && (
                <div className={`rounded-xl p-6 border-2 ${
                  respostaSelecionada === problemaAtual.questaoCriada.respostaCorreta
                    ? 'bg-green-500/10 border-green-500/30'
                    : 'bg-red-500/10 border-red-500/30'
                }`}>
                  <div className="flex items-start gap-4 mb-4">
                    <div className="text-4xl">
                      {respostaSelecionada === problemaAtual.questaoCriada.respostaCorreta ? '🎉' : '💡'}
                    </div>
                    <div className="flex-1">
                      <h3 className={`text-xl font-bold mb-2 ${
                        respostaSelecionada === problemaAtual.questaoCriada.respostaCorreta
                          ? 'text-green-400'
                          : 'text-red-400'
                      }`}>
                        {respostaSelecionada === problemaAtual.questaoCriada.respostaCorreta
                          ? `Parabéns! +${problemaAtual.recompensa} 🪙`
                          : 'Não foi dessa vez...'}
                      </h3>
                      <p className="text-gray-300 leading-relaxed">
                        {problemaAtual.questaoCriada.explicacao}
                      </p>
                    </div>
                  </div>

                  {respostaSelecionada === problemaAtual.questaoCriada.respostaCorreta && (
                    <div className="bg-[#0D1B2A] rounded-lg p-4 mt-4">
                      <p className="text-purple-300 italic">
                        "Excelente! Você não só ganhou moedas, mas também adquiriu conhecimento valioso 
                        que pode aplicar em sua própria vida. Continue assim!" - Dra. Sofia 💜
                      </p>
                    </div>
                  )}

                  <button
                    onClick={voltarConsultorio}
                    className="w-full mt-4 py-4 bg-gradient-to-r from-purple-500 to-pink-500 hover:from-purple-600 hover:to-pink-600 text-white font-bold rounded-xl transition-all"
                  >
                    Voltar ao Consultório
                  </button>
                </div>
              )}
            </div>
          </div>
        )}
      </div>
    </div>
  );
}

function ArrowLeft({ className }: { className?: string }) {
  return (
    <svg className={className} fill="none" viewBox="0 0 24 24" stroke="currentColor">
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
    </svg>
  );
}
