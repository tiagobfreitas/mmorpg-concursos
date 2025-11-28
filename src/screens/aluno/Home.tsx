import { useState, useEffect, lazy, Suspense } from 'react';
import { Bell, User as UserIcon, Shield, GraduationCap, HelpCircle, Heart } from 'lucide-react';
import { useApp } from '../../context/AppContext';
import CoinDisplay from '../../components/CoinDisplay';
import NinjaCat from '../../components/NinjaCat';

// Lazy loading de componentes pesados
const BannersSlider = lazy(() => import('../../components/BannersSlider'));
const ConcursoSliderCard = lazy(() => import('../../components/ConcursoSliderCard'));
const TutorialMenu = lazy(() => import('../../components/TutorialMenu'));
const TutorialOverlay = lazy(() => import('../../components/TutorialOverlay'));
const DraSofia = lazy(() => import('../../components/DraSofia'));
const FraseDoDia = lazy(() => import('../../components/FraseDoDia'));
const AnjoDaGuarda = lazy(() => import('../../components/AnjoDaGuarda'));
const SimuladoPortugues = lazy(() => import('../../components/SimuladoPortugues'));
const SistemaAjuda = lazy(() => import('../../components/SistemaAjuda'));

import { deveAnjoCriarAparecerHoje, registrarVisitaDoAnjo } from '../../utils/anjoVisitTracker';
import { tutorialsData, type Tutorial, type TutorialProgress } from '../../data/tutorialsData';

// Loading simples
function MiniLoader() {
  return (
    <div className="flex items-center justify-center p-4">
      <div className="text-2xl animate-spin">⏳</div>
    </div>
  );
}

