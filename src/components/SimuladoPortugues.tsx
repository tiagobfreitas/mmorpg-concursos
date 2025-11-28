import { useState, useEffect } from 'react';
import { X, CheckCircle, XCircle, Trophy, Clock, BookOpen, Target, TrendingUp, Award } from 'lucide-react';
import { useApp } from '../context/AppContext';
import { 
  getQuestoesAleatorias,
  getQuestoesPorNivel,
  getQuestoesPorDificuldade,
  type QuestaoPortugues 
} from '../data/todasQuestoes1000';

interface SimuladoPortuguesProps {
  onClose: () => void;
  nivel?: string; // Filtro opcional por nível
  quantidade?: number; // Quantidade de questões (padrão: 50)
}

type ModoSimulado = 'selecao' | 'quiz' | 'resultado';

export default function SimuladoPortugues({ onClose, nivel, quantidade = 50 }: SimuladoPortuguesProps) {
  const { user, addCoins, addXP } = useApp();
  const [modo, setModo] = useState<ModoSimulado>('selecao');
  const [questoes, setQuestoes] = useState<QuestaoPortugues[]>([]);
  const [questaoAtual, setQuestaoAtual] = useState(0);
  const [respostas, setRespostas] = useState<{ [key: number]: string }>({});
  const [respostaSelecionada, setRespostaSelecionada] = useState<string | null>(null);
  const [mostrarExplicacao, setMostrarExplicacao] = useState(false);
  const [tempoInicio, setTempoInicio] = useState<number>(0);
  const [tempoTotal, setTempoTotal] = useState(0);

  const iniciarSimulado = (tipoSimulado: 'aleatorio' | 'facil' | 'medio' | 'dificil' | 'progressivo' | 'nivel') => {
    let questoesSelecionadas: QuestaoPortugues[] = [];

    switch (tipoSimulado) {
      case 'aleatorio':
        questoesSelecionadas = getQuestoesAleatorias(quantidade);
        break;
      case 'facil':
        questoesSelecionadas = [
          ...getQuestoesPorDificuldade(1),
          ...getQuestoesPorDificuldade(2),
          ...getQuestoesPorDificuldade(3)
        ].sort(() => Math.random() - 0.5).slice(0, quantidade);
        break;
      case 'medio':
        questoesSelecionadas = [
          ...getQuestoesPorDificuldade(4),
          ...getQuestoesPorDificuldade(5),
          ...getQuestoesPorDificuldade(6)
        ].sort(() => Math.random() - 0.5).slice(0, quantidade);
        break;
      case 'dificil':
        questoesSelecionadas = [
          ...getQuestoesPorDificuldade(7),
          ...getQuestoesPorDificuldade(8),
          ...getQuestoesPorDificuldade(9),
          ...getQuestoesPorDificuldade(10)
        ].sort(() => Math.random() - 0.5).slice(0, quantidade);
        break;
      case 'progressivo':
        // Mistura de todos os níveis em ordem crescente
        const porNivel = Math.ceil(quantidade / 10);
        for (let i = 1; i <= 10; i++) {
          questoesSelecionadas.push(...getQuestoesPorDificuldade(i).slice(0, porNivel));
        }
        questoesSelecionadas = questoesSelecionadas.slice(0, quantidade);
        break;
      case 'nivel':
        if (nivel) {
          questoesSelecionadas = getQuestoesPorNivel(nivel).sort(() => Math.random() - 0.5).slice(0, quantidade);
        } else {
          questoesSelecionadas = getQuestoesAleatorias(quantidade);
        }
        break;
    }

    setQuestoes(questoesSelecionadas);
    setQuestaoAtual(0);
    setRespostas({});
    setRespostaSelecionada(null);
    setMostrarExplicacao(false);
    setTempoInicio(Date.now());
    setModo('quiz');
  };

  const responder = (letra: string) => {
    if (respostaSelecionada) return; // Já respondeu

    setRespostaSelecionada(letra);
    setRespostas(prev => ({
      ...prev,
      [questaoAtual]: letra
    }));

    // Mostrar explicação automaticamente após responder
    setTimeout(() => {
      setMostrarExplicacao(true);
    }, 500);
  };

  const proximaQuestao = () => {
    if (questaoAtual < questoes.length - 1) {
      setQuestaoAtual(prev => prev + 1);
      setRespostaSelecionada(null);
      setMostrarExplicacao(false);
    } else {
      finalizarSimulado();
    }
  };

  const voltarQuestao = () => {
    if (questaoAtual > 0) {
      setQuestaoAtual(prev => prev - 1);
      setRespostaSelecionada(respostas[questaoAtual - 1] || null);
      setMostrarExplicacao(false);
    }
  };

  const finalizarSimulado = () => {
    const tempo = Math.floor((Date.now() - tempoInicio) / 1000);
    setTempoTotal(tempo);
    setModo('resultado');

    // Calcular acertos
    const acertos = questoes.filter((q, i) => respostas[i] === q.respostaCorreta).length;
    const percentual = (acertos / questoes.length) * 100;

    // Dar recompensas
    const moedasGanhas = Math.floor(acertos * 10);
    const xpGanho = Math.floor(acertos * 5);

    if (moedasGanhas > 0) addCoins(moedasGanhas);
    if (xpGanho > 0) addXP(xpGanho);
  };

  const acertos = questoes.filter((q, i) => respostas[i] === q.respostaCorreta).length;
  const percentualAcerto = questoes.length > 0 ? (acertos / questoes.length) * 100 : 0;

  // TELA DE SELEÇÃO
  if (modo === 'selecao') {
    return (
      <div className="fixed inset-0 bg-black/90 backdrop-blur-sm z-50 flex items-center justify-center p-4">
        <div className="bg-gradient-to-br from-[#0D1B2A] to-[#1B2838] rounded-2xl max-w-4xl w-full max-h-[90vh] overflow-y-auto border-2 border-blue-500/30">
          <div className="p-6 md:p-8">
            {/* Header */}
            <div className="flex items-center justify-between mb-6">
              <div>
                <h1 className="text-3xl md:text-4xl font-bold bg-gradient-to-r from-blue-400 to-purple-400 bg-clip-text text-transparent mb-2">
                  📝 Simulado de Português
                </h1>
                <p className="text-gray-400">Escolha o tipo de simulado e comece a treinar!</p>
              </div>
              <button
                onClick={onClose}
                className="p-2 hover:bg-white/10 rounded-lg transition-all"
              >
                <X className="w-6 h-6 text-gray-400" />
              </button>
            </div>

            {/* Informação */}
            <div className="bg-blue-500/10 border border-blue-500/30 rounded-xl p-4 mb-6">
              <div className="flex items-start gap-3">
                <BookOpen className="w-6 h-6 text-blue-400 mt-1 flex-shrink-0" />
                <div>
                  <h3 className="text-white font-semibold mb-1">1000 Questões Disponíveis!</h3>
                  <p className="text-gray-400 text-sm">
                    Banco completo de questões de Português do nível CA (Alfabetização) até 3º Ano do Ensino Médio.
                    Todas com explicações pedagógicas detalhadas!
                  </p>
                </div>
              </div>
            </div>

            {/* Opções de Simulado */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {/* Aleatório */}
              <button
                onClick={() => iniciarSimulado('aleatorio')}
                className="bg-gradient-to-br from-blue-500/20 to-blue-500/5 border-2 border-blue-500/30 rounded-xl p-6 text-left hover:border-blue-500 transition-all group"
              >
                <div className="flex items-start gap-4">
                  <div className="bg-blue-500 p-3 rounded-lg group-hover:scale-110 transition-transform">
                    <Target className="w-6 h-6 text-white" />
                  </div>
                  <div className="flex-1">
                    <h3 className="text-white font-bold text-lg mb-1">Aleatório</h3>
                    <p className="text-gray-400 text-sm mb-3">
                      {quantidade} questões aleatórias de todos os níveis
                    </p>
                    <div className="flex items-center gap-2 text-xs">
                      <span className="bg-blue-500/20 text-blue-400 px-2 py-1 rounded">Todos os níveis</span>
                      <span className="bg-purple-500/20 text-purple-400 px-2 py-1 rounded">Variado</span>
                    </div>
                  </div>
                </div>
              </button>

              {/* Fácil */}
              <button
                onClick={() => iniciarSimulado('facil')}
                className="bg-gradient-to-br from-green-500/20 to-green-500/5 border-2 border-green-500/30 rounded-xl p-6 text-left hover:border-green-500 transition-all group"
              >
                <div className="flex items-start gap-4">
                  <div className="bg-green-500 p-3 rounded-lg group-hover:scale-110 transition-transform">
                    <Award className="w-6 h-6 text-white" />
                  </div>
                  <div className="flex-1">
                    <h3 className="text-white font-bold text-lg mb-1">Nível Fácil</h3>
                    <p className="text-gray-400 text-sm mb-3">
                      Questões de dificuldade 1-3 (CA até 2ª Série)
                    </p>
                    <div className="flex items-center gap-2 text-xs">
                      <span className="bg-green-500/20 text-green-400 px-2 py-1 rounded">⭐ Iniciante</span>
                    </div>
                  </div>
                </div>
              </button>

              {/* Médio */}
              <button
                onClick={() => iniciarSimulado('medio')}
                className="bg-gradient-to-br from-yellow-500/20 to-yellow-500/5 border-2 border-yellow-500/30 rounded-xl p-6 text-left hover:border-yellow-500 transition-all group"
              >
                <div className="flex items-start gap-4">
                  <div className="bg-yellow-500 p-3 rounded-lg group-hover:scale-110 transition-transform">
                    <TrendingUp className="w-6 h-6 text-white" />
                  </div>
                  <div className="flex-1">
                    <h3 className="text-white font-bold text-lg mb-1">Nível Médio</h3>
                    <p className="text-gray-400 text-sm mb-3">
                      Questões de dificuldade 4-6 (3ª Série até 7º Ano)
                    </p>
                    <div className="flex items-center gap-2 text-xs">
                      <span className="bg-yellow-500/20 text-yellow-400 px-2 py-1 rounded">⭐⭐ Intermediário</span>
                    </div>
                  </div>
                </div>
              </button>

              {/* Difícil */}
              <button
                onClick={() => iniciarSimulado('dificil')}
                className="bg-gradient-to-br from-red-500/20 to-red-500/5 border-2 border-red-500/30 rounded-xl p-6 text-left hover:border-red-500 transition-all group"
              >
                <div className="flex items-start gap-4">
                  <div className="bg-red-500 p-3 rounded-lg group-hover:scale-110 transition-transform">
                    <Trophy className="w-6 h-6 text-white" />
                  </div>
                  <div className="flex-1">
                    <h3 className="text-white font-bold text-lg mb-1">Nível Difícil</h3>
                    <p className="text-gray-400 text-sm mb-3">
                      Questões de dificuldade 7-10 (8º Ano até 3º EM)
                    </p>
                    <div className="flex items-center gap-2 text-xs">
                      <span className="bg-red-500/20 text-red-400 px-2 py-1 rounded">⭐⭐⭐ Avançado</span>
                    </div>
                  </div>
                </div>
              </button>

              {/* Progressivo */}
              <button
                onClick={() => iniciarSimulado('progressivo')}
                className="bg-gradient-to-br from-purple-500/20 to-purple-500/5 border-2 border-purple-500/30 rounded-xl p-6 text-left hover:border-purple-500 transition-all group md:col-span-2"
              >
                <div className="flex items-start gap-4">
                  <div className="bg-purple-500 p-3 rounded-lg group-hover:scale-110 transition-transform">
                    <TrendingUp className="w-6 h-6 text-white" />
                  </div>
                  <div className="flex-1">
                    <h3 className="text-white font-bold text-lg mb-1">Simulado Progressivo</h3>
                    <p className="text-gray-400 text-sm mb-3">
                      Começa fácil e vai ficando mais difícil gradualmente. Ideal para treino completo!
                    </p>
                    <div className="flex items-center gap-2 text-xs">
                      <span className="bg-green-500/20 text-green-400 px-2 py-1 rounded">Iniciante</span>
                      <span className="text-gray-500">→</span>
                      <span className="bg-yellow-500/20 text-yellow-400 px-2 py-1 rounded">Intermediário</span>
                      <span className="text-gray-500">→</span>
                      <span className="bg-red-500/20 text-red-400 px-2 py-1 rounded">Avançado</span>
                    </div>
                  </div>
                </div>
              </button>
            </div>
          </div>
        </div>
      </div>
    );
  }

  // TELA DE QUIZ
  if (modo === 'quiz' && questoes[questaoAtual]) {
    const questao = questoes[questaoAtual];
    const jaRespondeu = respostaSelecionada !== null;

    return (
      <div className="fixed inset-0 bg-black/90 backdrop-blur-sm z-50 flex items-center justify-center p-4">
        <div className="bg-gradient-to-br from-[#0D1B2A] to-[#1B2838] rounded-2xl max-w-4xl w-full max-h-[90vh] overflow-y-auto border-2 border-blue-500/30">
          <div className="p-6">
            {/* Header */}
            <div className="flex items-center justify-between mb-6">
              <div className="flex items-center gap-4">
                <div className="text-center">
                  <p className="text-xs text-gray-400">Questão</p>
                  <p className="text-xl font-bold text-white">{questaoAtual + 1}/{questoes.length}</p>
                </div>
                <div className="text-center">
                  <p className="text-xs text-gray-400">Acertos</p>
                  <p className="text-xl font-bold text-green-400">{acertos}</p>
                </div>
                <div className="text-center">
                  <p className="text-xs text-gray-400">%</p>
                  <p className="text-xl font-bold text-blue-400">{percentualAcerto.toFixed(0)}%</p>
                </div>
              </div>

              <button
                onClick={() => {
                  if (confirm('Tem certeza que deseja sair? Seu progresso será perdido!')) {
                    onClose();
                  }
                }}
                className="p-2 hover:bg-white/10 rounded-lg transition-all"
              >
                <X className="w-6 h-6 text-gray-400" />
              </button>
            </div>

            {/* Info da Questão */}
            <div className="flex items-center gap-2 mb-4">
              <span className="bg-blue-500 text-white px-3 py-1 rounded-lg text-sm font-semibold">
                {questao.nivel}
              </span>
              <span className="bg-purple-500 text-white px-3 py-1 rounded-lg text-sm">
                {questao.topico}
              </span>
              <span className="bg-yellow-500 text-white px-3 py-1 rounded-lg text-sm flex items-center gap-1">
                {'⭐'.repeat(questao.dificuldade)}
              </span>
            </div>

            {/* Pergunta */}
            <div className="bg-[#0D1B2A] rounded-xl p-6 mb-6">
              <h3 className="text-xl text-white leading-relaxed">{questao.pergunta}</h3>
            </div>

            {/* Alternativas */}
            <div className="space-y-3 mb-6">
              {questao.alternativas.map(alt => {
                const isSelected = respostaSelecionada === alt.letra;
                const isCorrect = alt.letra === questao.respostaCorreta;
                const showResult = jaRespondeu;

                return (
                  <button
                    key={alt.letra}
                    onClick={() => responder(alt.letra)}
                    disabled={jaRespondeu}
                    className={`w-full p-4 rounded-xl border-2 transition-all text-left ${
                      showResult && isCorrect
                        ? 'bg-green-500/20 border-green-500 text-white'
                        : showResult && isSelected && !isCorrect
                        ? 'bg-red-500/20 border-red-500 text-white'
                        : isSelected
                        ? 'bg-blue-500/30 border-blue-500 text-white'
                        : 'bg-[#1B2838] border-gray-700 text-gray-300 hover:border-blue-500/50 hover:bg-[#1B2838]/80'
                    } ${jaRespondeu ? 'cursor-not-allowed' : 'cursor-pointer'}`}
                  >
                    <div className="flex items-start gap-3">
                      <span className="font-bold text-lg">{alt.letra})</span>
                      <span className="flex-1">{alt.texto}</span>
                      {showResult && isCorrect && <CheckCircle className="w-6 h-6 text-green-400 flex-shrink-0" />}
                      {showResult && isSelected && !isCorrect && <XCircle className="w-6 h-6 text-red-400 flex-shrink-0" />}
                    </div>
                  </button>
                );
              })}
            </div>

            {/* Explicação */}
            {mostrarExplicacao && (
              <div className={`rounded-xl p-6 mb-6 border-2 ${
                respostaSelecionada === questao.respostaCorreta
                  ? 'bg-green-500/10 border-green-500/30'
                  : 'bg-red-500/10 border-red-500/30'
              }`}>
                <div className="flex items-start gap-3 mb-3">
                  {respostaSelecionada === questao.respostaCorreta ? (
                    <CheckCircle className="w-6 h-6 text-green-400 flex-shrink-0" />
                  ) : (
                    <XCircle className="w-6 h-6 text-red-400 flex-shrink-0" />
                  )}
                  <div className="flex-1">
                    <h4 className="text-white font-bold mb-2">
                      {respostaSelecionada === questao.respostaCorreta ? 'Correto!' : 'Incorreto!'}
                    </h4>
                    <p className="text-gray-300 leading-relaxed">{questao.explicacao}</p>
                  </div>
                </div>
              </div>
            )}

            {/* Navegação */}
            <div className="flex gap-3">
              <button
                onClick={voltarQuestao}
                disabled={questaoAtual === 0}
                className="px-6 py-3 bg-gray-700 hover:bg-gray-600 disabled:bg-gray-800 disabled:opacity-50 text-white rounded-xl transition-all disabled:cursor-not-allowed"
              >
                ← Anterior
              </button>
              <button
                onClick={proximaQuestao}
                disabled={!jaRespondeu}
                className="flex-1 px-6 py-3 bg-gradient-to-r from-blue-500 to-purple-500 hover:from-blue-600 hover:to-purple-600 disabled:from-gray-700 disabled:to-gray-700 disabled:opacity-50 text-white font-bold rounded-xl transition-all disabled:cursor-not-allowed"
              >
                {questaoAtual === questoes.length - 1 ? 'Finalizar →' : 'Próxima →'}
              </button>
            </div>
          </div>
        </div>
      </div>
    );
  }

  // TELA DE RESULTADO
  if (modo === 'resultado') {
    const erros = questoes.length - acertos;
    const tempoMedioSegundos = tempoTotal / questoes.length;
    const minutos = Math.floor(tempoTotal / 60);
    const segundos = tempoTotal % 60;

    return (
      <div className="fixed inset-0 bg-black/90 backdrop-blur-sm z-50 flex items-center justify-center p-4">
        <div className="bg-gradient-to-br from-[#0D1B2A] to-[#1B2838] rounded-2xl max-w-4xl w-full max-h-[90vh] overflow-y-auto border-2 border-blue-500/30">
          <div className="p-8">
            {/* Header */}
            <div className="text-center mb-8">
              <div className="text-6xl mb-4">
                {percentualAcerto >= 90 ? '🏆' : percentualAcerto >= 70 ? '🎉' : percentualAcerto >= 50 ? '👍' : '📚'}
              </div>
              <h2 className="text-4xl font-bold text-white mb-2">Simulado Concluído!</h2>
              <p className="text-gray-400">Veja seu desempenho abaixo</p>
            </div>

            {/* Estatísticas */}
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-8">
              <div className="bg-[#0D1B2A] rounded-xl p-4 text-center border-2 border-blue-500/20">
                <Trophy className="w-8 h-8 text-blue-400 mx-auto mb-2" />
                <p className="text-3xl font-bold text-white">{acertos}</p>
                <p className="text-sm text-gray-400">Acertos</p>
              </div>
              <div className="bg-[#0D1B2A] rounded-xl p-4 text-center border-2 border-red-500/20">
                <XCircle className="w-8 h-8 text-red-400 mx-auto mb-2" />
                <p className="text-3xl font-bold text-white">{erros}</p>
                <p className="text-sm text-gray-400">Erros</p>
              </div>
              <div className="bg-[#0D1B2A] rounded-xl p-4 text-center border-2 border-green-500/20">
                <Target className="w-8 h-8 text-green-400 mx-auto mb-2" />
                <p className="text-3xl font-bold text-white">{percentualAcerto.toFixed(1)}%</p>
                <p className="text-sm text-gray-400">Aproveitamento</p>
              </div>
              <div className="bg-[#0D1B2A] rounded-xl p-4 text-center border-2 border-purple-500/20">
                <Clock className="w-8 h-8 text-purple-400 mx-auto mb-2" />
                <p className="text-3xl font-bold text-white">{minutos}:{segundos.toString().padStart(2, '0')}</p>
                <p className="text-sm text-gray-400">Tempo Total</p>
              </div>
            </div>

            {/* Recompensas */}
            <div className="bg-gradient-to-r from-yellow-500/20 to-yellow-500/10 border-2 border-yellow-500/30 rounded-xl p-6 mb-8">
              <h3 className="text-white font-bold text-lg mb-4 flex items-center gap-2">
                <Award className="w-6 h-6 text-yellow-400" />
                Recompensas Ganhas
              </h3>
              <div className="grid grid-cols-2 gap-4">
                <div className="text-center">
                  <p className="text-3xl font-bold text-yellow-400">+{acertos * 10} 🪙</p>
                  <p className="text-sm text-gray-400">Moedas</p>
                </div>
                <div className="text-center">
                  <p className="text-3xl font-bold text-blue-400">+{acertos * 5} ⭐</p>
                  <p className="text-sm text-gray-400">XP</p>
                </div>
              </div>
            </div>

            {/* Análise por Nível */}
            <div className="bg-[#0D1B2A] rounded-xl p-6 mb-6 border-2 border-gray-700">
              <h3 className="text-white font-bold mb-4">Desempenho por Nível</h3>
              <div className="space-y-2">
                {['CA', '1ª Série', '2ª Série', '3ª Série'].map(nv => {
                  const questoesDoNivel = questoes.filter(q => q.nivel === nv);
                  if (questoesDoNivel.length === 0) return null;
                  
                  const acertosNivel = questoesDoNivel.filter((q, i) => respostas[questoes.indexOf(q)] === q.respostaCorreta).length;
                  const percentualNivel = (acertosNivel / questoesDoNivel.length) * 100;

                  return (
                    <div key={nv}>
                      <div className="flex items-center justify-between mb-1">
                        <span className="text-sm text-gray-400">{nv}</span>
                        <span className="text-sm text-white">{acertosNivel}/{questoesDoNivel.length}</span>
                      </div>
                      <div className="w-full bg-gray-700 rounded-full h-2">
                        <div
                          className="bg-gradient-to-r from-blue-500 to-purple-500 h-2 rounded-full transition-all"
                          style={{ width: `${percentualNivel}%` }}
                        />
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>

            {/* Botões */}
            <div className="flex gap-4">
              <button
                onClick={onClose}
                className="flex-1 py-4 bg-gray-700 hover:bg-gray-600 text-white font-bold rounded-xl transition-all"
              >
                Voltar
              </button>
              <button
                onClick={() => {
                  setModo('selecao');
                  setQuestoes([]);
                  setRespostas({});
                }}
                className="flex-1 py-4 bg-gradient-to-r from-blue-500 to-purple-500 hover:from-blue-600 hover:to-purple-600 text-white font-bold rounded-xl transition-all"
              >
                Novo Simulado
              </button>
            </div>
          </div>
        </div>
      </div>
    );
  }

  return null;
}
