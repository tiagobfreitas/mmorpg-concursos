import { useState } from 'react';
import { ArrowLeft, BookOpen, Brain, Trophy, Zap, RotateCcw, Check, X, ChevronRight } from 'lucide-react';
import { Button } from '../../components/ui/button';
import { todasFlashcards, categoriasFlashcards, Flashcard } from '../../data/flashcardsData';

interface FlashcardsProps {
  navigate: (screen: string) => void;
}

type EstudoStatus = 'idle' | 'estudando' | 'concluido';

export default function Flashcards({ navigate }: FlashcardsProps) {
  const [categoriaAtiva, setCategoriaAtiva] = useState<string | null>(null);
  const [modoEstudo, setModoEstudo] = useState<EstudoStatus>('idle');
  const [cardAtual, setCardAtual] = useState(0);
  const [virado, setVirado] = useState(false);
  const [acertos, setAcertos] = useState(0);
  const [erros, setErros] = useState(0);
  const [cartasRevisadas, setCartasRevisadas] = useState<string[]>([]);

  // Filtrar cards por categoria
  const cardsParaEstudar = categoriaAtiva
    ? todasFlashcards.filter(card => card.categoria === categoriaAtiva)
    : [];

  const cardCorrente = cardsParaEstudar[cardAtual];
  const totalCards = cardsParaEstudar.length;
  const progresso = totalCards > 0 ? ((cartasRevisadas.length / totalCards) * 100) : 0;

  const iniciarEstudo = (categoria: string) => {
    setCategoriaAtiva(categoria);
    setModoEstudo('estudando');
    setCardAtual(0);
    setVirado(false);
    setAcertos(0);
    setErros(0);
    setCartasRevisadas([]);
  };

  const virarCard = () => {
    setVirado(!virado);
  };

  const marcarResposta = (acertou: boolean) => {
    if (!cardCorrente) return;

    // Adiciona aos revisados
    if (!cartasRevisadas.includes(cardCorrente.id)) {
      setCartasRevisadas([...cartasRevisadas, cardCorrente.id]);
    }

    // Atualiza estatísticas
    if (acertou) {
      setAcertos(acertos + 1);
    } else {
      setErros(erros + 1);
    }

    // Próximo card ou finaliza
    if (cardAtual < totalCards - 1) {
      setTimeout(() => {
        setCardAtual(cardAtual + 1);
        setVirado(false);
      }, 300);
    } else {
      setTimeout(() => {
        setModoEstudo('concluido');
      }, 500);
    }
  };

  const reiniciarEstudo = () => {
    setCardAtual(0);
    setVirado(false);
    setAcertos(0);
    setErros(0);
    setCartasRevisadas([]);
    setModoEstudo('estudando');
  };

  const voltarParaCategorias = () => {
    setModoEstudo('idle');
    setCategoriaAtiva(null);
  };

  // Tela de Seleção de Categoria
  if (modoEstudo === 'idle') {
    return (
      <div className="min-h-screen bg-gradient-to-br from-slate-50 to-purple-50 pb-20">
        {/* Header */}
        <div className="bg-gradient-to-r from-purple-600 to-pink-600 px-4 py-6 shadow-lg">
          <div className="max-w-6xl mx-auto">
            <div className="flex items-center gap-3 mb-4">
              <Button
                onClick={() => navigate('home')}
                variant="outline"
                size="sm"
                className="bg-white/20 border-white/30 text-white hover:bg-white/30"
              >
                <ArrowLeft className="w-4 h-4 mr-2" />
                Voltar
              </Button>
            </div>

            <div className="text-center text-white">
              <div className="text-5xl mb-3">🎴</div>
              <h1 className="text-3xl font-bold mb-2">Flashcards</h1>
              <p className="text-white/90">
                Aprenda rápido com repetição espaçada
              </p>
            </div>
          </div>
        </div>

        {/* Main Content */}
        <div className="max-w-4xl mx-auto px-4 py-8">
          {/* Info Card */}
          <div className="bg-white rounded-2xl p-6 shadow-lg mb-8">
            <div className="flex items-start gap-4">
              <div className="text-4xl">💡</div>
              <div>
                <h3 className="font-bold text-slate-800 mb-2">Como funcionam os Flashcards:</h3>
                <ul className="text-sm text-slate-700 space-y-1">
                  <li>✓ Escolha uma <strong>categoria</strong> para estudar</li>
                  <li>✓ Leia a <strong>pergunta</strong> (frente do card)</li>
                  <li>✓ Tente <strong>responder mentalmente</strong></li>
                  <li>✓ Vire o card para ver a <strong>resposta</strong></li>
                  <li>✓ Marque se <strong>acertou ✓</strong> ou <strong>errou ✗</strong></li>
                </ul>
              </div>
            </div>
          </div>

          {/* Estatísticas Gerais */}
          <div className="grid md:grid-cols-3 gap-4 mb-8">
            <div className="bg-white rounded-xl p-6 shadow-md">
              <div className="flex items-center gap-3 mb-2">
                <div className="w-12 h-12 rounded-xl bg-blue-100 flex items-center justify-center">
                  <BookOpen className="w-6 h-6 text-blue-600" />
                </div>
                <div>
                  <p className="text-2xl font-bold text-slate-800">{todasFlashcards.length}</p>
                  <p className="text-sm text-slate-600">Total de Cards</p>
                </div>
              </div>
            </div>

            <div className="bg-white rounded-xl p-6 shadow-md">
              <div className="flex items-center gap-3 mb-2">
                <div className="w-12 h-12 rounded-xl bg-green-100 flex items-center justify-center">
                  <Brain className="w-6 h-6 text-green-600" />
                </div>
                <div>
                  <p className="text-2xl font-bold text-slate-800">{categoriasFlashcards.length}</p>
                  <p className="text-sm text-slate-600">Categorias</p>
                </div>
              </div>
            </div>

            <div className="bg-white rounded-xl p-6 shadow-md">
              <div className="flex items-center gap-3 mb-2">
                <div className="w-12 h-12 rounded-xl bg-yellow-100 flex items-center justify-center">
                  <Trophy className="w-6 h-6 text-yellow-600" />
                </div>
                <div>
                  <p className="text-2xl font-bold text-slate-800">0</p>
                  <p className="text-sm text-slate-600">Cards Dominados</p>
                </div>
              </div>
            </div>
          </div>

          {/* Categorias */}
          <div>
            <h2 className="text-xl font-bold text-slate-800 mb-4">📚 Escolha uma Categoria:</h2>
            <div className="grid md:grid-cols-2 gap-4">
              {categoriasFlashcards.map((cat) => (
                <button
                  key={cat.nome}
                  onClick={() => iniciarEstudo(cat.nome)}
                  className={`bg-white rounded-2xl p-6 shadow-md hover:shadow-xl transition-all text-left group border-2 ${
                    cat.cor === 'blue' ? 'border-blue-200 hover:border-blue-400' :
                    cat.cor === 'green' ? 'border-green-200 hover:border-green-400' :
                    'border-purple-200 hover:border-purple-400'
                  }`}
                >
                  <div className="flex items-center justify-between mb-4">
                    <div className={`w-16 h-16 rounded-2xl flex items-center justify-center text-3xl ${
                      cat.cor === 'blue' ? 'bg-blue-100' :
                      cat.cor === 'green' ? 'bg-green-100' :
                      'bg-purple-100'
                    }`}>
                      {cat.nome === 'Português' ? '📝' : cat.nome === 'Matemática' ? '🔢' : '⚖️'}
                    </div>
                    <ChevronRight className={`w-6 h-6 ${
                      cat.cor === 'blue' ? 'text-blue-600' :
                      cat.cor === 'green' ? 'text-green-600' :
                      'text-purple-600'
                    } group-hover:translate-x-1 transition-transform`} />
                  </div>

                  <h3 className="text-xl font-bold text-slate-800 mb-2">{cat.nome}</h3>
                  <p className="text-sm text-slate-600 mb-4">
                    {cat.total} flashcards disponíveis
                  </p>

                  <div className={`inline-flex items-center gap-2 text-sm font-semibold ${
                    cat.cor === 'blue' ? 'text-blue-600' :
                    cat.cor === 'green' ? 'text-green-600' :
                    'text-purple-600'
                  }`}>
                    <Zap className="w-4 h-4" />
                    Iniciar Estudo
                  </div>
                </button>
              ))}
            </div>
          </div>

          {/* Dica */}
          <div className="mt-8 bg-gradient-to-r from-yellow-50 to-orange-50 rounded-2xl p-6 border-2 border-yellow-200">
            <div className="flex items-start gap-4">
              <div className="text-4xl">🎯</div>
              <div>
                <h3 className="font-bold text-slate-800 mb-2">Dica de Aprendizado:</h3>
                <p className="text-sm text-slate-700">
                  A técnica de flashcards usa <strong>repetição espaçada</strong>, um dos métodos mais eficazes para memorização de longo prazo. 
                  Revise os cards que você errou com mais frequência!
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    );
  }

  // Tela de Estudo
  if (modoEstudo === 'estudando') {
    return (
      <div className="min-h-screen bg-gradient-to-br from-slate-50 to-purple-50 pb-20">
        {/* Header Compacto */}
        <div className="bg-gradient-to-r from-purple-600 to-pink-600 px-4 py-4 shadow-lg">
          <div className="max-w-4xl mx-auto">
            <div className="flex items-center justify-between">
              <Button
                onClick={voltarParaCategorias}
                variant="outline"
                size="sm"
                className="bg-white/20 border-white/30 text-white hover:bg-white/30"
              >
                <ArrowLeft className="w-4 h-4 mr-2" />
                Categorias
              </Button>

              <div className="text-white text-center">
                <p className="text-sm font-semibold">{categoriaAtiva}</p>
                <p className="text-xs text-white/80">Card {cardAtual + 1} de {totalCards}</p>
              </div>

              <div className="w-20" />
            </div>

            {/* Barra de Progresso */}
            <div className="mt-4">
              <div className="h-2 bg-white/20 rounded-full overflow-hidden">
                <div 
                  className="h-full bg-white transition-all duration-300"
                  style={{ width: `${progresso}%` }}
                />
              </div>
            </div>
          </div>
        </div>

        {/* Área do Card */}
        <div className="max-w-2xl mx-auto px-4 py-12">
          {/* Estatísticas Rápidas */}
          <div className="flex items-center justify-center gap-6 mb-8">
            <div className="flex items-center gap-2">
              <div className="w-10 h-10 rounded-lg bg-green-100 flex items-center justify-center">
                <Check className="w-5 h-5 text-green-600" />
              </div>
              <div>
                <p className="text-2xl font-bold text-green-600">{acertos}</p>
                <p className="text-xs text-slate-600">Acertos</p>
              </div>
            </div>

            <div className="flex items-center gap-2">
              <div className="w-10 h-10 rounded-lg bg-red-100 flex items-center justify-center">
                <X className="w-5 h-5 text-red-600" />
              </div>
              <div>
                <p className="text-2xl font-bold text-red-600">{erros}</p>
                <p className="text-xs text-slate-600">Erros</p>
              </div>
            </div>
          </div>

          {/* Flashcard */}
          {cardCorrente && (
            <div className="perspective-1000">
              <div
                onClick={virarCard}
                className="relative cursor-pointer preserve-3d transition-all duration-500"
                style={{
                  minHeight: '400px',
                  transform: virado ? 'rotateY(180deg)' : 'rotateY(0deg)'
                }}
              >
                {/* Frente do Card */}
                <div
                  className="absolute w-full bg-white rounded-3xl shadow-2xl p-8 backface-hidden"
                  style={{
                    backfaceVisibility: 'hidden'
                  }}
                >
                  <div className="text-center mb-6">
                    <span className={`inline-block px-4 py-1 rounded-full text-xs font-semibold ${
                      cardCorrente.dificuldade === 'fácil' ? 'bg-green-100 text-green-700' :
                      cardCorrente.dificuldade === 'médio' ? 'bg-yellow-100 text-yellow-700' :
                      'bg-red-100 text-red-700'
                    }`}>
                      {cardCorrente.dificuldade}
                    </span>
                    <p className="text-sm text-slate-500 mt-2">{cardCorrente.materia}</p>
                  </div>

                  <div className="text-center py-12">
                    <div className="text-6xl mb-6">🤔</div>
                    <h2 className="text-2xl font-bold text-slate-800 mb-4">
                      {cardCorrente.frente}
                    </h2>
                    <p className="text-sm text-slate-500 italic">
                      (Clique para ver a resposta)
                    </p>
                  </div>

                  <div className="flex flex-wrap gap-2 justify-center mt-6">
                    {cardCorrente.tags.map((tag) => (
                      <span
                        key={tag}
                        className="px-3 py-1 bg-slate-100 text-slate-600 rounded-full text-xs"
                      >
                        #{tag}
                      </span>
                    ))}
                  </div>
                </div>

                {/* Verso do Card */}
                <div
                  className="absolute w-full bg-gradient-to-br from-purple-500 to-pink-500 rounded-3xl shadow-2xl p-8 backface-hidden"
                  style={{
                    backfaceVisibility: 'hidden',
                    transform: 'rotateY(180deg)'
                  }}
                >
                  <div className="text-center mb-6">
                    <div className="text-5xl mb-3">💡</div>
                    <p className="text-sm text-white/80">{cardCorrente.materia}</p>
                  </div>

                  <div className="py-6">
                    <div className="bg-white rounded-2xl p-6">
                      <p className="text-slate-800 whitespace-pre-line text-lg leading-relaxed">
                        {cardCorrente.verso}
                      </p>
                    </div>
                  </div>

                  <p className="text-sm text-white/80 text-center italic mt-4">
                    (Clique para voltar à pergunta)
                  </p>
                </div>
              </div>
            </div>
          )}

          {/* Botões de Resposta */}
          {virado && (
            <div className="flex gap-4 mt-8">
              <button
                onClick={() => marcarResposta(false)}
                className="flex-1 bg-white border-2 border-red-200 hover:border-red-400 hover:bg-red-50 rounded-2xl p-6 transition-all group"
              >
                <div className="flex items-center justify-center gap-3">
                  <div className="w-12 h-12 rounded-full bg-red-100 group-hover:bg-red-200 flex items-center justify-center transition-colors">
                    <X className="w-6 h-6 text-red-600" />
                  </div>
                  <div className="text-left">
                    <p className="font-bold text-slate-800">Errei</p>
                    <p className="text-xs text-slate-600">Revisar depois</p>
                  </div>
                </div>
              </button>

              <button
                onClick={() => marcarResposta(true)}
                className="flex-1 bg-white border-2 border-green-200 hover:border-green-400 hover:bg-green-50 rounded-2xl p-6 transition-all group"
              >
                <div className="flex items-center justify-center gap-3">
                  <div className="w-12 h-12 rounded-full bg-green-100 group-hover:bg-green-200 flex items-center justify-center transition-colors">
                    <Check className="w-6 h-6 text-green-600" />
                  </div>
                  <div className="text-left">
                    <p className="font-bold text-slate-800">Acertei</p>
                    <p className="text-xs text-slate-600">Sei a resposta</p>
                  </div>
                </div>
              </button>
            </div>
          )}

          {/* Dica se não virou */}
          {!virado && (
            <div className="text-center mt-8">
              <button
                onClick={virarCard}
                className="inline-flex items-center gap-2 px-6 py-3 bg-purple-600 hover:bg-purple-700 text-white rounded-xl font-semibold transition-colors"
              >
                <RotateCcw className="w-5 h-5" />
                Virar Card
              </button>
            </div>
          )}
        </div>
      </div>
    );
  }

  // Tela de Conclusão
  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 to-green-50 pb-20">
      <div className="max-w-2xl mx-auto px-4 py-12">
        <div className="text-center">
          {/* Troféu */}
          <div className="text-8xl mb-6">🏆</div>

          {/* Título */}
          <h1 className="text-4xl font-bold text-slate-800 mb-3">
            Parabéns!
          </h1>
          <p className="text-xl text-slate-600 mb-8">
            Você completou todos os flashcards de {categoriaAtiva}
          </p>

          {/* Estatísticas */}
          <div className="bg-white rounded-3xl p-8 shadow-2xl mb-8">
            <div className="grid grid-cols-2 gap-8">
              <div>
                <div className="w-20 h-20 rounded-2xl bg-green-100 flex items-center justify-center mx-auto mb-3">
                  <Check className="w-10 h-10 text-green-600" />
                </div>
                <p className="text-4xl font-bold text-green-600 mb-1">{acertos}</p>
                <p className="text-sm text-slate-600">Acertos</p>
                <p className="text-xs text-slate-500 mt-1">
                  {totalCards > 0 ? Math.round((acertos / totalCards) * 100) : 0}% de aproveitamento
                </p>
              </div>

              <div>
                <div className="w-20 h-20 rounded-2xl bg-red-100 flex items-center justify-center mx-auto mb-3">
                  <X className="w-10 h-10 text-red-600" />
                </div>
                <p className="text-4xl font-bold text-red-600 mb-1">{erros}</p>
                <p className="text-sm text-slate-600">Erros</p>
                <p className="text-xs text-slate-500 mt-1">
                  Para revisar
                </p>
              </div>
            </div>

            <div className="mt-8 pt-8 border-t-2 border-slate-100">
              <div className="flex items-center justify-center gap-3 mb-2">
                <Trophy className="w-6 h-6 text-yellow-600" />
                <p className="text-lg font-semibold text-slate-700">
                  Ganhou +{acertos * 10} XP e {acertos * 5} moedas!
                </p>
              </div>
            </div>
          </div>

          {/* Botões */}
          <div className="space-y-3">
            <button
              onClick={reiniciarEstudo}
              className="w-full bg-gradient-to-r from-purple-600 to-pink-600 hover:from-purple-700 hover:to-pink-700 text-white rounded-2xl p-4 font-semibold transition-all flex items-center justify-center gap-2"
            >
              <RotateCcw className="w-5 h-5" />
              Revisar Novamente
            </button>

            <button
              onClick={voltarParaCategorias}
              className="w-full bg-white border-2 border-slate-200 hover:border-slate-300 text-slate-700 rounded-2xl p-4 font-semibold transition-all"
            >
              Escolher Outra Categoria
            </button>

            <button
              onClick={() => navigate('home')}
              className="w-full bg-white border-2 border-slate-200 hover:border-slate-300 text-slate-700 rounded-2xl p-4 font-semibold transition-all"
            >
              Voltar para Home
            </button>
          </div>

          {/* Mensagem Motivacional */}
          <div className="mt-8 bg-gradient-to-r from-green-50 to-blue-50 rounded-2xl p-6 border-2 border-green-200">
            <p className="text-sm text-slate-700">
              💪 <strong>Continue praticando!</strong> A repetição espaçada aumenta sua retenção em até 200%!
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