export default function Home({ navigate }: any) {
  const { user, concursos, setCurrentConcurso } = useApp();
  const [selectedSlide, setSelectedSlide] = useState(0);
  const [showAccessMenu, setShowAccessMenu] = useState(false);
  const [showTutorialMenu, setShowTutorialMenu] = useState(false);
  const [showDraSofia, setShowDraSofia] = useState(false);
  const [showAnjo, setShowAnjo] = useState(false);
  const [showSimuladoPortugues, setShowSimuladoPortugues] = useState(false);
  const [activeTutorial, setActiveTutorial] = useState<Tutorial | null>(null);
  const [tutorialProgress, setTutorialProgress] = useState<TutorialProgress[]>([]);

  // Verificar se o Anjo deve aparecer ao entrar na Home
  useEffect(() => {
    const timer = setTimeout(() => {
      if (deveAnjoCriarAparecerHoje()) {
        setShowAnjo(true);
        registrarVisitaDoAnjo();
      }
    }, 2000); // Espera 2 segundos após entrar na Home

    return () => clearTimeout(timer);
  }, []);

  const handleConcursoClick = (concurso: any, index: number) => {
    setCurrentConcurso(concurso);
    setSelectedSlide(index);
    navigate('edital');
  };

  const handleAdminAccess = () => {
    window.location.href = '/admin';
  };

  const handleProfessorAccess = () => {
    window.location.href = '/professor';
  };

  const handleTutorialStart = (tutorial: Tutorial) => {
    setActiveTutorial(tutorial);
    setShowTutorialMenu(false);
  };

  const handleTutorialComplete = () => {
    if (activeTutorial) {
      const progress: TutorialProgress = {
        tutorialId: activeTutorial.id,
        completed: true,
        currentStep: activeTutorial.steps.length - 1,
        completedAt: new Date()
      };
      setTutorialProgress(prev => [...prev, progress]);
    }
    setActiveTutorial(null);
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-muted to-white pb-20">
      {/* Sistema de Ajuda - Botão (?) no canto superior esquerdo */}
      <SistemaAjuda telaAtual="home" />

      {/* Header */}
      <div className="bg-gradient-to-br from-navy via-accent to-ninja-red px-4 md:px-8 lg:px-12 pt-6 pb-8 rounded-b-3xl shadow-xl">
        <div className="max-w-7xl mx-auto">
          <div className="flex items-center justify-between mb-6">
            {/* Avatar */}
            <button
              onClick={() => navigate('perfil')}
              className="w-12 h-12 md:w-14 md:h-14 rounded-full bg-white/20 backdrop-blur-sm flex items-center justify-center border-2 border-white/50 hover:scale-105 transition-transform"
              data-help="perfil"
            >
              <UserIcon className="w-6 h-6 text-white" />
            </button>

            {/* Coins & Notifications */}
            <div className="flex items-center gap-3">
              <CoinDisplay amount={user.coins} size="md" />
              <button className="w-10 h-10 rounded-full bg-white/20 backdrop-blur-sm flex items-center justify-center text-white relative hover:bg-white/30 transition-colors">
                <Bell className="w-5 h-5" />
                <span className="absolute -top-1 -right-1 w-4 h-4 bg-ninja-red rounded-full text-xs flex items-center justify-center text-white">
                  3
                </span>
              </button>
            </div>
          </div>

          {/* Welcome */}
          <div className="text-center md:text-left">
            <p className="text-white/80 text-sm mb-1">Olá, Ninja!</p>
            <h2 className="text-white mb-4">{user.name}</h2>
            
            {/* Stats */}
            <div className="grid grid-cols-3 gap-3 max-w-md mx-auto md:mx-0">
              <div className="bg-white/10 backdrop-blur-sm rounded-xl p-3 text-center">
                <p className="text-white/70 text-xs mb-1">Questões</p>
                <p className="text-white">{user.totalQuestions}</p>
              </div>
              <div className="bg-white/10 backdrop-blur-sm rounded-xl p-3 text-center">
                <p className="text-white/70 text-xs mb-1">Acertos</p>
                <p className="text-white">{Math.round((user.correctAnswers / user.totalQuestions) * 100)}%</p>
              </div>
              <div className="bg-white/10 backdrop-blur-sm rounded-xl p-3 text-center">
                <p className="text-white/70 text-xs mb-1">Sequência</p>
                <p className="text-white">{user.streak} 🔥</p>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Content */}
      <div className="px-4 md:px-8 lg:px-12 -mt-4 max-w-7xl mx-auto space-y-8">
        {/* NinjaCat Motivacional */}
        <div className="bg-white rounded-2xl p-4 md:p-6 flex items-center gap-4 shadow-lg animate-slide-up">
          <NinjaCat size="md" animate={false} />
          <div className="flex-1">
            <p className="text-sm md:text-base text-muted-foreground">
              Bem-vindo, Ninja! Escolha um concurso abaixo para começar seus estudos! 🥷
            </p>
          </div>
        </div>

        {/* Frase do Dia - INSPIRAÇÃO DIÁRIA */}
        <FraseDoDia variant="banner" showCategory={true} allowRefresh={true} />

        {/* Avatar & Loja Quick Access */}
        <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
          {/* Dra. Sofia - NOVO DESTAQUE! */}
          <button
            onClick={() => setShowDraSofia(true)}
            className="bg-gradient-to-br from-purple-600 via-pink-500 to-red-500 rounded-2xl p-6 text-white text-left shadow-lg hover:scale-105 transition-transform group col-span-2 md:col-span-3 relative overflow-hidden"
          >
            {/* Brilho animado */}
            <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/20 to-transparent animate-shimmer" />
            
            <div className="relative z-10 flex items-center justify-between">
              <div className="flex items-center gap-4">
                <div className="text-6xl">👩‍⚕️</div>
                <div>
                  <div className="flex items-center gap-2 mb-1">
                    <h3 className="text-white text-2xl">Dra. Sofia Montenegro</h3>
                    <span className="bg-green-400 text-green-900 px-3 py-1 rounded-full text-xs font-bold">
                      💚 Online
                    </span>
                  </div>
                  <p className="text-white/90 mb-2">Psicóloga Especialista • 15 anos de experiência</p>
                  <p className="text-white/80 text-sm mb-3">
                    3 casos novos para você resolver hoje! Transforme problemas reais em aprendizado.
                  </p>
                  <div className="flex items-center gap-2 text-xs">
                    <div className="bg-white/20 rounded-lg px-3 py-1.5 inline-flex items-center gap-1">
                      <span>🧠 Neuropsicologia</span>
                    </div>
                    <div className="bg-white/20 rounded-lg px-3 py-1.5 inline-flex items-center gap-1">
                      <span>💪 Motivação</span>
                    </div>
                    <div className="bg-white/20 rounded-lg px-3 py-1.5 inline-flex items-center gap-1">
                      <span>🎯 Alta Performance</span>
                    </div>
                  </div>
                </div>
              </div>
              <div className="hidden md:block">
                <div className="bg-[#FFBE0B] text-navy px-6 py-3 rounded-lg font-bold text-center">
                  <div className="text-2xl mb-1">🎁</div>
                  <div className="text-sm">Até 600 🪙</div>
                  <div className="text-xs">em recompensas</div>
                </div>
              </div>
            </div>
          </button>

          {/* Missões de Construção - DESTAQUE! */}
          <button
            onClick={() => navigate('missoes')}
            className="bg-gradient-to-br from-orange-500 via-red-500 to-pink-600 rounded-2xl p-6 text-white text-left shadow-lg hover:scale-105 transition-transform group col-span-2 md:col-span-3 relative overflow-hidden"
          >
            {/* Brilho animado */}
            <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/20 to-transparent animate-shimmer" />
            
            <div className="relative z-10">
              <div className="flex items-center justify-between mb-2">
                <div className="text-5xl">🏗️</div>
                <span className="bg-[#FFBE0B] text-navy px-3 py-1 rounded-full text-xs font-bold animate-bounce-slow">
                  QUENTE! 🔥
                </span>
              </div>
              <h3 className="text-white mb-1 text-xl">Missões de Construção</h3>
              <p className="text-white/80 text-sm mb-3">
                Resolva questões temáticas e desbloqueie componentes para construir sua casa! 🏠
              </p>
              <div className="flex items-center gap-2 text-xs">
                <div className="bg-white/20 rounded-lg px-3 py-1.5 inline-block">
                  6 missões disponíveis hoje
                </div>
                <div className="bg-white/20 rounded-lg px-3 py-1.5 inline-flex items-center gap-1">
                  <span>2/20 completas</span>
                  <span>📊</span>
                </div>
                <div className="bg-white/20 rounded-lg px-3 py-1.5 inline-block">
                  Começar agora →
                </div>
              </div>
            </div>
          </button>

          {/* Hall da Academia */}
          <button
            onClick={() => navigate('vila-ninja')}
            className="bg-gradient-to-br from-indigo-600 via-purple-600 to-pink-600 rounded-2xl p-6 text-white text-left shadow-lg hover:scale-105 transition-transform group col-span-2 md:col-span-2 relative overflow-hidden"
          >
            {/* Brilho animado */}
            <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/20 to-transparent animate-shimmer" />
            
            <div className="relative z-10">
              <div className="flex items-center justify-between mb-2">
                <div className="text-5xl">🏰</div>
                <span className="bg-[#FFBE0B] text-navy px-3 py-1 rounded-full text-xs font-bold animate-bounce-slow">
                  NOVO!
                </span>
              </div>
              <h3 className="text-white mb-1 text-xl">Vila Ninja - Hub Principal</h3>
              <p className="text-white/80 text-sm mb-3">
                Acesse todos os castelos organizados! Modo Jogando e Modo Normal disponíveis ✨
              </p>
              <div className="flex items-center gap-2 text-xs">
                <div className="bg-white/20 rounded-lg px-3 py-1.5 inline-flex items-center gap-1">
                  <span>8 Castelos</span>
                  <span className="w-2 h-2 bg-green-400 rounded-full animate-pulse" />
                </div>
                <div className="bg-white/20 rounded-lg px-3 py-1.5 inline-block">
                  Explorar agora →
                </div>
              </div>
            </div>
          </button>

          {/* Minha Casa */}
          <button
            onClick={() => navigate('minha-casa')}
            className="bg-gradient-to-br from-green-500 to-teal-600 rounded-2xl p-6 text-white text-left shadow-lg hover:scale-105 transition-transform group"
          >
            <div className="text-4xl mb-2">🏠</div>
            <h3 className="text-white mb-1">Minha Casa</h3>
            <p className="text-white/80 text-sm">2/20 componentes</p>
            <div className="mt-3 text-xs bg-white/20 rounded-lg px-3 py-1.5 inline-block">
              Ver progresso →
            </div>
          </button>

          {/* NOVO: Simulado de Português - 1000 QUESTÕES! */}
          <button
            onClick={() => setShowSimuladoPortugues(true)}
            className="bg-gradient-to-br from-blue-600 via-indigo-600 to-purple-600 rounded-2xl p-6 text-white text-left shadow-lg hover:scale-105 transition-transform group col-span-2 md:col-span-2 relative overflow-hidden"
          >
            {/* Brilho animado */}
            <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/20 to-transparent animate-shimmer" />
            
            <div className="relative z-10">
              <div className="flex items-center justify-between mb-2">
                <div className="text-5xl">📝</div>
                <span className="bg-[#FFBE0B] text-navy px-3 py-1 rounded-full text-xs font-bold animate-bounce-slow">
                  1000 QUESTÕES! ✨
                </span>
              </div>
              <h3 className="text-white mb-1 text-xl">Simulado de Português</h3>
              <p className="text-white/80 text-sm mb-3">
                Do CA até 3º ano EM! Banco completo com explicações pedagógicas 📚
              </p>
              <div className="flex items-center gap-2 text-xs flex-wrap">
                <div className="bg-white/20 rounded-lg px-3 py-1.5 inline-block">
                  13 níveis escolares
                </div>
                <div className="bg-white/20 rounded-lg px-3 py-1.5 inline-flex items-center gap-1">
                  <span>Dificuldade 1-10</span>
                  <span>⭐</span>
                </div>
                <div className="bg-white/20 rounded-lg px-3 py-1.5 inline-block">
                  Começar agora →
                </div>
              </div>
            </div>
          </button>

          <button
            data-tutorial="avatar-card"
            onClick={() => navigate('personalizar-avatar')}
            className="bg-gradient-to-br from-purple-500 to-pink-500 rounded-2xl p-6 text-white text-left shadow-lg hover:scale-105 transition-transform group"
          >
            <div className="text-4xl mb-2">🥷</div>
            <h3 className="text-white mb-1">Meu Avatar</h3>
            <p className="text-white/80 text-sm">Personalize seu ninja</p>
            <div className="mt-3 text-xs bg-white/20 rounded-lg px-3 py-1.5 inline-block">
              Editar agora →
            </div>
          </button>

          <button
            onClick={() => navigate('loja-moedas')}
            className="bg-gradient-to-br from-yellow-400 to-orange-500 rounded-2xl p-6 text-white text-left shadow-lg hover:scale-105 transition-transform group"
          >
            <div className="text-4xl mb-2">🛍️</div>
            <h3 className="text-white mb-1">Loja de Roupas</h3>
            <p className="text-white/80 text-sm">Compre com moedas</p>
            <div className="mt-3 text-xs bg-white/20 rounded-lg px-3 py-1.5 inline-block flex items-center gap-1">
              <span>{user.coins}</span>
              <span>💰</span>
            </div>
          </button>

          <button
            data-tutorial="comunidade-card"
            onClick={() => navigate('comunidade')}
            className="bg-gradient-to-br from-[#3A86FF] to-[#E63946] rounded-2xl p-6 text-white text-left shadow-lg hover:scale-105 transition-transform group col-span-2 md:col-span-1"
          >
            <div className="text-4xl mb-2">💬</div>
            <h3 className="text-white mb-1">Comunidade</h3>
            <p className="text-white/80 text-sm">Chat, ranking e muito mais</p>
            <div className="mt-3 text-xs bg-white/20 rounded-lg px-3 py-1.5 inline-block">
              Ver TOP 100 →
            </div>
          </button>
        </div>

        {/* Título */}
        <div className="text-center md:text-left">
          <h2 className="mb-2">Concursos Disponíveis</h2>
          <p className="text-muted-foreground">Clique no slide para ver o edital e começar a estudar</p>
        </div>

        {/* Banners/Anúncios Slider */}
        <div>
          <h3 className="mb-4">📢 Anúncios e Novidades</h3>
          <Suspense fallback={<MiniLoader />}>
            <BannersSlider />
          </Suspense>
        </div>

        {/* Sliders de Concursos - RESPONSIVO */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {concursos.map((concurso, index) => (
            <Suspense key={concurso.id} fallback={<MiniLoader />}>
              <ConcursoSliderCard
                concurso={concurso}
                onClick={() => handleConcursoClick(concurso, index)}
              />
            </Suspense>
          ))}
        </div>

        {/* Info */}
        <div className="bg-blue-50 border-2 border-blue-200 rounded-2xl p-4 md:p-6 text-center">
          <p className="text-sm md:text-base text-blue-900">
            💡 <strong>Dica:</strong> Complete questões para ganhar moedas e desbloquear novos concursos!
          </p>
        </div>
      </div>

      {/* Bottom Navigation */}
      <div className="fixed bottom-0 left-0 right-0 bg-white border-t shadow-lg z-50">
        <div className="flex items-center justify-around py-3 px-6 max-w-md mx-auto">
          <button className="flex flex-col items-center gap-1 text-navy">
            <div className="text-2xl">🏠</div>
            <span className="text-xs">Home</span>
          </button>
          <button
            onClick={() => navigate('conquistas')}
            className="flex flex-col items-center gap-1 text-muted-foreground hover:text-navy transition-colors"
          >
            <div className="text-2xl">🏆</div>
            <span className="text-xs">Conquistas</span>
          </button>
          <button
            onClick={() => navigate('loja')}
            className="flex flex-col items-center gap-1 text-muted-foreground hover:text-navy transition-colors"
          >
            <div className="text-2xl">🛍️</div>
            <span className="text-xs">Loja</span>
          </button>
          <button
            onClick={() => navigate('perfil')}
            className="flex flex-col items-center gap-1 text-muted-foreground hover:text-navy transition-colors"
          >
            <div className="text-2xl">👤</div>
            <span className="text-xs">Perfil</span>
          </button>
        </div>
      </div>

      {/* Botão Flutuante de Acesso Admin/Professor */}
      <div className="fixed bottom-20 right-4 z-40">
        {!showAccessMenu && (
          <div className="absolute -top-2 -left-20 bg-red-600 text-white text-xs px-2 py-1 rounded-lg shadow-lg animate-bounce">
            👨‍💼 Admin
          </div>
        )}
        <button
          onClick={() => setShowAccessMenu(!showAccessMenu)}
          className="w-14 h-14 bg-gradient-to-br from-red-600 to-gray-900 rounded-full shadow-2xl flex items-center justify-center text-white hover:scale-110 transition-transform relative group"
        >
          <Shield className="w-7 h-7 relative z-10" />
          <div className="absolute inset-0 bg-red-500 rounded-full opacity-0 group-hover:opacity-20 transition-opacity animate-pulse" />
        </button>
      </div>

      {/* Menu de Acesso */}
      {showAccessMenu && (
        <>
          <div 
            className="fixed inset-0 bg-black/20 backdrop-blur-sm z-40"
            onClick={() => setShowAccessMenu(false)}
          />
          <div className="fixed bottom-36 right-4 bg-white rounded-2xl shadow-2xl p-4 z-50 space-y-2 min-w-[200px]">
            <button
              onClick={handleAdminAccess}
              className="w-full flex items-center gap-3 p-3 bg-gradient-to-r from-red-600 to-red-700 text-white rounded-xl hover:opacity-90 transition-opacity"
            >
              <Shield className="w-5 h-5" />
              <div className="text-left">
                <p className="font-semibold text-sm">Admin</p>
                <p className="text-xs text-white/80">Painel administrativo</p>
              </div>
            </button>
            
            <button
              onClick={handleProfessorAccess}
              className="w-full flex items-center gap-3 p-3 bg-gradient-to-r from-purple-600 to-indigo-700 text-white rounded-xl hover:opacity-90 transition-opacity"
            >
              <GraduationCap className="w-5 h-5" />
              <div className="text-left">
                <p className="font-semibold text-sm">Professor</p>
                <p className="text-xs text-white/80">Painel do professor</p>
              </div>
            </button>

            <button
              onClick={() => setShowAccessMenu(false)}
              className="w-full p-2 text-sm text-muted-foreground hover:text-foreground transition-colors"
            >
              Cancelar
            </button>
          </div>
        </>
      )}

      {/* Botão Flutuante de Tutoriais */}
      <button
        onClick={() => setShowTutorialMenu(true)}
        className="fixed bottom-20 left-4 w-14 h-14 bg-gradient-to-br from-[#3A86FF] to-[#E63946] rounded-full shadow-2xl flex items-center justify-center text-white hover:scale-110 transition-transform z-40 animate-pulse"
      >
        <HelpCircle className="w-7 h-7" />
      </button>

      {/* Botão Flutuante do Anjo da Guarda */}
      <button
        onClick={() => setShowAnjo(true)}
        className="fixed top-24 left-4 w-16 h-16 bg-gradient-to-br from-yellow-300 via-yellow-400 to-yellow-500 rounded-full shadow-2xl flex items-center justify-center text-white hover:scale-110 transition-transform z-40 border-4 border-white animate-bounce-slow"
        title="Chamar o Anjo da Guarda"
      >
        <span className="text-3xl animate-pulse">😇</span>
      </button>

      {/* Menu de Tutoriais */}
      {showTutorialMenu && (
        <Suspense fallback={<MiniLoader />}>
          <TutorialMenu
            onClose={() => setShowTutorialMenu(false)}
            onSelectTutorial={handleTutorialStart}
            progress={tutorialProgress}
          />
        </Suspense>
      )}

      {/* Overlay de Tutorial */}
      {activeTutorial && (
        <Suspense fallback={<MiniLoader />}>
          <TutorialOverlay
            tutorial={activeTutorial}
            onComplete={handleTutorialComplete}
            onClose={() => setActiveTutorial(null)}
          />
        </Suspense>
      )}

      {/* Overlay de Dra. Sofia */}
      {showDraSofia && (
        <Suspense fallback={<MiniLoader />}>
          <DraSofia
            onClose={() => setShowDraSofia(false)}
          />
        </Suspense>
      )}

      {/* Overlay de Anjo da Guarda */}
      {showAnjo && (
        <Suspense fallback={<MiniLoader />}>
          <AnjoDaGuarda
            onClose={() => setShowAnjo(false)}
          />
        </Suspense>
      )}

      {/* Overlay de Simulado de Português */}
      {showSimuladoPortugues && (
        <Suspense fallback={<MiniLoader />}>
          <SimuladoPortugues
            onClose={() => setShowSimuladoPortugues(false)}
          />
        </Suspense>
      )}
    </div>
  );
}