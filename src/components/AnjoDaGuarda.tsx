import { useState, useEffect } from 'react';
import { X, Sparkles, Heart, Share2, Volume2, VolumeX, MessageCircle } from 'lucide-react';
import { getFraseDoDia, type FraseMotivacional } from '../data/frasesMotivacionais';
import { useApp } from '../context/AppContext';

interface AnjoDaGuardaProps {
  onClose: () => void;
  autoShow?: boolean;
}

export default function AnjoDaGuarda({ onClose, autoShow = false }: AnjoDaGuardaProps) {
  const { user } = useApp();
  const [frase] = useState<FraseMotivacional>(getFraseDoDia());
  const [showMessage, setShowMessage] = useState(false);
  const [typedText, setTypedText] = useState('');
  const [showFrase, setShowFrase] = useState(false);
  const [audioEnabled, setAudioEnabled] = useState(true);
  const [isClosing, setIsClosing] = useState(false);

  // Saudação personalizada baseada no horário
  const getSaudacao = () => {
    const hora = new Date().getHours();
    if (hora >= 5 && hora < 12) return 'Bom dia';
    if (hora >= 12 && hora < 18) return 'Boa tarde';
    return 'Boa noite';
  };

  const saudacao = getSaudacao();

  // Mensagens iniciais do Anjo
  const mensagemInicial = `${saudacao}, ${user.name}! ✨`;
  const mensagemSecundaria = 'Eu sou seu Anjo da Guarda e vim trazer uma mensagem especial para você hoje...';

  useEffect(() => {
    // Animação de entrada
    const timer1 = setTimeout(() => setShowMessage(true), 500);
    
    // Efeito de digitação para mensagem inicial
    let currentIndex = 0;
    const typingInterval = setInterval(() => {
      if (currentIndex <= mensagemInicial.length) {
        setTypedText(mensagemInicial.slice(0, currentIndex));
        currentIndex++;
      } else {
        clearInterval(typingInterval);
        // Depois de digitar a primeira mensagem, mostra a frase
        setTimeout(() => setShowFrase(true), 2000);
      }
    }, 50);

    // Som celestial (opcional)
    if (audioEnabled) {
      playAngelSound();
    }

    return () => {
      clearTimeout(timer1);
      clearInterval(typingInterval);
    };
  }, []);

  const playAngelSound = () => {
    // Som de sino angelical (placeholder - pode ser substituído por áudio real)
    try {
      const audio = new Audio('data:audio/wav;base64,UklGRnoGAABXQVZFZm10IBAAAAABAAEAQB8AAEAfAAABAAgAZGF0YQoGAACBhYqFbF1fdJivrJBhNjVgodDbq2EcBj+a2/LDciUFLIHO8tiJNwgZaLvt559NEAxQp+PwtmMcBjiR1/LMeSwFJHfH8N2QQAoUXrTp66hVFApGn+DyvmwhBTGH0fPTgjMGHm7A7+OZSA0PVqzn77BdGAg+ltzy0H0pBSh+zPLaizsIGGS56+iYThAMUKrk8LRgHAU6ktjzzn4tBSh+zPLaizsIGGS56+iYThAMUKrk8LRgHAU6ktjzzn4tBSh+zPLaizsIGGS56+iYThAMUKrk8LRgHAU6ktjzzn4tBSh+zPLaizsIGGS56+iYThAMUKrk8LRgHAU6ktjzzn4tBSh+zPLaizsIGGS56+iYThAMUKrk8LRgHAU6ktjzzn4t');
      audio.volume = 0.3;
      audio.play().catch(() => {});
    } catch (err) {
      // Silenciar erro de áudio
    }
  };

  const handleClose = () => {
    setIsClosing(true);
    setTimeout(() => {
      onClose();
    }, 300);
  };

  const handleShare = async () => {
    const textoCompartilhar = `"${frase.texto}"${frase.autor ? ` - ${frase.autor}` : ''}\n\n😇 Mensagem do Anjo da Guarda\n🥷 Concurseiro Ninja`;
    
    if (navigator.share) {
      try {
        await navigator.share({
          title: 'Mensagem do Anjo da Guarda',
          text: textoCompartilhar
        });
      } catch (err) {
        // Silenciar erro se usuário cancelar
      }
    } else {
      navigator.clipboard.writeText(textoCompartilhar);
      alert('Mensagem copiada! 📋');
    }
  };

  const categoriaEmojis: Record<FraseMotivacional['categoria'], string> = {
    luta: '⚔️',
    sabedoria: '📚',
    persistencia: '💪',
    estudo: '✍️',
    vitoria: '🏆',
    disciplina: '⚡',
    foco: '🎯',
    superacao: '🔥'
  };

  return (
    <div 
      className={`fixed inset-0 z-50 flex items-center justify-center p-4 transition-all duration-300 ${
        isClosing ? 'opacity-0' : 'opacity-100'
      }`}
      style={{
        background: 'radial-gradient(circle at center, rgba(138, 101, 255, 0.2) 0%, rgba(0, 0, 0, 0.95) 100%)'
      }}
    >
      {/* Estrelas de fundo */}
      <div className="absolute inset-0 overflow-hidden">
        {[...Array(30)].map((_, i) => (
          <div
            key={i}
            className="absolute w-1 h-1 bg-white rounded-full animate-twinkle"
            style={{
              top: `${Math.random() * 100}%`,
              left: `${Math.random() * 100}%`,
              animationDelay: `${Math.random() * 3}s`,
              opacity: Math.random() * 0.7 + 0.3
            }}
          />
        ))}
      </div>

      {/* Raios de luz celestial */}
      <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
        <div className="w-96 h-96 bg-gradient-radial from-yellow-200/20 via-transparent to-transparent animate-pulse-slow" />
      </div>

      {/* Container Principal */}
      <div 
        className={`relative bg-gradient-to-b from-white via-purple-50 to-pink-50 rounded-3xl max-w-2xl w-full max-h-[90vh] shadow-2xl border-4 border-yellow-300/50 overflow-hidden transition-all duration-500 ${
          showMessage ? 'scale-100 opacity-100' : 'scale-90 opacity-0'
        }`}
      >
        {/* Brilho dourado no topo */}
        <div className="absolute top-0 left-0 right-0 h-2 bg-gradient-to-r from-yellow-400 via-yellow-200 to-yellow-400 animate-shimmer" />

        {/* Botões de Controle */}
        <div className="absolute top-4 right-4 flex items-center gap-2 z-10">
          <button
            onClick={() => setAudioEnabled(!audioEnabled)}
            className="p-2 bg-white/80 backdrop-blur-sm hover:bg-white rounded-full transition-colors shadow-lg"
            title={audioEnabled ? 'Desativar som' : 'Ativar som'}
          >
            {audioEnabled ? (
              <Volume2 className="w-5 h-5 text-purple-600" />
            ) : (
              <VolumeX className="w-5 h-5 text-gray-400" />
            )}
          </button>
          <button
            onClick={handleClose}
            className="p-2 bg-white/80 backdrop-blur-sm hover:bg-white rounded-full transition-colors shadow-lg"
          >
            <X className="w-5 h-5 text-gray-600" />
          </button>
        </div>

        {/* Conteúdo com Scroll */}
        <div className="p-8 md:p-12 overflow-y-auto max-h-[90vh]">
          {/* Anjo da Guarda - Avatar Animado */}
          <div className="relative flex flex-col items-center mb-8">
            {/* Auréola */}
            <div className="absolute -top-8 w-32 h-8">
              <div className="w-full h-full border-4 border-yellow-400 rounded-full animate-float shadow-lg shadow-yellow-400/50" 
                   style={{ transform: 'perspective(100px) rotateX(70deg)' }} />
            </div>

            {/* Avatar do Anjo */}
            <div className="relative">
              {/* Asas */}
              <div className="absolute -left-20 top-4 text-6xl animate-wing-left origin-right">
                🪽
              </div>
              <div className="absolute -right-20 top-4 text-6xl animate-wing-right origin-left transform scale-x-[-1]">
                🪽
              </div>

              {/* Corpo do Anjo */}
              <div className="relative w-32 h-32 bg-gradient-to-br from-yellow-200 to-yellow-400 rounded-full flex items-center justify-center shadow-2xl shadow-yellow-400/50 animate-float border-4 border-white">
                <span className="text-7xl">😇</span>
                
                {/* Brilho */}
                <div className="absolute inset-0 rounded-full bg-gradient-to-t from-transparent to-white/50" />
              </div>

              {/* Partículas de luz */}
              {[...Array(6)].map((_, i) => (
                <div
                  key={i}
                  className="absolute w-2 h-2 bg-yellow-300 rounded-full animate-float-particle"
                  style={{
                    top: `${20 + Math.random() * 60}%`,
                    left: `${-20 + Math.random() * 140}%`,
                    animationDelay: `${i * 0.3}s`,
                    animationDuration: `${2 + Math.random()}s`
                  }}
                />
              ))}
            </div>

            {/* Nome */}
            <div className="mt-6 text-center">
              <h2 className="text-3xl md:text-4xl font-bold bg-gradient-to-r from-purple-600 via-pink-500 to-yellow-500 bg-clip-text text-transparent mb-2">
                Anjo da Guarda
              </h2>
              <p className="text-purple-600 italic flex items-center gap-2 justify-center">
                <Sparkles className="w-4 h-4" />
                Guardião da Motivação
                <Sparkles className="w-4 h-4" />
              </p>
            </div>
          </div>

          {/* Mensagem de Saudação */}
          <div className="bg-white/80 backdrop-blur-sm rounded-2xl p-6 mb-6 border-2 border-purple-200 shadow-lg">
            <div className="flex items-start gap-3 mb-4">
              <MessageCircle className="w-6 h-6 text-purple-500 flex-shrink-0 mt-1" />
              <div className="flex-1">
                <p className="text-purple-900 text-xl md:text-2xl font-semibold mb-2">
                  {typedText}
                  {typedText.length < mensagemInicial.length && (
                    <span className="inline-block w-1 h-6 bg-purple-600 ml-1 animate-blink" />
                  )}
                </p>
                {typedText.length >= mensagemInicial.length && (
                  <p className="text-purple-700 text-sm md:text-base leading-relaxed animate-fade-in">
                    {mensagemSecundaria}
                  </p>
                )}
              </div>
            </div>
          </div>

          {/* Frase do Dia */}
          {showFrase && (
            <div className="animate-fade-in-up">
              <div className="bg-gradient-to-br from-purple-100 via-pink-100 to-yellow-100 rounded-2xl p-6 md:p-8 border-2 border-yellow-300 shadow-xl relative overflow-hidden">
                {/* Brilho de fundo */}
                <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/30 to-transparent animate-shimmer" />

                <div className="relative z-10">
                  {/* Header da Frase */}
                  <div className="flex items-center justify-center gap-2 mb-6">
                    <Sparkles className="w-6 h-6 text-yellow-600 animate-spin-slow" />
                    <h3 className="text-2xl font-bold text-purple-800">
                      Mensagem do Dia
                    </h3>
                    <Sparkles className="w-6 h-6 text-yellow-600 animate-spin-slow" />
                  </div>

                  {/* Emoji da Categoria */}
                  <div className="text-center mb-4">
                    <span className="text-6xl animate-bounce-slow">
                      {categoriaEmojis[frase.categoria]}
                    </span>
                  </div>

                  {/* Texto da Frase */}
                  <div className="bg-white/70 rounded-xl p-6 mb-4 border border-purple-200">
                    <blockquote className="text-xl md:text-2xl text-center text-gray-800 leading-relaxed italic font-serif">
                      "{frase.texto}"
                    </blockquote>
                    {frase.autor && (
                      <p className="text-center text-gray-600 mt-4 font-medium">
                        — {frase.autor}
                      </p>
                    )}
                  </div>

                  {/* Mensagem Pessoal do Anjo */}
                  <div className="bg-gradient-to-r from-purple-500/10 to-pink-500/10 rounded-xl p-4 mb-6 border border-purple-300">
                    <p className="text-purple-800 text-center italic">
                      💜 "{user.name}, leve esta mensagem no seu coração hoje. 
                      Você é mais forte do que imagina e está mais perto da vitória do que pensa. 
                      Eu estarei sempre ao seu lado! Continue firme!" 
                      <span className="inline-block ml-1">😇✨</span>
                    </p>
                  </div>

                  {/* Botões de Ação */}
                  <div className="flex flex-col sm:flex-row gap-3 justify-center">
                    <button
                      onClick={handleShare}
                      className="px-6 py-3 bg-gradient-to-r from-purple-500 to-pink-500 hover:from-purple-600 hover:to-pink-600 text-white font-semibold rounded-xl transition-all flex items-center justify-center gap-2 shadow-lg"
                    >
                      <Share2 className="w-5 h-5" />
                      Compartilhar Mensagem
                    </button>
                    
                    <button
                      onClick={handleClose}
                      className="px-6 py-3 bg-gradient-to-r from-yellow-400 to-yellow-500 hover:from-yellow-500 hover:to-yellow-600 text-yellow-900 font-semibold rounded-xl transition-all flex items-center justify-center gap-2 shadow-lg"
                    >
                      <Heart className="w-5 h-5" />
                      Obrigado, Anjo! 💛
                    </button>
                  </div>
                </div>
              </div>
            </div>
          )}

          {/* Estatísticas de Visitas */}
          <div className="mt-6 text-center">
            <p className="text-sm text-purple-600">
              ✨ O Anjo da Guarda visita você todos os dias às {new Date().getHours()}:{String(new Date().getMinutes()).padStart(2, '0')}
            </p>
            <p className="text-xs text-purple-500 mt-1">
              💫 Esta é a visita #{Math.floor((new Date().getTime() - new Date(2024, 0, 1).getTime()) / 86400000)} do seu anjo
            </p>
          </div>
        </div>
      </div>

      {/* CSS customizado para animações */}
      <style>{`
        @keyframes float {
          0%, 100% { transform: translateY(0px); }
          50% { transform: translateY(-10px); }
        }
        
        @keyframes wing-left {
          0%, 100% { transform: rotateZ(-15deg); }
          50% { transform: rotateZ(-5deg); }
        }
        
        @keyframes wing-right {
          0%, 100% { transform: scaleX(-1) rotateZ(-15deg); }
          50% { transform: scaleX(-1) rotateZ(-5deg); }
        }
        
        @keyframes float-particle {
          0% { transform: translateY(0px) scale(1); opacity: 0; }
          50% { opacity: 1; }
          100% { transform: translateY(-30px) scale(0); opacity: 0; }
        }
        
        @keyframes twinkle {
          0%, 100% { opacity: 0.3; transform: scale(1); }
          50% { opacity: 1; transform: scale(1.3); }
        }
        
        @keyframes blink {
          0%, 49% { opacity: 1; }
          50%, 100% { opacity: 0; }
        }
        
        @keyframes fade-in {
          from { opacity: 0; }
          to { opacity: 1; }
        }
        
        @keyframes fade-in-up {
          from { opacity: 0; transform: translateY(20px); }
          to { opacity: 1; transform: translateY(0); }
        }
        
        @keyframes spin-slow {
          from { transform: rotate(0deg); }
          to { transform: rotate(360deg); }
        }
        
        @keyframes bounce-slow {
          0%, 100% { transform: translateY(0); }
          50% { transform: translateY(-10px); }
        }
        
        @keyframes pulse-slow {
          0%, 100% { opacity: 0.6; }
          50% { opacity: 1; }
        }
        
        .animate-float {
          animation: float 3s ease-in-out infinite;
        }
        
        .animate-wing-left {
          animation: wing-left 2s ease-in-out infinite;
        }
        
        .animate-wing-right {
          animation: wing-right 2s ease-in-out infinite;
        }
        
        .animate-float-particle {
          animation: float-particle 2s ease-in-out infinite;
        }
        
        .animate-twinkle {
          animation: twinkle 3s ease-in-out infinite;
        }
        
        .animate-blink {
          animation: blink 1s step-end infinite;
        }
        
        .animate-fade-in {
          animation: fade-in 0.5s ease-in;
        }
        
        .animate-fade-in-up {
          animation: fade-in-up 0.8s ease-out;
        }
        
        .animate-spin-slow {
          animation: spin-slow 8s linear infinite;
        }
        
        .animate-bounce-slow {
          animation: bounce-slow 2s ease-in-out infinite;
        }
        
        .animate-pulse-slow {
          animation: pulse-slow 4s ease-in-out infinite;
        }
      `}</style>
    </div>
  );
}