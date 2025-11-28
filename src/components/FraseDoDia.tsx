import { useState, useEffect } from 'react';
import { Quote, Sparkles, RefreshCw, Share2, Heart, BookOpen } from 'lucide-react';
import { getFraseDoDia, getFraseAleatoria, type FraseMotivacional } from '../data/frasesMotivacionais';

interface FraseDoDiaProps {
  variant?: 'card' | 'banner' | 'modal';
  showCategory?: boolean;
  allowRefresh?: boolean;
}

export default function FraseDoDia({ 
  variant = 'card', 
  showCategory = true,
  allowRefresh = false 
}: FraseDoDiaProps) {
  const [frase, setFrase] = useState<FraseMotivacional>(getFraseDoDia());
  const [isAnimating, setIsAnimating] = useState(false);
  const [isFavorited, setIsFavorited] = useState(false);

  useEffect(() => {
    // Atualizar frase do dia à meia-noite
    const agora = new Date();
    const amanha = new Date(agora);
    amanha.setDate(amanha.getDate() + 1);
    amanha.setHours(0, 0, 0, 0);
    
    const msAteAmanha = amanha.getTime() - agora.getTime();
    
    const timeout = setTimeout(() => {
      setFrase(getFraseDoDia());
    }, msAteAmanha);

    return () => clearTimeout(timeout);
  }, []);

  const handleRefresh = () => {
    setIsAnimating(true);
    setTimeout(() => {
      setFrase(getFraseAleatoria());
      setIsAnimating(false);
    }, 300);
  };

  const handleShare = async () => {
    const textoCompartilhar = `"${frase.texto}"${frase.autor ? ` - ${frase.autor}` : ''}\n\n🥷 Concurseiro Ninja`;
    
    if (navigator.share) {
      try {
        await navigator.share({
          title: 'Frase do Dia - Concurseiro Ninja',
          text: textoCompartilhar
        });
      } catch (err) {
        // Silenciar erro se usuário cancelar
      }
    } else {
      // Fallback: copiar para clipboard
      navigator.clipboard.writeText(textoCompartilhar);
      alert('Frase copiada para a área de transferência! 📋');
    }
  };

  const categoriaColors: Record<FraseMotivacional['categoria'], { bg: string; border: string; text: string }> = {
    luta: { bg: 'from-red-500/20 to-orange-500/20', border: 'border-red-500/50', text: 'text-red-400' },
    sabedoria: { bg: 'from-blue-500/20 to-cyan-500/20', border: 'border-blue-500/50', text: 'text-blue-400' },
    persistencia: { bg: 'from-green-500/20 to-emerald-500/20', border: 'border-green-500/50', text: 'text-green-400' },
    estudo: { bg: 'from-purple-500/20 to-pink-500/20', border: 'border-purple-500/50', text: 'text-purple-400' },
    vitoria: { bg: 'from-yellow-500/20 to-amber-500/20', border: 'border-yellow-500/50', text: 'text-yellow-400' },
    disciplina: { bg: 'from-indigo-500/20 to-purple-500/20', border: 'border-indigo-500/50', text: 'text-indigo-400' },
    foco: { bg: 'from-teal-500/20 to-cyan-500/20', border: 'border-teal-500/50', text: 'text-teal-400' },
    superacao: { bg: 'from-pink-500/20 to-rose-500/20', border: 'border-pink-500/50', text: 'text-pink-400' }
  };

  const categoriaNomes: Record<FraseMotivacional['categoria'], string> = {
    luta: 'Luta',
    sabedoria: 'Sabedoria',
    persistencia: 'Persistência',
    estudo: 'Estudo',
    vitoria: 'Vitória',
    disciplina: 'Disciplina',
    foco: 'Foco',
    superacao: 'Superação'
  };

  const colors = categoriaColors[frase.categoria];

  if (variant === 'banner') {
    return (
      <div className={`bg-gradient-to-r ${colors.bg} border-2 ${colors.border} rounded-2xl p-6 relative overflow-hidden`}>
        {/* Brilho de fundo */}
        <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/5 to-transparent" />
        
        <div className="relative z-10">
          <div className="flex items-start justify-between mb-4">
            <div className="flex items-center gap-2">
              <Sparkles className={`w-6 h-6 ${colors.text}`} />
              <h3 className="text-white font-bold text-lg">Frase do Dia</h3>
            </div>
            
            <div className="flex items-center gap-2">
              {allowRefresh && (
                <button
                  onClick={handleRefresh}
                  className="p-2 hover:bg-white/10 rounded-lg transition-colors"
                  title="Nova frase"
                >
                  <RefreshCw className={`w-4 h-4 text-white ${isAnimating ? 'animate-spin' : ''}`} />
                </button>
              )}
              <button
                onClick={handleShare}
                className="p-2 hover:bg-white/10 rounded-lg transition-colors"
                title="Compartilhar"
              >
                <Share2 className="w-4 h-4 text-white" />
              </button>
              <button
                onClick={() => setIsFavorited(!isFavorited)}
                className="p-2 hover:bg-white/10 rounded-lg transition-colors"
                title={isFavorited ? 'Remover dos favoritos' : 'Adicionar aos favoritos'}
              >
                <Heart className={`w-4 h-4 ${isFavorited ? 'fill-red-500 text-red-500' : 'text-white'}`} />
              </button>
            </div>
          </div>

          <div className={`transition-opacity duration-300 ${isAnimating ? 'opacity-0' : 'opacity-100'}`}>
            <div className="flex items-start gap-3 mb-4">
              <Quote className={`w-8 h-8 ${colors.text} flex-shrink-0`} />
              <p className="text-white text-xl md:text-2xl leading-relaxed italic flex-1">
                "{frase.texto}"
              </p>
              <span className="text-4xl flex-shrink-0">{frase.emoji}</span>
            </div>

            <div className="flex items-center justify-between">
              {frase.autor && (
                <p className="text-gray-300 text-sm">
                  — {frase.autor}
                </p>
              )}
              {showCategory && (
                <div className={`${colors.text} text-xs font-semibold uppercase tracking-wider bg-white/10 px-3 py-1 rounded-full`}>
                  {categoriaNomes[frase.categoria]}
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
    );
  }

  if (variant === 'modal') {
    return (
      <div className="bg-gradient-to-br from-[#1B2838] to-[#0D1B2A] rounded-2xl p-8 max-w-2xl relative overflow-hidden border-2 border-purple-500/50">
        {/* Efeito de brilho */}
        <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-purple-500 via-pink-500 to-red-500" />
        
        <div className="relative z-10">
          <div className="text-center mb-6">
            <div className="flex items-center justify-center gap-2 mb-2">
              <Sparkles className="w-8 h-8 text-yellow-400 animate-pulse" />
              <h2 className="text-3xl font-bold bg-gradient-to-r from-purple-400 via-pink-400 to-red-400 bg-clip-text text-transparent">
                Frase do Dia
              </h2>
              <Sparkles className="w-8 h-8 text-yellow-400 animate-pulse" />
            </div>
            <p className="text-gray-400 text-sm">Inspire-se e conquiste seus objetivos!</p>
          </div>

          <div className={`transition-opacity duration-300 ${isAnimating ? 'opacity-0' : 'opacity-100'}`}>
            <div className={`bg-gradient-to-r ${colors.bg} border-2 ${colors.border} rounded-xl p-6 mb-6`}>
              <div className="flex items-start gap-4 mb-4">
                <Quote className={`w-10 h-10 ${colors.text} flex-shrink-0`} />
                <p className="text-white text-2xl leading-relaxed italic flex-1">
                  "{frase.texto}"
                </p>
              </div>

              {frase.autor && (
                <p className="text-gray-300 text-right italic">
                  — {frase.autor}
                </p>
              )}
            </div>

            <div className="flex items-center justify-between">
              <div className="flex items-center gap-2">
                <span className="text-5xl">{frase.emoji}</span>
                {showCategory && (
                  <div className={`${colors.text} text-sm font-semibold uppercase tracking-wider bg-white/10 px-4 py-2 rounded-lg`}>
                    {categoriaNomes[frase.categoria]}
                  </div>
                )}
              </div>

              <div className="flex items-center gap-2">
                {allowRefresh && (
                  <button
                    onClick={handleRefresh}
                    className="px-4 py-2 bg-white/10 hover:bg-white/20 text-white rounded-lg transition-colors flex items-center gap-2"
                  >
                    <RefreshCw className={`w-4 h-4 ${isAnimating ? 'animate-spin' : ''}`} />
                    Nova Frase
                  </button>
                )}
                <button
                  onClick={handleShare}
                  className="px-4 py-2 bg-gradient-to-r from-purple-500 to-pink-500 hover:from-purple-600 hover:to-pink-600 text-white rounded-lg transition-all flex items-center gap-2"
                >
                  <Share2 className="w-4 h-4" />
                  Compartilhar
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    );
  }

  // Variant: card (padrão)
  return (
    <div className={`bg-gradient-to-br ${colors.bg} border-2 ${colors.border} rounded-xl p-6 relative overflow-hidden group hover:scale-105 transition-transform`}>
      {/* Brilho animado no hover */}
      <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/10 to-transparent opacity-0 group-hover:opacity-100 transition-opacity" />
      
      <div className="relative z-10">
        <div className="flex items-center justify-between mb-4">
          <div className="flex items-center gap-2">
            <BookOpen className={`w-5 h-5 ${colors.text}`} />
            <h3 className={`${colors.text} font-bold text-sm uppercase tracking-wide`}>
              Frase do Dia
            </h3>
          </div>
          <span className="text-3xl">{frase.emoji}</span>
        </div>

        <div className={`transition-opacity duration-300 ${isAnimating ? 'opacity-0' : 'opacity-100'}`}>
          <div className="mb-4">
            <Quote className={`w-6 h-6 ${colors.text} mb-2`} />
            <p className="text-white text-lg leading-relaxed italic">
              "{frase.texto}"
            </p>
          </div>

          {frase.autor && (
            <p className="text-gray-300 text-sm mb-3">
              — {frase.autor}
            </p>
          )}

          <div className="flex items-center justify-between">
            {showCategory && (
              <div className={`${colors.text} text-xs font-semibold uppercase tracking-wider bg-white/10 px-3 py-1 rounded-full`}>
                {categoriaNomes[frase.categoria]}
              </div>
            )}
            
            <div className="flex items-center gap-2">
              {allowRefresh && (
                <button
                  onClick={handleRefresh}
                  className="p-1.5 hover:bg-white/10 rounded-lg transition-colors"
                  title="Nova frase"
                >
                  <RefreshCw className={`w-4 h-4 text-white ${isAnimating ? 'animate-spin' : ''}`} />
                </button>
              )}
              <button
                onClick={handleShare}
                className="p-1.5 hover:bg-white/10 rounded-lg transition-colors"
                title="Compartilhar"
              >
                <Share2 className="w-4 h-4 text-white" />
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
