import { useState, useEffect, useRef } from 'react';
import { Trophy, X, Users, Target, Zap, Clock, Skull, Crown, Flame, AlertCircle } from 'lucide-react';
import { useApp } from '../context/AppContext';
import { mockUsers, type MockUser } from '../data/mockCommunityData';
import AvatarDisplay from './AvatarDisplay';
import { getQuestoesAleatorias, getQuestoesPorDificuldade, type QuestaoPortugues } from '../data/todasQuestoes1000';

interface Participante {
  user: MockUser;
  erros: number;
  acertos: number;
  eliminado: boolean;
  respostaAtual?: number;
  tempoResposta?: number;
}

interface Pergunta {
  id: number;
  enunciado: string;
  alternativas: string[];
  respostaCorreta: number;
  materia: string;
}

type GameState = 'convite' | 'aguardando' | 'jogando' | 'finalizado';

interface Resta1Props {
  onClose: () => void;
}

// Gerador de perguntas aleatórias USANDO AS 1000 QUESTÕES DE PORTUGUÊS
const gerarPerguntas = (quantidade: number): Pergunta[] => {
  const perguntas: Pergunta[] = [];
  
  // Pegar questões de português do banco de 1000
  const questoesPortugues = getQuestoesAleatorias(Math.ceil(quantidade * 0.4)); // 40% português
  
  // Converter questões de português para o formato do Resta1
  questoesPortugues.forEach((q, index) => {
    perguntas.push({
      id: index + 1,
      enunciado: `[${q.nivel}] ${q.pergunta}`,
      alternativas: q.alternativas.map(alt => alt.texto),
      respostaCorreta: q.alternativas.findIndex(alt => alt.letra === q.respostaCorreta),
      materia: 'Português'
    });
  });
  
  // Preencher o resto com outras matérias (placeholders)
  const materiasOutras = ['Matemática', 'Direito', 'Informática', 'Atualidades'];
  const restante = quantidade - perguntas.length;
  
  for (let i = 0; i < restante; i++) {
    const materia = materiasOutras[Math.floor(Math.random() * materiasOutras.length)];
    perguntas.push({
      id: perguntas.length + 1,
      enunciado: `Pergunta ${perguntas.length + 1} de ${materia}: ${gerarEnunciado(materia, i)}`,
      alternativas: gerarAlternativas(),
      respostaCorreta: Math.floor(Math.random() * 5),
      materia
    });
  }
  
  // Embaralhar perguntas
  return perguntas.sort(() => Math.random() - 0.5);
};

const gerarEnunciado = (materia: string, index: number): string => {
  const enunciados: Record<string, string[]> = {
    'Português': [
      'Qual é o sinônimo de "efêmero"?',
      'Complete: "Eu _____ ao cinema ontem."',
      'Identifique o sujeito: "Os alunos estudaram muito."',
      'Qual é o plural de "cidadão"?',
      'Qual figura de linguagem: "Aquele rapaz é um leão!"'
    ],
    'Matemática': [
      'Quanto é 15% de 200?',
      'Resolva: 2x + 10 = 30',
      'Qual é a área de um quadrado de lado 5cm?',
      'Quanto é 3² + 4²?',
      'Se 3 laranjas custam R$ 6, quanto custam 7?'
    ],
    'Direito': [
      'Quantos poderes tem a República Federativa do Brasil?',
      'Qual é o período de mandato do Presidente?',
      'Qual artigo da CF trata dos direitos fundamentais?',
      'O que é habeas corpus?',
      'Quem promulga as leis federais?'
    ],
    'Informática': [
      'Qual a tecla de atalho para copiar?',
      'O que significa HTTP?',
      'Qual é a unidade básica de informação?',
      'O que é um firewall?',
      'Qual a extensão de arquivo de planilha Excel?'
    ],
    'Atualidades': [
      'Qual é a capital do Rio de Janeiro?',
      'Em que ano foi a última Copa do Mundo?',
      'Qual é a moeda do Brasil?',
      'Quem é o atual governador do RJ?',
      'Qual órgão fiscaliza o trânsito no Brasil?'
    ]
  };
  
  const lista = enunciados[materia];
  return lista[index % lista.length];
};

