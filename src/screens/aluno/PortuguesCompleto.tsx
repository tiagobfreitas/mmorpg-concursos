import { useState } from 'react';
import { ArrowLeft, BookOpen, Target, Award, ChevronRight, CheckCircle, XCircle, Lightbulb, Brain } from 'lucide-react';
import { Button } from '../../components/ui/button';
import { todasQuestoesPortugues, QuestaoPortugues } from '../../data/questoesPortugues';

interface PortuguesCompletoProps {
  navigate: (screen: string) => void;
}

type TelaAtual = 'menu' | 'topicos' | 'questoes' | 'resultado';
type TopicoSelecionado = 'interpretacao' | 'coesao' | 'semantica' | 'acentuacao' | 'crase' | 'regencia' | 'concordancia' | 'pontuacao' | 'verbos' | 'sintaxe';

export default function PortuguesCompleto({ navigate }: PortuguesCompletoProps) {
  const [tela, setTela] = useState<TelaAtual>('menu');
  const [topicoAtivo, setTopicoAtivo] = useState<TopicoSelecionado | null>(null);
  const [nivelAtivo, setNivelAtivo] = useState<'básico' | 'intermediário' | 'difícil'>('básico');
  const [questaoAtual, setQuestaoAtual] = useState(0);
  const [respostaSelecionada, setRespostaSelecionada] = useState<number | null>(null);
  const [mostrarExplicacao, setMostrarExplicacao] = useState(false);
  const [acertos, setAcertos] = useState(0);
  const [erros, setErros] = useState(0);
  const [questoesRespondidas, setQuestoesRespondidas] = useState<string[]>([]);

  const topicos = [
    {
      id: 'interpretacao' as TopicoSelecionado,
      nome: 'Interpretação de Textos',
      icon: '📖',
      cor: 'blue',
      macetes: [
        '✓ FGV nunca inventa - sempre reescreve',
        '✓ Volte ao trecho exato',
        '✓ PORTANTO = conclusão',
        '✓ ENTRETANTO = oposição'
      ]
    },
    {
      id: 'coesao' as TopicoSelecionado,
      nome: 'Coesão e Coerência',
      icon: '🔗',
      cor: 'green',
      macetes: [
        '✓ Coesão = conectivos',
        '✓ Coerência = sentido',
        '✓ MAS = sempre adversativo',
        '✓ Troque o conectivo para testar'
      ]
    },
    {
      id: 'semantica' as TopicoSelecionado,
      nome: 'Semântica',
      icon: '💭',
      cor: 'purple',
      macetes: [
        '✓ Contexto > dicionário',
        '✓ Implícito = inferência',
        '✓ VOLTOU A = já fez antes',
        '✓ Polissemia = mesmo palavra, sentidos diferentes'
      ]
    },
    {
      id: 'acentuacao' as TopicoSelecionado,
      nome: 'Acentuação',
      icon: '´',
      cor: 'yellow',
      macetes: [
        '✓ Oxítona: A, E, O acentua',
        '✓ Paroxítona: EXCETO A, E, O acentua',
        '✓ I, U sozinho = acentua',
        '✓ Ditongo aberto em oxítona = acentua'
      ]
    },
    {
      id: 'crase' as TopicoSelecionado,
      nome: 'Crase',
      icon: '`',
      cor: 'pink',
      macetes: [
        '✓ Troque por AO no masculino',
        '✓ Funciona? Tem crase!',
        '✓ Nunca antes de: verbo, masculino, pronome',
        '✓ Horas = sempre crase'
      ]
    },
    {
      id: 'regencia' as TopicoSelecionado,
      nome: 'Regência',
      icon: '➡️',
      cor: 'indigo',
      macetes: [
        '✓ VISAR assinar = VTD',
        '✓ VISAR almejar = VTI',
        '✓ SEM SE = SEM DE',
        '✓ COM SE = COM DE'
      ]
    },
    {
      id: 'concordancia' as TopicoSelecionado,
      nome: 'Concordância',
      icon: '🤝',
      cor: 'red',
      macetes: [
        '✓ HAVER = sempre singular',
        '✓ QUE = segue antecedente',
        '✓ QUEM = 3ª pessoa',
        '✓ Sujeito manda no verbo'
      ]
    }
  ];

  const questoesFiltradas = todasQuestoesPortugues.filter(q => {
    const topicoMatch = topicoAtivo ? q.topico.toLowerCase().includes(topicoAtivo) : true;
    const nivelMatch = q.nivel === nivelAtivo;
    return topicoMatch && nivelMatch;
  });

  const questaoCorrente = questoesFiltradas[questaoAtual];
  const totalQuestoes = questoesFiltradas.length;

  const confirmarResposta = () => {
    if (respostaSelecionada === null || !questaoCorrente) return;

    const acertou = respostaSelecionada === questaoCorrente.respostaCorreta;
    
    if (acertou) {
      setAcertos(acertos + 1);
    } else {
      setErros(erros + 1);
    }

    setQuestoesRespondidas([...questoesRespondidas, questaoCorrente.id]);
    setMostrarExplicacao(true);
  };

  const proximaQuestao = () => {
    if (questaoAtual < totalQuestoes - 1) {
      setQuestaoAtual(questaoAtual + 1);
      setRespostaSelecionada(null);
      setMostrarExplicacao(false);
    } else {
      setTela('resultado');
    }
  };

  const reiniciar = () => {
    setTela('menu');
    setTopicoAtivo(null);
    setQuestaoAtual(0);
    setRespostaSelecionada(null);
    setMostrarExplicacao(false);
    setAcertos(0);
    setErros(0);
    setQuestoesRespondidas([]);
  };

  const iniciarTopico = (topico: TopicoSelecionado, nivel: 'básico' | 'intermediário' | 'difícil') => {
    setTopicoAtivo(topico);
    setNivelAtivo(nivel);
    setQuestaoAtual(0);
    setRespostaSelecionada(null);
    setMostrarExplicacao(false);
    setAcertos(0);
    setErros(0);
    setQuestoesRespondidas([]);
    setTela('questoes');
  };

  // TELA: MENU PRINCIPAL
  if (tela === 'menu') {
    return (
      <div className="min-h-screen bg-gradient-to-br from-blue-50 to-purple-50 pb-20">
        {/* Header */}
        <div className="bg-gradient-to-r from-blue-600 to-purple-600 px-4 py-6 shadow-lg">
          <div className="max-w-6xl mx-auto">
            <div className="flex items-center gap-3 mb-4">
              <Button
                onClick={() => navigate('modo-estudo')}
                variant="outline"
                size="sm"
                className="bg-white/20 border-white/30 text-white hover:bg-white/30"
              >
                <ArrowLeft className="w-4 h-4 mr-2" />
                Modo Estudo
              </Button>
            </div>

            <div className="text-center text-white">
              <div className="text-5xl mb-3">📝</div>
              <h1 className="text-3xl font-bold mb-2">Português Completo</h1>
              <p className="text-white/90">
                Sistema completo com macetes FGV + questões por nível
              </p>
            </div>
          </div>
        </div>

        {/* Info Banner */}
        <div className="max-w-6xl mx-auto px-4 py-8">
          <div className="bg-gradient-to-r from-yellow-50 to-orange-50 rounded-2xl p-6 border-2 border-yellow-200 mb-8">
            <div className="flex items-start gap-4">
              <div className="text-4xl">🎯</div>
              <div>
                <h3 className="font-bold text-slate-800 mb-2">Metodologia Especial FGV:</h3>
                <ul className="text-sm text-slate-700 space-y-1">
                  <li>✓ Todos os <strong>macetes práticos</strong> organizados por tópico</li>
                  <li>✓ Questões divididas em <strong>3 níveis</strong>: Básico, Intermediário e Difícil</li>
                  <li>✓ <strong>Explicações detalhadas</strong> com macetes para memorizar</li>
                  <li>✓ Estilo <strong>FGV</strong> de cobrança em todas as questões</li>
                </ul>
              </div>
            </div>
          </div>

          {/* Estatísticas Rápidas */}
          <div className="grid md:grid-cols-3 gap-4 mb-8">
            <div className="bg-white rounded-xl p-6 shadow-md">
              <div className="flex items-center gap-3">
                <div className="w-12 h-12 rounded-xl bg-blue-100 flex items-center justify-center">
                  <BookOpen className="w-6 h-6 text-blue-600" />
                </div>
                <div>
                  <p className="text-2xl font-bold text-slate-800">{topicos.length}</p>
                  <p className="text-sm text-slate-600">Tópicos</p>
                </div>
              </div>
            </div>

            <div className="bg-white rounded-xl p-6 shadow-md">
              <div className="flex items-center gap-3">
                <div className="w-12 h-12 rounded-xl bg-green-100 flex items-center justify-center">
                  <Target className="w-6 h-6 text-green-600" />
                </div>
                <div>
                  <p className="text-2xl font-bold text-slate-800">{todasQuestoesPortugues.length}</p>
                  <p className="text-sm text-slate-600">Questões</p>
                </div>
              </div>
            </div>

            <div className="bg-white rounded-xl p-6 shadow-md">
              <div className="flex items-center gap-3">
                <div className="w-12 h-12 rounded-xl bg-yellow-100 flex items-center justify-center">
                  <Award className="w-6 h-6 text-yellow-600" />
                </div>
                <div>
                  <p className="text-2xl font-bold text-slate-800">3</p>
                  <p className="text-sm text-slate-600">Níveis</p>
                </div>
              </div>
            </div>
          </div>

          {/* Tópicos */}
          <div>
            <h2 className="text-xl font-bold text-slate-800 mb-4">📚 Escolha um Tópico:</h2>
            <div className="grid md:grid-cols-2 gap-4">
              {topicos.map((topico) => (
                <div
                  key={topico.id}
                  className={`bg-white rounded-2xl p-6 shadow-md hover:shadow-xl transition-all border-2 ${
                    topico.cor === 'blue' ? 'border-blue-200' :
                    topico.cor === 'green' ? 'border-green-200' :
                    topico.cor === 'purple' ? 'border-purple-200' :
                    topico.cor === 'yellow' ? 'border-yellow-200' :
                    topico.cor === 'pink' ? 'border-pink-200' :
                    topico.cor === 'indigo' ? 'border-indigo-200' :
                    'border-red-200'
                  }`}
                >
                  <div className="flex items-start gap-4 mb-4">
                    <div className={`w-16 h-16 rounded-2xl flex items-center justify-center text-3xl ${
                      topico.cor === 'blue' ? 'bg-blue-100' :
                      topico.cor === 'green' ? 'bg-green-100' :
                      topico.cor === 'purple' ? 'bg-purple-100' :
                      topico.cor === 'yellow' ? 'bg-yellow-100' :
                      topico.cor === 'pink' ? 'bg-pink-100' :
                      topico.cor === 'indigo' ? 'bg-indigo-100' :
                      'bg-red-100'
                    }`}>
                      {topico.icon}
                    </div>
                    <div className="flex-1">
                      <h3 className="text-lg font-bold text-slate-800 mb-2">{topico.nome}</h3>
                      <div className="space-y-1">
                        {topico.macetes.map((macete, idx) => (
                          <p key={idx} className="text-xs text-slate-600">{macete}</p>
                        ))}
                      </div>
                    </div>
                  </div>

                  <div className="flex gap-2">
                    <button
                      onClick={() => iniciarTopico(topico.id, 'básico')}
                      className="flex-1 bg-green-100 hover:bg-green-200 text-green-700 rounded-lg px-3 py-2 text-xs font-semibold transition-colors"
                    >
                      Básico
                    </button>
                    <button
                      onClick={() => iniciarTopico(topico.id, 'intermediário')}
                      className="flex-1 bg-yellow-100 hover:bg-yellow-200 text-yellow-700 rounded-lg px-3 py-2 text-xs font-semibold transition-colors"
                    >
                      Intermediário
                    </button>
                    <button
                      onClick={() => iniciarTopico(topico.id, 'difícil')}
                      className="flex-1 bg-red-100 hover:bg-red-200 text-red-700 rounded-lg px-3 py-2 text-xs font-semibold transition-colors"
                    >
                      Difícil
                    </button>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    );
  }

  // TELA: QUESTÕES
  if (tela === 'questoes' && questaoCorrente) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-slate-50 to-blue-50 pb-20">
        {/* Header Compacto */}
        <div className="bg-gradient-to-r from-blue-600 to-purple-600 px-4 py-4 shadow-lg">
          <div className="max-w-4xl mx-auto">
            <div className="flex items-center justify-between mb-3">
              <Button
                onClick={reiniciar}
                variant="outline"
                size="sm"
                className="bg-white/20 border-white/30 text-white hover:bg-white/30"
              >
                <ArrowLeft className="w-4 h-4 mr-2" />
                Voltar
              </Button>

              <div className="text-white text-center">
                <p className="text-sm font-semibold">{questaoCorrente.topico}</p>
                <p className="text-xs text-white/80">Questão {questaoAtual + 1} de {totalQuestoes}</p>
              </div>

              <div className="flex items-center gap-2">
                <div className="text-white text-right">
                  <p className="text-xs">✓ {acertos}</p>
                </div>
                <div className="text-white text-right">
                  <p className="text-xs">✗ {erros}</p>
                </div>
              </div>
            </div>

            {/* Barra de Progresso */}
            <div className="h-2 bg-white/20 rounded-full overflow-hidden">
              <div
                className="h-full bg-white transition-all duration-300"
                style={{ width: `${((questaoAtual + 1) / totalQuestoes) * 100}%` }}
              />
            </div>
          </div>
        </div>

        {/* Conteúdo */}
        <div className="max-w-3xl mx-auto px-4 py-8">
          {/* Badge de Nível */}
          <div className="flex items-center justify-center gap-3 mb-6">
            <span className={`px-4 py-2 rounded-full text-sm font-semibold ${
              questaoCorrente.nivel === 'básico' ? 'bg-green-100 text-green-700' :
              questaoCorrente.nivel === 'intermediário' ? 'bg-yellow-100 text-yellow-700' :
              'bg-red-100 text-red-700'
            }`}>
              {questaoCorrente.nivel.toUpperCase()}
            </span>
            <span className="px-4 py-2 rounded-full text-sm font-semibold bg-blue-100 text-blue-700">
              {questaoCorrente.bancaEstilo}
            </span>
          </div>

          {/* Enunciado */}
          <div className="bg-white rounded-2xl p-6 shadow-lg mb-6">
            <p className="text-sm text-slate-500 mb-3">{questaoCorrente.subtopico}</p>
            <p className="text-lg text-slate-800 leading-relaxed">
              {questaoCorrente.enunciado}
            </p>
          </div>

          {/* Opções */}
          <div className="space-y-3 mb-6">
            {questaoCorrente.opcoes.map((opcao, index) => {
              const isSelected = respostaSelecionada === index;
              const isCorrect = index === questaoCorrente.respostaCorreta;
              const showResult = mostrarExplicacao;

              return (
                <button
                  key={index}
                  onClick={() => !mostrarExplicacao && setRespostaSelecionada(index)}
                  disabled={mostrarExplicacao}
                  className={`w-full text-left p-4 rounded-xl border-2 transition-all ${
                    showResult && isCorrect
                      ? 'bg-green-50 border-green-500'
                      : showResult && isSelected && !isCorrect
                      ? 'bg-red-50 border-red-500'
                      : isSelected
                      ? 'bg-blue-50 border-blue-500'
                      : 'bg-white border-slate-200 hover:border-blue-300'
                  }`}
                >
                  <div className="flex items-center gap-3">
                    <div className={`w-8 h-8 rounded-full flex items-center justify-center font-semibold ${
                      showResult && isCorrect
                        ? 'bg-green-500 text-white'
                        : showResult && isSelected && !isCorrect
                        ? 'bg-red-500 text-white'
                        : isSelected
                        ? 'bg-blue-500 text-white'
                        : 'bg-slate-100 text-slate-600'
                    }`}>
                      {String.fromCharCode(65 + index)}
                    </div>
                    <p className="flex-1 text-slate-700">{opcao}</p>
                    {showResult && isCorrect && <CheckCircle className="w-5 h-5 text-green-600" />}
                    {showResult && isSelected && !isCorrect && <XCircle className="w-5 h-5 text-red-600" />}
                  </div>
                </button>
              );
            })}
          </div>

          {/* Explicação */}
          {mostrarExplicacao && (
            <div className="space-y-4 mb-6">
              {/* Resultado */}
              <div className={`rounded-2xl p-6 ${
                respostaSelecionada === questaoCorrente.respostaCorreta
                  ? 'bg-green-50 border-2 border-green-200'
                  : 'bg-red-50 border-2 border-red-200'
              }`}>
                <div className="flex items-center gap-3 mb-3">
                  {respostaSelecionada === questaoCorrente.respostaCorreta ? (
                    <>
                      <CheckCircle className="w-6 h-6 text-green-600" />
                      <h3 className="font-bold text-green-800">Resposta Correta! 🎉</h3>
                    </>
                  ) : (
                    <>
                      <XCircle className="w-6 h-6 text-red-600" />
                      <h3 className="font-bold text-red-800">Resposta Incorreta</h3>
                    </>
                  )}
                </div>
                <p className="text-sm text-slate-700 mb-4">{questaoCorrente.explicacao}</p>
                
                {/* Macete */}
                <div className="bg-white rounded-xl p-4 border-2 border-yellow-200">
                  <div className="flex items-start gap-3">
                    <Lightbulb className="w-5 h-5 text-yellow-600 flex-shrink-0 mt-0.5" />
                    <div>
                      <p className="font-semibold text-sm text-yellow-800 mb-1">Macete para Memorizar:</p>
                      <p className="text-sm text-slate-700">{questaoCorrente.macete}</p>
                    </div>
                  </div>
                </div>
              </div>

              {/* Botão Próxima */}
              <button
                onClick={proximaQuestao}
                className="w-full bg-gradient-to-r from-blue-600 to-purple-600 hover:from-blue-700 hover:to-purple-700 text-white rounded-xl p-4 font-semibold transition-all flex items-center justify-center gap-2"
              >
                {questaoAtual < totalQuestoes - 1 ? (
                  <>
                    Próxima Questão
                    <ChevronRight className="w-5 h-5" />
                  </>
                ) : (
                  <>
                    Ver Resultado
                    <Award className="w-5 h-5" />
                  </>
                )}
              </button>
            </div>
          )}

          {/* Botão Confirmar */}
          {!mostrarExplicacao && (
            <button
              onClick={confirmarResposta}
              disabled={respostaSelecionada === null}
              className={`w-full rounded-xl p-4 font-semibold transition-all ${
                respostaSelecionada !== null
                  ? 'bg-gradient-to-r from-blue-600 to-purple-600 hover:from-blue-700 hover:to-purple-700 text-white'
                  : 'bg-slate-200 text-slate-400 cursor-not-allowed'
              }`}
            >
              Confirmar Resposta
            </button>
          )}
        </div>
      </div>
    );
  }

  // TELA: RESULTADO
  if (tela === 'resultado') {
    const aproveitamento = totalQuestoes > 0 ? Math.round((acertos / totalQuestoes) * 100) : 0;

    return (
      <div className="min-h-screen bg-gradient-to-br from-slate-50 to-green-50 pb-20">
        <div className="max-w-2xl mx-auto px-4 py-12">
          <div className="text-center">
            {/* Troféu */}
            <div className="text-8xl mb-6">
              {aproveitamento >= 80 ? '🏆' : aproveitamento >= 60 ? '🎯' : '📚'}
            </div>

            {/* Título */}
            <h1 className="text-4xl font-bold text-slate-800 mb-3">
              {aproveitamento >= 80 ? 'Excelente!' : aproveitamento >= 60 ? 'Bom trabalho!' : 'Continue estudando!'}
            </h1>
            <p className="text-xl text-slate-600 mb-8">
              Você completou {totalQuestoes} questões
            </p>

            {/* Estatísticas */}
            <div className="bg-white rounded-3xl p-8 shadow-2xl mb-8">
              <div className="grid grid-cols-3 gap-6 mb-6">
                <div>
                  <div className="w-16 h-16 rounded-2xl bg-green-100 flex items-center justify-center mx-auto mb-2">
                    <CheckCircle className="w-8 h-8 text-green-600" />
                  </div>
                  <p className="text-3xl font-bold text-green-600">{acertos}</p>
                  <p className="text-sm text-slate-600">Acertos</p>
                </div>

                <div>
                  <div className="w-16 h-16 rounded-2xl bg-red-100 flex items-center justify-center mx-auto mb-2">
                    <XCircle className="w-8 h-8 text-red-600" />
                  </div>
                  <p className="text-3xl font-bold text-red-600">{erros}</p>
                  <p className="text-sm text-slate-600">Erros</p>
                </div>

                <div>
                  <div className="w-16 h-16 rounded-2xl bg-blue-100 flex items-center justify-center mx-auto mb-2">
                    <Target className="w-8 h-8 text-blue-600" />
                  </div>
                  <p className="text-3xl font-bold text-blue-600">{aproveitamento}%</p>
                  <p className="text-sm text-slate-600">Aproveitamento</p>
                </div>
              </div>

              <div className="pt-6 border-t-2 border-slate-100">
                <div className="flex items-center justify-center gap-3">
                  <Award className="w-6 h-6 text-yellow-600" />
                  <p className="text-lg font-semibold text-slate-700">
                    +{acertos * 15} XP e {acertos * 8} moedas ganhos!
                  </p>
                </div>
              </div>
            </div>

            {/* Botões */}
            <div className="space-y-3">
              <button
                onClick={reiniciar}
                className="w-full bg-gradient-to-r from-blue-600 to-purple-600 hover:from-blue-700 hover:to-purple-700 text-white rounded-2xl p-4 font-semibold transition-all"
              >
                Estudar Outro Tópico
              </button>

              <button
                onClick={() => navigate('modo-estudo')}
                className="w-full bg-white border-2 border-slate-200 hover:border-slate-300 text-slate-700 rounded-2xl p-4 font-semibold transition-all"
              >
                Voltar ao Modo Estudo
              </button>
            </div>

            {/* Dica */}
            {aproveitamento < 80 && (
              <div className="mt-8 bg-gradient-to-r from-blue-50 to-purple-50 rounded-2xl p-6 border-2 border-blue-200">
                <div className="flex items-start gap-3">
                  <Brain className="w-6 h-6 text-blue-600 flex-shrink-0" />
                  <div className="text-left">
                    <h3 className="font-bold text-slate-800 mb-2">Dica de Estudo:</h3>
                    <p className="text-sm text-slate-700">
                      Revise os <strong>macetes</strong> de cada tópico! Eles são fundamentais para memorização rápida e acertos na FGV!
                    </p>
                  </div>
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
    );
  }

  return null;
}
