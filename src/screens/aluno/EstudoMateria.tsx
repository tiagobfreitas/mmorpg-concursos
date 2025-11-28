/**
 * 📚 ESTUDO DE MATÉRIA COMPLETO
 * 
 * Sistema de estudos organizados por matéria com:
 * - 3 Níveis: Básico, Intermediário, Difícil
 * - Conteúdo teórico (regras, mapas mentais, vídeos)
 * - Questões com explicação em lousa
 * - Progressão automática de nível
 */

import { useState } from 'react';
import { ArrowLeft, BookOpen, Play, ChevronDown, ChevronUp, Search, Award, TrendingUp, CheckCircle, XCircle, Video, Lightbulb } from 'lucide-react';

interface ConteudoTeorico {
  id: number;
  titulo: string;
  categoria: string;
  descricao: string;
  regras: string[];
  macetes: string[];
  videoUrl?: string;
  mapaMental?: string;
}

interface Questao {
  id: number;
  enunciado: string;
  alternativas: { letra: string; texto: string }[];
  gabarito: string;
  nivel: 'basico' | 'intermediario' | 'dificil';
  explicacaoVideo?: string;
  explicacaoTexto: string;
  topico: string;
}

interface EstudoMateriaProps {
  materia: {
    nome: string;
    icone: string;
    cor: string;
  };
  onVoltar: () => void;
}