const gerarAlternativas = (): string[] => {
  return [
    'Alternativa A',
    'Alternativa B', 
    'Alternativa C',
    'Alternativa D',
    'Alternativa E'
  ];
};

export default function Resta1({ onClose }: Resta1Props) {
  const { user, addCoins } = useApp();
  const [gameState, setGameState] = useState<GameState>('convite');
  const [participantes, setParticipantes] = useState<Participante[]>([]);
  const [perguntas, setPerguntas] = useState<Pergunta[]>([]);
  const [perguntaAtual, setPerguntaAtual] = useState(0);
  const [respostaSelecionada, setRespostaSelecionada] = useState<number | null>(null);
  const [mostrarResultado, setMostrarResultado] = useState(false);
  const [tempoRestante, setTempoRestante] = useState(15);
  const [inicioTempo, setInicioTempo] = useState<number>(0);
  const timerRef = useRef<NodeJS.Timeout | null>(null);

  // Usuários online disponíveis para convidar
  const usuariosOnline = mockUsers.filter(u => u.online);

  useEffect(() => {
    if (gameState === 'jogando' && !mostrarResultado) {
      setTempoRestante(15);
      setInicioTempo(Date.now());
      
      timerRef.current = setInterval(() => {
        setTempoRestante(prev => {
          if (prev <= 1) {
            handleTimeout();
            return 0;
          }
          return prev - 1;
        });
      }, 1000);

      return () => {
        if (timerRef.current) clearInterval(timerRef.current);
      };
    }
  }, [gameState, perguntaAtual, mostrarResultado]);

  const iniciarJogo = () => {
    // Simular usuários aceitando o convite (30-60% dos online)
    const usuariosParticipantes = usuariosOnline
      .slice(0, Math.floor(usuariosOnline.length * (0.3 + Math.random() * 0.3)))
      .map(u => ({
        user: u,
        erros: 0,
        acertos: 0,
        eliminado: false
      }));

    // Adicionar o usuário atual
    const usuarioAtual = mockUsers.find(u => u.id === user.id);
    if (usuarioAtual) {
      usuariosParticipantes.unshift({
        user: usuarioAtual,
        erros: 0,
        acertos: 0,
        eliminado: false
      });
    }

    setParticipantes(usuariosParticipantes);
    setPerguntas(gerarPerguntas(1000));
    setGameState('aguardando');
    
    // Iniciar jogo após 3 segundos
    setTimeout(() => {
      setGameState('jogando');
    }, 3000);
  };

  const handleTimeout = () => {
    if (timerRef.current) clearInterval(timerRef.current);
    
    // Considerar timeout como erro
    if (respostaSelecionada === null) {
      registrarResposta(null);
    }
  };

  const handleResposta = (alternativa: number) => {
    if (mostrarResultado || respostaSelecionada !== null) return;
    
    setRespostaSelecionada(alternativa);
    const tempoDecorrido = (Date.now() - inicioTempo) / 1000;
    
    if (timerRef.current) clearInterval(timerRef.current);
    
    setTimeout(() => {
      registrarResposta(alternativa, tempoDecorrido);
    }, 500);
  };

  const registrarResposta = (resposta: number | null, tempo?: number) => {
    const pergunta = perguntas[perguntaAtual];
    const acertou = resposta === pergunta.respostaCorreta;
    
    setMostrarResultado(true);

    // Atualizar participantes
    setParticipantes(prev => prev.map(p => {
      if (p.user.id === user.id) {
        const novosErros = acertou ? p.erros : p.erros + 1;
        return {
          ...p,
          erros: novosErros,
          acertos: acertou ? p.acertos + 1 : p.acertos,
          eliminado: novosErros >= 10,
          respostaAtual: resposta ?? undefined,
          tempoResposta: tempo
        };
      } else {
        // Simular respostas dos outros jogadores
        const respostaBot = Math.random() < 0.75 ? pergunta.respostaCorreta : Math.floor(Math.random() * 5);
        const acertouBot = respostaBot === pergunta.respostaCorreta;
        const novosErros = acertouBot ? p.erros : p.erros + 1;
        
        return {
          ...p,
          erros: novosErros,
          acertos: acertouBot ? p.acertos + 1 : p.acertos,
          eliminado: novosErros >= 10,
          respostaAtual: respostaBot,
          tempoResposta: 3 + Math.random() * 10
        };
      }
    }));

    // Verificar fim do jogo
    setTimeout(() => {
      const ativosAposResposta = participantes.filter(p => {
        if (p.user.id === user.id) {
          return acertou ? p.erros < 10 : p.erros + 1 < 10;
        }
        return p.erros < 10 && !p.eliminado;
      });

      if (ativosAposResposta.length <= 1) {
        setGameState('finalizado');
        
        // Dar prêmio se ganhou
        if (ativosAposResposta.length === 1 && ativosAposResposta[0].user.id === user.id) {
          addCoins(5000); // Prêmio de 5000 moedas!
        }
      } else {
        proximaPergunta();
      }
    }, 3000);
  };

  const proximaPergunta = () => {
    setMostrarResultado(false);
    setRespostaSelecionada(null);
    setPerguntaAtual(prev => prev + 1);
  };

  const participantesAtivos = participantes.filter(p => !p.eliminado);
  const participantesEliminados = participantes.filter(p => p.eliminado);
  const vencedor = gameState === 'finalizado' ? participantesAtivos[0] : null;
  const voceGanhou = vencedor?.user.id === user.id;

  return (
    <div className="fixed inset-0 bg-black/95 backdrop-blur-sm z-50 flex items-center justify-center p-4">
      <div className="bg-gradient-to-br from-[#1B2838] to-[#0D1B2A] rounded-2xl max-w-6xl w-full max-h-[95vh] overflow-y-auto border-2 border-[#E63946]/50">
        
        {/* TELA DE CONVITE */}
        {gameState === 'convite' && (
          <div className="p-8">
            <div className="text-center mb-8">
              <div className="flex items-center justify-center gap-3 mb-4">
                <Flame className="w-12 h-12 text-[#E63946] animate-pulse" />
                <h1 className="text-4xl md:text-5xl font-bold bg-gradient-to-r from-[#E63946] to-[#FFBE0B] bg-clip-text text-transparent">
                  RESTA 1
                </h1>
                <Flame className="w-12 h-12 text-[#E63946] animate-pulse" />
              </div>
              <p className="text-xl text-gray-300 mb-2">Battle Royale de Conhecimento</p>
              <p className="text-gray-400">1000 perguntas • 10 chances • 1 vencedor</p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
              <div className="bg-gradient-to-br from-[#E63946]/20 to-[#E63946]/5 border-2 border-[#E63946]/30 rounded-xl p-6 text-center">
                <Target className="w-12 h-12 mx-auto mb-3 text-[#E63946]" />
                <h3 className="text-white font-bold mb-2">1000 Perguntas</h3>
                <p className="text-gray-400 text-sm">Perguntas aleatórias de todas as matérias</p>
              </div>

              <div className="bg-gradient-to-br from-[#FFBE0B]/20 to-[#FFBE0B]/5 border-2 border-[#FFBE0B]/30 rounded-xl p-6 text-center">
                <Skull className="w-12 h-12 mx-auto mb-3 text-[#FFBE0B]" />
                <h3 className="text-white font-bold mb-2">10 Chances</h3>
                <p className="text-gray-400 text-sm">Erre 10 vezes e você está eliminado!</p>
              </div>

              <div className="bg-gradient-to-br from-[#3A86FF]/20 to-[#3A86FF]/5 border-2 border-[#3A86FF]/30 rounded-xl p-6 text-center">
                <Crown className="w-12 h-12 mx-auto mb-3 text-[#3A86FF]" />
                <h3 className="text-white font-bold mb-2">Prêmio: 5000 🪙</h3>
                <p className="text-gray-400 text-sm">O último sobrevivente leva tudo!</p>
              </div>
            </div>

            <div className="bg-[#0D1B2A] rounded-xl p-6 mb-6">
              <h3 className="text-white font-bold mb-4 flex items-center gap-2">
                <Users className="w-5 h-5 text-[#3A86FF]" />
                Jogadores Online: {usuariosOnline.length}
              </h3>
              <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-6 gap-3">
                {usuariosOnline.slice(0, 12).map(usuario => (
                  <div key={usuario.id} className="flex items-center gap-2 bg-[#1B2838] rounded-lg p-2">
                    <AvatarDisplay avatar={usuario.avatar} size="xs" online />
                    <span className="text-xs text-white truncate">{usuario.name.split(' ')[0]}</span>
                  </div>
                ))}
              </div>
            </div>

            <div className="flex gap-4">
              <button
                onClick={onClose}
                className="flex-1 py-4 bg-gray-700 hover:bg-gray-600 text-white rounded-xl transition-all flex items-center justify-center gap-2"
              >
                <X className="w-5 h-5" />
                Cancelar
              </button>
              <button
                onClick={iniciarJogo}
                className="flex-1 py-4 bg-gradient-to-r from-[#E63946] to-[#FFBE0B] hover:from-[#C1121F] hover:to-[#F5A623] text-white font-bold rounded-xl transition-all flex items-center justify-center gap-2"
              >
                <Zap className="w-5 h-5" />
                INICIAR BATALHA
              </button>
            </div>
          </div>
        )}

        {/* TELA AGUARDANDO INÍCIO */}
        {gameState === 'aguardando' && (
          <div className="p-8">
            <div className="text-center">
              <div className="text-6xl mb-4 animate-bounce">⚔️</div>
              <h2 className="text-3xl font-bold text-white mb-4">Preparando a batalha...</h2>
              <p className="text-gray-400 mb-8">{participantes.length} ninjas entraram na arena!</p>
              
              <div className="grid grid-cols-2 md:grid-cols-4 gap-3 max-w-4xl mx-auto mb-6">
                {participantes.map(p => (
                  <div key={p.user.id} className="bg-[#1B2838] rounded-lg p-3 border-2 border-[#3A86FF]/30">
                    <AvatarDisplay avatar={p.user.avatar} size="sm" online />
                    <p className="text-white text-sm mt-2 truncate">{p.user.name}</p>
                  </div>
                ))}
              </div>

              <button
                onClick={onClose}
                className="px-6 py-3 bg-red-600 hover:bg-red-700 text-white rounded-xl transition-all flex items-center gap-2 mx-auto font-semibold"
              >
                <X className="w-5 h-5" />
                Cancelar e Voltar
              </button>
            </div>
          </div>
        )}

        {/* TELA DE JOGO */}
        {gameState === 'jogando' && perguntas[perguntaAtual] && (
          <div className="p-6">
            {/* Header */}
            <div className="flex items-center justify-between mb-6">
              <div className="flex items-center gap-4">
                <div className="text-center">
                  <p className="text-xs text-gray-400">Pergunta</p>
                  <p className="text-xl font-bold text-white">{perguntaAtual + 1}/1000</p>
                </div>
                <div className="text-center">
                  <p className="text-xs text-gray-400">Ativos</p>
                  <p className="text-xl font-bold text-green-400">{participantesAtivos.length}</p>
                </div>
                <div className="text-center">
                  <p className="text-xs text-gray-400">Eliminados</p>
                  <p className="text-xl font-bold text-red-400">{participantesEliminados.length}</p>
                </div>
              </div>

              <div className="flex items-center gap-3">
                <div className={`flex items-center gap-2 px-6 py-3 rounded-xl ${
                  tempoRestante <= 5 ? 'bg-red-500/20 border-2 border-red-500' : 'bg-[#3A86FF]/20 border-2 border-[#3A86FF]/30'
                }`}>
                  <Clock className={`w-6 h-6 ${tempoRestante <= 5 ? 'text-red-400 animate-pulse' : 'text-[#3A86FF]'}`} />
                  <span className={`text-2xl font-bold ${tempoRestante <= 5 ? 'text-red-400' : 'text-white'}`}>
                    {tempoRestante}s
                  </span>
                </div>

                <button
                  onClick={() => {
                    if (confirm('Tem certeza que deseja sair da batalha? Você será eliminado!')) {
                      onClose();
                    }
                  }}
                  className="px-4 py-3 bg-red-600 hover:bg-red-700 text-white rounded-xl transition-all flex items-center gap-2 font-semibold"
                  title="Sair da Batalha"
                >
                  <X className="w-5 h-5" />
                  <span className="hidden sm:inline">Sair</span>
                </button>
              </div>
            </div>

            {/* Status do Jogador */}
            <div className="bg-gradient-to-r from-[#E63946]/20 to-[#3A86FF]/20 rounded-xl p-4 mb-6 border-2 border-[#E63946]/30">
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-3">
                  <AvatarDisplay avatar={user.avatar} size="md" />
                  <div>
                    <p className="text-white font-bold">{user.name}</p>
                    <p className="text-sm text-gray-400">{user.vulgo}</p>
                  </div>
                </div>
                <div className="flex gap-4">
                  <div className="text-center">
                    <p className="text-xs text-gray-400">Acertos</p>
                    <p className="text-lg font-bold text-green-400">
                      {participantes.find(p => p.user.id === user.id)?.acertos || 0}
                    </p>
                  </div>
                  <div className="text-center">
                    <p className="text-xs text-gray-400">Erros</p>
                    <div className="flex gap-1">
                      {Array.from({ length: 10 }).map((_, i) => (
                        <div
                          key={i}
                          className={`w-3 h-3 rounded-full ${
                            i < (participantes.find(p => p.user.id === user.id)?.erros || 0)
                              ? 'bg-red-500'
                              : 'bg-gray-600'
                          }`}
                        />
                      ))}
                    </div>
                  </div>
                </div>
              </div>
            </div>

            {/* Pergunta */}
            <div className="bg-[#0D1B2A] rounded-xl p-6 mb-6">
              <div className="flex items-center gap-2 mb-4">
                <div className="bg-[#3A86FF] text-white px-3 py-1 rounded-lg text-sm font-semibold">
                  {perguntas[perguntaAtual].materia}
                </div>
              </div>
              <h3 className="text-xl text-white mb-6">{perguntas[perguntaAtual].enunciado}</h3>

              <div className="grid grid-cols-1 gap-3">
                {perguntas[perguntaAtual].alternativas.map((alt, index) => {
                  const isSelected = respostaSelecionada === index;
                  const isCorrect = index === perguntas[perguntaAtual].respostaCorreta;
                  const showResult = mostrarResultado;

                  return (
                    <button
                      key={index}
                      onClick={() => handleResposta(index)}
                      disabled={mostrarResultado || respostaSelecionada !== null}
                      className={`p-4 rounded-lg border-2 transition-all text-left ${
                        showResult && isCorrect
                          ? 'bg-green-500/20 border-green-500 text-white'
                          : showResult && isSelected && !isCorrect
                          ? 'bg-red-500/20 border-red-500 text-white'
                          : isSelected
                          ? 'bg-[#3A86FF]/30 border-[#3A86FF] text-white'
                          : 'bg-[#1B2838] border-gray-700 text-gray-300 hover:border-[#3A86FF]/50 hover:bg-[#1B2838]/80'
                      } ${(mostrarResultado || respostaSelecionada !== null) ? 'cursor-not-allowed' : 'cursor-pointer'}`}
                    >
                      <span className="font-semibold">{String.fromCharCode(65 + index)})</span> {alt}
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Ranking ao vivo */}
            <div className="bg-[#0D1B2A] rounded-xl p-4">
              <h4 className="text-white font-bold mb-3 flex items-center gap-2">
                <Trophy className="w-5 h-5 text-[#FFBE0B]" />
                TOP 10 Ativos
              </h4>
              <div className="grid grid-cols-2 md:grid-cols-5 gap-2">
                {participantesAtivos
                  .sort((a, b) => b.acertos - a.acertos || a.erros - b.erros)
                  .slice(0, 10)
                  .map((p, index) => (
                    <div
                      key={p.user.id}
                      className={`flex items-center gap-2 p-2 rounded-lg ${
                        p.user.id === user.id ? 'bg-[#E63946]/20 border border-[#E63946]' : 'bg-[#1B2838]'
                      }`}
                    >
                      <span className="text-xs text-gray-400">#{index + 1}</span>
                      <AvatarDisplay avatar={p.user.avatar} size="xs" />
                      <div className="flex-1 min-w-0">
                        <p className="text-xs text-white truncate">{p.user.name.split(' ')[0]}</p>
                        <p className="text-xs text-green-400">{p.acertos} ✓</p>
                      </div>
                    </div>
                  ))}
              </div>
            </div>
          </div>
        )}

        {/* TELA FINAL */}
        {gameState === 'finalizado' && vencedor && (
          <div className="p-8">
            <div className="text-center mb-8">
              {voceGanhou ? (
                <>
                  <div className="text-8xl mb-4 animate-bounce">👑</div>
                  <h2 className="text-4xl md:text-5xl font-bold bg-gradient-to-r from-[#FFBE0B] via-[#E63946] to-[#3A86FF] bg-clip-text text-transparent mb-4">
                    VOCÊ VENCEU!
                  </h2>
                  <p className="text-2xl text-white mb-2">Parabéns, {user.name}!</p>
                  <div className="bg-gradient-to-r from-[#FFBE0B]/20 to-[#FFBE0B]/10 border-2 border-[#FFBE0B] rounded-xl p-6 inline-block">
                    <p className="text-4xl font-bold text-[#FFBE0B]">+5000 🪙</p>
                  </div>
                </>
              ) : (
                <>
                  <div className="text-8xl mb-4">😢</div>
                  <h2 className="text-4xl font-bold text-white mb-4">Você foi eliminado!</h2>
                  <p className="text-xl text-gray-400 mb-4">Mas não desista, treine mais!</p>
                  <div className="bg-[#0D1B2A] rounded-xl p-6 inline-block border-2 border-[#FFBE0B]">
                    <div className="flex items-center gap-3 mb-3">
                      <Crown className="w-8 h-8 text-[#FFBE0B]" />
                      <div>
                        <p className="text-sm text-gray-400">Vencedor</p>
                        <p className="text-xl font-bold text-white">{vencedor.user.name}</p>
                      </div>
                    </div>
                    <AvatarDisplay avatar={vencedor.user.avatar} size="lg" />
                  </div>
                </>
              )}
            </div>

            {/* Estatísticas */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-6">
              <div className="bg-[#0D1B2A] rounded-xl p-4 text-center">
                <p className="text-gray-400 text-sm mb-1">Perguntas Respondidas</p>
                <p className="text-3xl font-bold text-white">{perguntaAtual + 1}</p>
              </div>
              <div className="bg-[#0D1B2A] rounded-xl p-4 text-center">
                <p className="text-gray-400 text-sm mb-1">Total de Participantes</p>
                <p className="text-3xl font-bold text-white">{participantes.length}</p>
              </div>
              <div className="bg-[#0D1B2A] rounded-xl p-4 text-center">
                <p className="text-gray-400 text-sm mb-1">Eliminados</p>
                <p className="text-3xl font-bold text-red-400">{participantesEliminados.length}</p>
              </div>
            </div>

            <button
              onClick={onClose}
              className="w-full py-4 bg-gradient-to-r from-[#E63946] to-[#3A86FF] hover:from-[#C1121F] hover:to-[#0466C8] text-white font-bold rounded-xl transition-all"
            >
              Voltar para Comunidade
            </button>
          </div>
        )}
      </div>
    </div>
  );
}