export default function EstudoMateria({ materia, onVoltar }: EstudoMateriaProps) {
  const [abaSelecionada, setAbaSelecionada] = useState<'conteudo' | 'questoes'>('conteudo');
  const [nivelAtual, setNivelAtual] = useState<'basico' | 'intermediario' | 'dificil'>('basico');
  const [questaoAtual, setQuestaoAtual] = useState(0);
  const [respostaSelecionada, setRespostaSelecionada] = useState<string | null>(null);
  const [mostrarExplicacao, setMostrarExplicacao] = useState(false);
  const [busca, setBusca] = useState('');
  const [conteudoExpandido, setConteudoExpandido] = useState<number | null>(null);

  // Progresso do aluno (virá do backend)
  const progresso = {
    basico: { total: 50, resolvidas: 35, acertos: 28 },
    intermediario: { total: 40, resolvidas: 15, acertos: 10 },
    dificil: { total: 30, resolvidas: 0, acertos: 0 }
  };

  // Calcular estatísticas gerais
  const totalResolvidas = progresso.basico.resolvidas + progresso.intermediario.resolvidas + progresso.dificil.resolvidas;
  const totalAcertos = progresso.basico.acertos + progresso.intermediario.acertos + progresso.dificil.acertos;
  const percentualAcerto = totalResolvidas > 0 ? Math.round((totalAcertos / totalResolvidas) * 100) : 0;
  const progressoNivelAtual = progresso[nivelAtual];
  const percentualNivelAtual = Math.round((progressoNivelAtual.resolvidas / progressoNivelAtual.total) * 100);

  // Conteúdo teórico de exemplo - Português
  const conteudoTeorico: ConteudoTeorico[] = [
    {
      id: 1,
      titulo: 'Acentuação Gráfica',
      categoria: 'Ortografia',
      descricao: 'Regras de acentuação: oxítonas, paroxítonas e proparoxítonas',
      regras: [
        'Oxítonas: acentuam-se quando terminam em A(S), E(S), O(S), EM, ENS',
        'Paroxítonas: acentuam-se quando NÃO terminam em A(S), E(S), O(S), EM, ENS',
        'Proparoxítonas: TODAS são acentuadas'
      ],
      macetes: [
        '🎯 MACETE: ProparOxítona = TOdas com Ô (todas acentuadas)',
        '📝 DICA: Paroxítona é ao contrário da oxítona!'
      ],
      videoUrl: 'https://youtube.com/watch?v=exemplo'
    },
    {
      id: 2,
      titulo: 'Uso da Crase',
      categoria: 'Sintaxe',
      descricao: 'Quando usar o acento grave indicativo de crase',
      regras: [
        'Crase = A (preposição) + A (artigo)',
        'Só ocorre antes de palavras femininas',
        'Não ocorre antes de verbo, pronome pessoal, masculino'
      ],
      macetes: [
        '🎯 MACETE: Troque por AO. Se ficar AO, use À',
        '📝 EXEMPLO: Vou à escola (Vou AO colégio)',
        '⚠️ NUNCA: à ele, à fazer, à João'
      ]
    },
    {
      id: 3,
      titulo: 'Porquês',
      categoria: 'Ortografia',
      descricao: 'Como usar corretamente por que, porque, por quê, porquê',
      regras: [
        'POR QUE: no início de perguntas ou quando pode substituir por "por qual razão"',
        'PORQUE: resposta, explicação (pois)',
        'POR QUÊ: final de frase (antes de ponto, interrogação, exclamação)',
        'PORQUÊ: substantivo (o porquê, os porquês)'
      ],
      macetes: [
        '🎯 Pergunta no INÍCIO = POR QUE separado',
        '🎯 Pergunta no FIM = POR QUÊ com acento',
        '🎯 Resposta = PORQUE junto',
        '🎯 Substantivo com artigo = PORQUÊ junto e com acento'
      ]
    },
    {
      id: 4,
      titulo: 'Ditongo, Tritongo, Hiato',
      categoria: 'Fonética',
      descricao: 'Encontros vocálicos na mesma sílaba ou em sílabas separadas',
      regras: [
        'Ditongo: 2 vogais na mesma sílaba (pai, mãe, céu)',
        'Tritongo: 3 vogais na mesma sílaba (Paraguai, saguão)',
        'Hiato: 2 vogais em sílabas separadas (sa-í-da, pa-ís)'
      ],
      macetes: [
        '🎯 DItongo = DUas na mesma',
        '🎯 TRItongo = TRÊs na mesma',
        '🎯 HIato = HIsto separadas (separadas mesmo!)'
      ]
    },
    {
      id: 5,
      titulo: 'Dígrafo',
      categoria: 'Fonética',
      descricao: 'Duas letras representando um único som',
      regras: [
        'RR, SS, SC, SÇ, XC, XS: dígrafos consonantais',
        'LH, NH, CH: dígrafos consonantais',
        'QU, GU (seguidos de E ou I): dígrafos',
        'AM, AN, EM, EN, IM, IN, OM, ON, UM, UN: dígrafos vocálicos'
      ],
      macetes: [
        '🎯 2 letras = 1 som',
        '📝 Exemplo: CARRO (RR = um som apenas)',
        '📝 Exemplo: GALINHA (NH = um som apenas)'
      ]
    }
  ];

  // Importar questões FGV reais
  const { questoesBasico: questoesFGVBasico, questoesIntermediario: questoesFGVInter, questoesDificil: questoesFGVDif } = require('../../data/questoes-portugues-fgv');
  
  // Selecionar questões baseado no nível
  const questoesPorNivel = {
    basico: questoesFGVBasico,
    intermediario: questoesFGVInter,
    dificil: questoesFGVDif
  };
  
  const questoes = questoesPorNivel[nivelAtual] || [];

  const questaoFiltrada = questoes[questaoAtual];

  const verificarResposta = () => {
    setMostrarExplicacao(true);
  };

  const proximaQuestao = () => {
    setQuestaoAtual(prev => prev + 1);
    setRespostaSelecionada(null);
    setMostrarExplicacao(false);
  };

  const conteudoFiltrado = conteudoTeorico.filter(c =>
    c.titulo.toLowerCase().includes(busca.toLowerCase()) ||
    c.categoria.toLowerCase().includes(busca.toLowerCase())
  );

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <div className="bg-gradient-to-r from-blue-600 to-indigo-600 px-4 md:px-8 py-6 shadow-lg">
        <div className="max-w-7xl mx-auto">
          <button
            onClick={onVoltar}
            className="flex items-center gap-2 text-white/90 hover:text-white transition-colors mb-4"
          >
            <ArrowLeft className="w-5 h-5" />
            Voltar
          </button>

          <div className="flex items-center justify-between">
            <div className="flex items-center gap-4">
              <div className="w-16 h-16 rounded-2xl bg-white/20 backdrop-blur-sm flex items-center justify-center text-4xl">
                {materia.icone}
              </div>
              <div>
                <h1 className="text-white text-2xl mb-1">{materia.nome}</h1>
                <p className="text-white/80">Sistema completo de estudos com níveis</p>
              </div>
            </div>

            {/* Nível Atual */}
            <div className="bg-white/20 backdrop-blur-sm rounded-xl px-6 py-3">
              <p className="text-white/80 text-sm mb-1">Nível Atual</p>
              <p className="text-white font-bold text-xl capitalize">{nivelAtual}</p>
            </div>
          </div>
        </div>
      </div>

      {/* BARRA DE DESEMPENHO NO TOPO */}
      <div className="bg-white border-b-4 border-blue-500 shadow-lg">
        <div className="max-w-7xl mx-auto px-4 md:px-8 py-6">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
            
            {/* Total de Questões Resolvidas */}
            <div className="bg-gradient-to-br from-blue-50 to-blue-100 rounded-xl p-4 border-2 border-blue-200">
              <div className="flex items-center gap-3">
                <div className="w-12 h-12 rounded-xl bg-blue-500 flex items-center justify-center">
                  <CheckCircle className="w-7 h-7 text-white" />
                </div>
                <div>
                  <p className="text-sm text-blue-600 font-semibold">Questões Resolvidas</p>
                  <p className="text-2xl font-bold text-blue-800">{totalResolvidas}</p>
                </div>
              </div>
            </div>

            {/* Percentual de Acerto Geral */}
            <div className="bg-gradient-to-br from-green-50 to-green-100 rounded-xl p-4 border-2 border-green-200">
              <div className="flex items-center gap-3">
                <div className="w-12 h-12 rounded-xl bg-green-500 flex items-center justify-center">
                  <Award className="w-7 h-7 text-white" />
                </div>
                <div>
                  <p className="text-sm text-green-600 font-semibold">Taxa de Acerto</p>
                  <p className="text-2xl font-bold text-green-800">{percentualAcerto}%</p>
                </div>
              </div>
            </div>

            {/* Progresso no Nível Atual */}
            <div className={`bg-gradient-to-br rounded-xl p-4 border-2 ${
              nivelAtual === 'basico' ? 'from-green-50 to-green-100 border-green-200' :
              nivelAtual === 'intermediario' ? 'from-orange-50 to-orange-100 border-orange-200' :
              'from-red-50 to-red-100 border-red-200'
            }`}>
              <div className="flex items-center gap-3">
                <div className={`w-12 h-12 rounded-xl flex items-center justify-center ${
                  nivelAtual === 'basico' ? 'bg-green-500' :
                  nivelAtual === 'intermediario' ? 'bg-orange-500' :
                  'bg-red-500'
                }`}>
                  <TrendingUp className="w-7 h-7 text-white" />
                </div>
                <div>
                  <p className={`text-sm font-semibold ${
                    nivelAtual === 'basico' ? 'text-green-600' :
                    nivelAtual === 'intermediario' ? 'text-orange-600' :
                    'text-red-600'
                  }`}>Nível {nivelAtual === 'basico' ? 'Básico' : nivelAtual === 'intermediario' ? 'Intermediário' : 'Difícil'}</p>
                  <p className={`text-2xl font-bold ${
                    nivelAtual === 'basico' ? 'text-green-800' :
                    nivelAtual === 'intermediario' ? 'text-orange-800' :
                    'text-red-800'
                  }`}>{progressoNivelAtual.resolvidas}/{progressoNivelAtual.total}</p>
                </div>
              </div>
            </div>

            {/* Acertos no Nível Atual */}
            <div className="bg-gradient-to-br from-purple-50 to-purple-100 rounded-xl p-4 border-2 border-purple-200">
              <div className="flex items-center gap-3">
                <div className="w-12 h-12 rounded-xl bg-purple-500 flex items-center justify-center">
                  <Award className="w-7 h-7 text-white" />
                </div>
                <div>
                  <p className="text-sm text-purple-600 font-semibold">Acertos (Nível Atual)</p>
                  <p className="text-2xl font-bold text-purple-800">
                    {progressoNivelAtual.resolvidas > 0 ? Math.round((progressoNivelAtual.acertos / progressoNivelAtual.resolvidas) * 100) : 0}%
                  </p>
                </div>
              </div>
            </div>
          </div>

          {/* Barra de Progresso Visual */}
          <div className="mt-6 bg-gray-100 rounded-full h-4 overflow-hidden border-2 border-gray-300">
            <div 
              className="h-full bg-gradient-to-r from-blue-500 via-green-500 to-purple-500 transition-all duration-500 flex items-center justify-end pr-2"
              style={{ width: `${percentualNivelAtual}%` }}
            >
              {percentualNivelAtual > 10 && (
                <span className="text-xs font-bold text-white drop-shadow-lg">
                  {percentualNivelAtual}%
                </span>
              )}
            </div>
          </div>

          {/* Mensagem de Progresso */}
          <div className="mt-3 text-center">
            {percentualNivelAtual < 80 ? (
              <p className="text-sm text-gray-600">
                Complete <span className="font-bold text-blue-600">{progressoNivelAtual.total - progressoNivelAtual.resolvidas} questões</span> para desbloquear o próximo nível
              </p>
            ) : (
              <p className="text-sm font-bold text-green-600">
                🎉 Parabéns! Você pode avançar para o próximo nível!
              </p>
            )}
          </div>
        </div>
      </div>

      {/* Seletor de Nível */}
      <div className="max-w-7xl mx-auto px-4 md:px-8 py-6">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-6">
          {/* Básico */}
          <button
            onClick={() => setNivelAtual('basico')}
            className={`p-6 rounded-2xl border-2 transition-all ${
              nivelAtual === 'basico'
                ? 'bg-green-50 border-green-500 shadow-lg'
                : 'bg-white border-gray-200 hover:border-green-300'
            }`}
          >
            <div className="flex items-center gap-3 mb-3">
              <div className="w-12 h-12 rounded-xl bg-green-100 flex items-center justify-center">
                <Award className="w-6 h-6 text-green-600" />
              </div>
              <div className="text-left">
                <h3 className="text-navy font-bold">Básico</h3>
                <p className="text-sm text-muted-foreground">Fundamentos</p>
              </div>
            </div>
            <div className="space-y-2">
              <div className="flex justify-between text-sm">
                <span className="text-muted-foreground">Progresso</span>
                <span className="font-bold text-navy">{progresso.basico.resolvidas}/{progresso.basico.total}</span>
              </div>
              <div className="w-full bg-gray-200 rounded-full h-2">
                <div
                  className="bg-green-500 h-2 rounded-full"
                  style={{ width: `${(progresso.basico.resolvidas / progresso.basico.total) * 100}%` }}
                ></div>
              </div>
              <p className="text-sm text-green-600 font-semibold">
                {Math.round((progresso.basico.acertos / progresso.basico.resolvidas) * 100)}% de acerto
              </p>
            </div>
          </button>

          {/* Intermediário */}
          <button
            onClick={() => setNivelAtual('intermediario')}
            className={`p-6 rounded-2xl border-2 transition-all ${
              nivelAtual === 'intermediario'
                ? 'bg-orange-50 border-orange-500 shadow-lg'
                : 'bg-white border-gray-200 hover:border-orange-300'
            }`}
          >
            <div className="flex items-center gap-3 mb-3">
              <div className="w-12 h-12 rounded-xl bg-orange-100 flex items-center justify-center">
                <TrendingUp className="w-6 h-6 text-orange-600" />
              </div>
              <div className="text-left">
                <h3 className="text-navy font-bold">Intermediário</h3>
                <p className="text-sm text-muted-foreground">Aprofundamento</p>
              </div>
            </div>
            <div className="space-y-2">
              <div className="flex justify-between text-sm">
                <span className="text-muted-foreground">Progresso</span>
                <span className="font-bold text-navy">{progresso.intermediario.resolvidas}/{progresso.intermediario.total}</span>
              </div>
              <div className="w-full bg-gray-200 rounded-full h-2">
                <div
                  className="bg-orange-500 h-2 rounded-full"
                  style={{ width: `${(progresso.intermediario.resolvidas / progresso.intermediario.total) * 100}%` }}
                ></div>
              </div>
              <p className="text-sm text-orange-600 font-semibold">
                {progresso.intermediario.resolvidas > 0 ? Math.round((progresso.intermediario.acertos / progresso.intermediario.resolvidas) * 100) : 0}% de acerto
              </p>
            </div>
          </button>

          {/* Difícil */}
          <button
            onClick={() => setNivelAtual('dificil')}
            className={`p-6 rounded-2xl border-2 transition-all ${
              nivelAtual === 'dificil'
                ? 'bg-red-50 border-red-500 shadow-lg'
                : 'bg-white border-gray-200 hover:border-red-300'
            }`}
          >
            <div className="flex items-center gap-3 mb-3">
              <div className="w-12 h-12 rounded-xl bg-red-100 flex items-center justify-center">
                <Award className="w-6 h-6 text-red-600" />
              </div>
              <div className="text-left">
                <h3 className="text-navy font-bold">Difícil</h3>
                <p className="text-sm text-muted-foreground">Especialista</p>
              </div>
            </div>
            <div className="space-y-2">
              <div className="flex justify-between text-sm">
                <span className="text-muted-foreground">Progresso</span>
                <span className="font-bold text-navy">{progresso.dificil.resolvidas}/{progresso.dificil.total}</span>
              </div>
              <div className="w-full bg-gray-200 rounded-full h-2">
                <div
                  className="bg-red-500 h-2 rounded-full"
                  style={{ width: `${(progresso.dificil.resolvidas / progresso.dificil.total) * 100}%` }}
                ></div>
              </div>
              <p className="text-sm text-red-600 font-semibold">
                {progresso.dificil.resolvidas > 0 ? Math.round((progresso.dificil.acertos / progresso.dificil.resolvidas) * 100) : 0}% de acerto
              </p>
            </div>
          </button>
        </div>

        {/* Tabs */}
        <div className="bg-white rounded-t-2xl border-b-2 border-gray-200 flex">
          <button
            onClick={() => setAbaSelecionada('conteudo')}
            className={`flex-1 px-6 py-4 font-bold transition-colors ${
              abaSelecionada === 'conteudo'
                ? 'text-blue-600 border-b-4 border-blue-600'
                : 'text-gray-500 hover:text-gray-700'
            }`}
          >
            <div className="flex items-center justify-center gap-2">
              <BookOpen className="w-5 h-5" />
              Conteúdo Teórico
            </div>
          </button>
          <button
            onClick={() => setAbaSelecionada('questoes')}
            className={`flex-1 px-6 py-4 font-bold transition-colors ${
              abaSelecionada === 'questoes'
                ? 'text-green-600 border-b-4 border-green-600'
                : 'text-gray-500 hover:text-gray-700'
            }`}
          >
            <div className="flex items-center justify-center gap-2">
              <Play className="w-5 h-5" />
              Resolver Questões
            </div>
          </button>
        </div>

        {/* Conteúdo das Tabs */}
        <div className="bg-white rounded-b-2xl shadow-lg p-6 md:p-8">
          {abaSelecionada === 'conteudo' && (
            <div className="space-y-6">
              {/* Busca */}
              <div className="relative">
                <Search className="w-5 h-5 text-gray-400 absolute left-3 top-1/2 -translate-y-1/2" />
                <input
                  type="text"
                  placeholder="Buscar conteúdo... (ex: crase, acentuação, ditongo)"
                  value={busca}
                  onChange={(e) => setBusca(e.target.value)}
                  className="w-full pl-10 pr-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                />
              </div>

              {/* Lista de Conteúdos */}
              <div className="space-y-4">
                {conteudoFiltrado.map((conteudo) => (
                  <div key={conteudo.id} className="border border-gray-200 rounded-xl overflow-hidden">
                    <button
                      onClick={() => setConteudoExpandido(conteudoExpandido === conteudo.id ? null : conteudo.id)}
                      className="w-full p-4 flex items-center justify-between hover:bg-gray-50 transition-colors"
                    >
                      <div className="flex items-center gap-4 text-left">
                        <div className="w-12 h-12 rounded-xl bg-blue-100 flex items-center justify-center">
                          <BookOpen className="w-6 h-6 text-blue-600" />
                        </div>
                        <div>
                          <h3 className="text-navy font-bold mb-1">{conteudo.titulo}</h3>
                          <p className="text-sm text-muted-foreground">{conteudo.categoria}</p>
                        </div>
                      </div>
                      {conteudoExpandido === conteudo.id ? (
                        <ChevronUp className="w-5 h-5 text-gray-400" />
                      ) : (
                        <ChevronDown className="w-5 h-5 text-gray-400" />
                      )}
                    </button>

                    {conteudoExpandido === conteudo.id && (
                      <div className="p-6 bg-gray-50 border-t border-gray-200 space-y-4">
                        <p className="text-muted-foreground">{conteudo.descricao}</p>

                        {/* Vídeo */}
                        {conteudo.videoUrl && (
                          <div className="bg-white rounded-lg p-4 border border-gray-200">
                            <div className="flex items-center gap-2 mb-3">
                              <Video className="w-5 h-5 text-red-600" />
                              <h4 className="text-navy font-bold">Vídeo Explicativo</h4>
                            </div>
                            <div className="aspect-video bg-gray-200 rounded-lg flex items-center justify-center">
                              <Play className="w-16 h-16 text-gray-400" />
                            </div>
                          </div>
                        )}

                        {/* Regras */}
                        <div className="bg-white rounded-lg p-4 border border-gray-200">
                          <h4 className="text-navy font-bold mb-3 flex items-center gap-2">
                            📚 Regras
                          </h4>
                          <ul className="space-y-2">
                            {conteudo.regras.map((regra, idx) => (
                              <li key={idx} className="flex items-start gap-2">
                                <span className="text-blue-600 font-bold flex-shrink-0">{idx + 1}.</span>
                                <span className="text-muted-foreground">{regra}</span>
                              </li>
                            ))}
                          </ul>
                        </div>

                        {/* Macetes */}
                        <div className="bg-gradient-to-r from-yellow-50 to-orange-50 rounded-lg p-4 border-2 border-yellow-300">
                          <h4 className="text-navy font-bold mb-3 flex items-center gap-2">
                            <Lightbulb className="w-5 h-5 text-yellow-600" />
                            Macetes e Dicas
                          </h4>
                          <ul className="space-y-2">
                            {conteudo.macetes.map((macete, idx) => (
                              <li key={idx} className="text-gray-700 font-semibold">
                                {macete}
                              </li>
                            ))}
                          </ul>
                        </div>
                      </div>
                    )}
                  </div>
                ))}
              </div>
            </div>
          )}

          {abaSelecionada === 'questoes' && questaoFiltrada && (
            <div className="space-y-6">
              {/* Info da Questão */}
              <div className="flex items-center justify-between pb-4 border-b border-gray-200">
                <div>
                  <p className="text-sm text-muted-foreground">Questão {questaoAtual + 1}</p>
                  <p className="text-navy font-bold">Tópico: {questaoFiltrada.topico}</p>
                </div>
                <div className="px-4 py-2 bg-blue-100 text-blue-700 rounded-lg font-bold capitalize">
                  {nivelAtual}
                </div>
              </div>

              {/* Enunciado */}
              <div className="bg-blue-50 border-l-4 border-blue-500 rounded-lg p-6">
                <p className="text-navy">{questaoFiltrada.enunciado}</p>
              </div>

              {/* Alternativas */}
              <div className="space-y-3">
                {questaoFiltrada.alternativas.map((alt) => (
                  <button
                    key={alt.letra}
                    onClick={() => setRespostaSelecionada(alt.letra)}
                    disabled={mostrarExplicacao}
                    className={`w-full p-4 rounded-lg border-2 text-left transition-all ${
                      mostrarExplicacao
                        ? alt.letra === questaoFiltrada.gabarito
                          ? 'bg-green-50 border-green-500'
                          : alt.letra === respostaSelecionada
                          ? 'bg-red-50 border-red-500'
                          : 'bg-gray-50 border-gray-200'
                        : respostaSelecionada === alt.letra
                        ? 'bg-blue-50 border-blue-500'
                        : 'bg-white border-gray-300 hover:border-blue-300'
                    }`}
                  >
                    <div className="flex items-center gap-3">
                      <div
                        className={`w-8 h-8 rounded-full flex items-center justify-center font-bold ${
                          mostrarExplicacao && alt.letra === questaoFiltrada.gabarito
                            ? 'bg-green-500 text-white'
                            : mostrarExplicacao && alt.letra === respostaSelecionada
                            ? 'bg-red-500 text-white'
                            : respostaSelecionada === alt.letra
                            ? 'bg-blue-500 text-white'
                            : 'bg-gray-200 text-gray-700'
                        }`}
                      >
                        {alt.letra}
                      </div>
                      <span className="flex-1">{alt.texto}</span>
                      {mostrarExplicacao && alt.letra === questaoFiltrada.gabarito && (
                        <CheckCircle className="w-6 h-6 text-green-500" />
                      )}
                      {mostrarExplicacao && alt.letra === respostaSelecionada && alt.letra !== questaoFiltrada.gabarito && (
                        <XCircle className="w-6 h-6 text-red-500" />
                      )}
                    </div>
                  </button>
                ))}
              </div>

              {/* Lousa/Quadro com Explicação */}
              {mostrarExplicacao && (
                <div className="bg-gradient-to-br from-gray-800 to-gray-900 rounded-2xl p-6 border-4 border-gray-700 shadow-2xl">
                  <div className="flex items-center gap-3 mb-4 pb-4 border-b border-gray-600">
                    <div className="w-12 h-12 rounded-full bg-white/10 flex items-center justify-center">
                      <Lightbulb className="w-6 h-6 text-yellow-400" />
                    </div>
                    <h3 className="text-white text-xl font-bold">📚 Explicação do Professor</h3>
                  </div>
                  
                  {respostaSelecionada === questaoFiltrada.gabarito ? (
                    <div className="bg-green-500/20 border border-green-500 rounded-lg p-4 mb-4">
                      <p className="text-green-400 font-bold text-lg flex items-center gap-2">
                        <CheckCircle className="w-6 h-6" />
                        Parabéns! Você acertou! 🎉
                      </p>
                    </div>
                  ) : (
                    <div className="bg-red-500/20 border border-red-500 rounded-lg p-4 mb-4">
                      <p className="text-red-400 font-bold text-lg flex items-center gap-2">
                        <XCircle className="w-6 h-6" />
                        Ops! Resposta incorreta. Veja a explicação:
                      </p>
                    </div>
                  )}

                  <div className="bg-white/5 rounded-lg p-6 border border-white/10">
                    <pre className="text-white whitespace-pre-wrap font-mono text-sm leading-relaxed">
                      {questaoFiltrada.explicacao}
                    </pre>
                  </div>
                </div>
              )}

              {/* Botões */}
              <div className="flex items-center gap-4 pt-4 border-t border-gray-200">
                <button
                  onClick={onVoltar}
                  className="px-6 py-3 bg-gray-200 text-gray-700 rounded-lg hover:bg-gray-300 transition-colors font-semibold"
                >
                  ← Voltar
                </button>

                {!mostrarExplicacao ? (
                  <button
                    onClick={verificarResposta}
                    disabled={!respostaSelecionada}
                    className="flex-1 px-6 py-3 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors font-semibold disabled:opacity-50 disabled:cursor-not-allowed"
                  >
                    Verificar Resposta
                  </button>
                ) : (
                  <button
                    onClick={proximaQuestao}
                    className="flex-1 px-6 py-3 bg-green-600 text-white rounded-lg hover:bg-green-700 transition-colors font-semibold"
                  >
                    Próxima Questão →
                  </button>
                )}
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
