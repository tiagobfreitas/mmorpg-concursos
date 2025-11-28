/**
 * 🎯 CONTEÚDO PRINCIPAL DO APP
 * Componente interno que tem acesso ao ModoContext
 */

import { useState, lazy, Suspense } from 'react';
import { useModo } from './context/ModoContext';

// Lazy loading de componentes pesados
const AuthExample = lazy(() => import('./screens/auth/AuthExample'));
const Login = lazy(() => import('./screens/aluno/Login'));
const EscolhaModo = lazy(() => import('./screens/aluno/EscolhaModo'));
const ModoEstudo = lazy(() => import('./screens/aluno/ModoEstudo'));
const EstudoQuestao = lazy(() => import('./screens/aluno/EstudoQuestao'));
const HomeGame = lazy(() => import('./screens/aluno/HomeGame'));
const MapaSatelite = lazy(() => import('./components/MapaSatelite'));
const EmConstrucao = lazy(() => import('./screens/aluno/EmConstrucao'));

// Lazy loading das telas de funcionalidades
const MissoesScreen = lazy(() => import('./screens/aluno/MissoesScreen'));
const MissaoQuestoes = lazy(() => import('./screens/aluno/MissaoQuestoes'));
const VilaNinja = lazy(() => import('./screens/aluno/VilaNinja'));
const MinhaCasa = lazy(() => import('./screens/aluno/MinhaCasa'));
const PersonalizarAvatar = lazy(() => import('./screens/aluno/PersonalizarAvatar'));
const LojaAvatar = lazy(() => import('./screens/aluno/LojaAvatar'));
const LojaDeMoedas = lazy(() => import('./screens/aluno/LojaDeMoedas'));
const ComunidadeScreen = lazy(() => import('./screens/aluno/ComunidadeScreen'));
const Conquistas = lazy(() => import('./screens/aluno/Conquistas'));
const Perfil = lazy(() => import('./screens/aluno/Perfil'));
const Edital = lazy(() => import('./screens/aluno/Edital'));
const BuscarAlunos = lazy(() => import('./screens/aluno/BuscarAlunos'));
const PerfilPublico = lazy(() => import('./screens/aluno/PerfilPublico'));
const MapaMentalPortugues = lazy(() => import('./screens/aluno/MapaMentalPortugues'));
const Flashcards = lazy(() => import('./screens/aluno/Flashcards'));
const PortuguesCompleto = lazy(() => import('./screens/aluno/PortuguesCompleto'));

// Lazy loading dos Hubs
const HubEstudos = lazy(() => import('./screens/aluno/HubEstudos'));
const HubConcursos = lazy(() => import('./screens/aluno/HubConcursos'));
const HubAvatar = lazy(() => import('./screens/aluno/HubAvatar'));
const HubMentores = lazy(() => import('./screens/aluno/HubMentores'));
const HubMissoes = lazy(() => import('./screens/aluno/HubMissoes'));
const AlbertEinsteinHub = lazy(() => import('./screens/aluno/AlbertEinsteinHub'));
const PapaiNoelHub = lazy(() => import('./screens/aluno/PapaiNoelHub'));

// Lazy loading de telas de estudo
const GradeMaterias = lazy(() => import('./screens/aluno/GradeMaterias'));
const MateriaDetail = lazy(() => import('./screens/aluno/MateriaDetail'));
const RegrasMateria = lazy(() => import('./screens/aluno/RegrasMateria'));
const ConcursoDetail = lazy(() => import('./screens/aluno/ConcursoDetail'));
const Simulado = lazy(() => import('./screens/aluno/Simulado'));
const EscolherBancaSimulado = lazy(() => import('./screens/aluno/EscolherBancaSimulado'));
const Questoes = lazy(() => import('./screens/aluno/Questoes'));
const Resultado = lazy(() => import('./screens/aluno/Resultado'));
const QuadroRascunho = lazy(() => import('./screens/aluno/QuadroRascunho'));
const HallPrincipal = lazy(() => import('./screens/aluno/HallPrincipal'));
const Onboarding = lazy(() => import('./screens/aluno/Onboarding'));

// Loading screen
function LoadingScreen() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-navy via-accent to-ninja-red flex items-center justify-center">
      <div className="text-center">
        <div className="text-6xl mb-4 animate-bounce">🥷</div>
        <h2 className="text-white mb-2">Concurseiro Ninja</h2>
        <p className="text-white/70">Carregando...</p>
        <div className="mt-4 w-48 h-2 bg-white/20 rounded-full overflow-hidden mx-auto">
          <div className="h-full bg-white rounded-full animate-loading-bar"></div>
        </div>
      </div>
    </div>
  );
}

export default function AppContent() {
  const { modo, setModo } = useModo();
  const [currentScreen, setCurrentScreen] = useState<string>('auth');
  const [screenData, setScreenData] = useState<any>(null);
  const [userType, setUserType] = useState<'aluno' | 'professor' | 'admin' | null>(null);
  const [usuarioLogado, setUsuarioLogado] = useState<any>(null);

  const navigate = (screen: string, data?: any) => {
    setCurrentScreen(screen);
    setScreenData(data || null);
  };

  const handleLoginSuccess = (perfil: 'aluno' | 'professor' | 'admin' | null, dados: { email: string; senha: string }) => {
    console.log('✅ Login bem-sucedido!', perfil, dados);
    
    setUserType(perfil);
    setUsuarioLogado({
      email: dados.email,
      perfil: perfil,
      timestamp: new Date()
    });

    if (perfil === 'aluno') {
      setCurrentScreen('escolha-modo');
    } else if (perfil === 'professor') {
      alert('🎓 Área do Professor em construção! Redirecionando para modo aluno...');
      setCurrentScreen('escolha-modo');
    } else if (perfil === 'admin') {
      alert('🛡️ Painel Administrativo em construção! Redirecionando para modo aluno...');
      setCurrentScreen('escolha-modo');
    }
  };

  const handleLogout = () => {
    setUsuarioLogado(null);
    setUserType(null);
    setModo(null);
    setCurrentScreen('auth');
  };

  const navigateToApp = (app: 'aluno' | 'professor' | 'admin') => {
    setUserType(app);
    
    if (app === 'professor') {
      alert('🎓 Área do Professor em construção!');
      setCurrentScreen('escolha-modo');
    } else if (app === 'admin') {
      alert('🛡️ Painel Administrativo em construção!');
      setCurrentScreen('escolha-modo');
    } else {
      setCurrentScreen('escolha-modo');
    }
  };

  const handleSelectMode = (mode: 'estudo' | 'game') => {
    setModo(mode); // Define o modo no contexto
    if (mode === 'estudo') {
      setCurrentScreen('modo-estudo');
    } else {
      setCurrentScreen('home');
    }
  };

  const voltarEscolhaModo = () => {
    setModo(null);
    setCurrentScreen('escolha-modo');
  };

  // Lista de telas implementadas
  const implementedScreens = [
    'auth', 'login', 'escolha-modo', 'modo-estudo', 'estudo-materia', 'estudo-questao',
    'home', 'mapa', 'missoes', 'missao-questoes', 'vila-ninja', 'minha-casa',
    'personalizar-avatar', 'loja-moedas', 'loja', 'comunidade', 'conquistas',
    'perfil', 'edital', 'buscar-alunos', 'perfil-publico', 'mapa-mental-portugues',
    'flashcards', 'portugues-completo', 'hub-estudos', 'hub-concursos', 'hub-avatar',
    'hub-mentores', 'hub-missoes', 'albert-einstein', 'papai-noel', 'grade-materias',
    'materia-detail', 'regras-materia', 'concurso-detail', 'simulado',
    'escolher-banca-simulado', 'questoes', 'resultado', 'quadro-rascunho',
    'hall-principal', 'onboarding'
  ];

  const isScreenImplemented = implementedScreens.includes(currentScreen);

  const screenTitles: Record<string, { titulo: string; descricao: string; emoji: string }> = {
    'missoes': {
      titulo: 'Central de Missões',
      descricao: 'Complete missões diárias e ganhe recompensas incríveis!',
      emoji: '🎯'
    },
    'vila-ninja': {
      titulo: 'Vila Ninja - Hub Principal',
      descricao: 'Explore todos os castelos organizados! Modo Jogando e Modo Normal estão disponíveis.',
      emoji: '🏰'
    },
    'perfil': {
      titulo: 'Meu Perfil',
      descricao: 'Veja suas estatísticas, progresso e informações pessoais.',
      emoji: '👤'
    },
    'edital': {
      titulo: 'Edital do Concurso',
      descricao: 'Visualize o edital completo e comece a estudar as matérias!',
      emoji: '📋'
    }
  };

  const screenInfo = screenTitles[currentScreen] || {
    titulo: 'Tela em Construção',
    descricao: 'Esta funcionalidade está sendo desenvolvida e estará disponível em breve!',
    emoji: '🚧'
  };

  return (
    <Suspense fallback={<LoadingScreen />}>
      {/* Tela não implementada */}
      {!isScreenImplemented && (
        <EmConstrucao 
          navigate={navigate}
          titulo={screenInfo.titulo}
          descricao={screenInfo.descricao}
          emoji={screenInfo.emoji}
        />
      )}

      {/* Sistema de Autenticação */}
      {currentScreen === 'auth' && (
        <AuthExample onLoginSuccess={handleLoginSuccess} />
      )}

      {/* Login ANTIGO */}
      {currentScreen === 'login' && (
        <Login navigate={navigate} navigateToApp={navigateToApp} />
      )}

      {/* Escolha de Modo */}
      {currentScreen === 'escolha-modo' && (
        <EscolhaModo 
          navigate={navigate} 
          onSelectMode={handleSelectMode}
          usuarioLogado={usuarioLogado}
          onLogout={handleLogout}
        />
      )}

      {/* MODO ESTUDO */}
      {currentScreen === 'modo-estudo' && (
        <ModoEstudo 
          navigate={navigate} 
          onBackToChoice={voltarEscolhaModo}
          usuarioLogado={usuarioLogado}
          onLogout={handleLogout}
        />
      )}

      {/* Questões do Modo Estudo */}
      {currentScreen === 'estudo-materia' && (
        <EstudoQuestao navigate={navigate} materia={screenData?.materia || "Português"} />
      )}

      {/* MODO GAME - Vila Ninja */}
      {currentScreen === 'home' && (
        <HomeGame navigate={navigate} onLogout={handleLogout} />
      )}

      {/* Onboarding */}
      {currentScreen === 'onboarding' && (
        <Onboarding navigate={navigate} />
      )}

      {/* Mapa */}
      {currentScreen === 'mapa' && (
        <MapaSatelite navigate={navigate} />
      )}

      {/* Missões */}
      {currentScreen === 'missoes' && (
        <MissoesScreen navigate={navigate} />
      )}

      {/* Missão Questões */}
      {currentScreen === 'missao-questoes' && (
        <MissaoQuestoes navigate={navigate} mission={screenData?.missao} />
      )}

      {/* Vila Ninja */}
      {currentScreen === 'vila-ninja' && (
        <VilaNinja navigate={navigate} userName="Ninja" />
      )}

      {/* Hub Estudos */}
      {currentScreen === 'hub-estudos' && (
        <HubEstudos navigate={navigate} />
      )}

      {/* Hub Concursos */}
      {currentScreen === 'hub-concursos' && (
        <HubConcursos navigate={navigate} />
      )}

      {/* Hub Avatar */}
      {currentScreen === 'hub-avatar' && (
        <HubAvatar navigate={navigate} />
      )}

      {/* Hub Mentores */}
      {currentScreen === 'hub-mentores' && (
        <HubMentores navigate={navigate} />
      )}

      {/* Hub Missões */}
      {currentScreen === 'hub-missoes' && (
        <HubMissoes navigate={navigate} />
      )}

      {/* Albert Einstein Hub */}
      {currentScreen === 'albert-einstein' && (
        <AlbertEinsteinHub navigate={navigate} />
      )}

      {/* Papai Noel Hub */}
      {currentScreen === 'papai-noel' && (
        <PapaiNoelHub navigate={navigate} />
      )}

      {/* Minha Casa */}
      {currentScreen === 'minha-casa' && (
        <MinhaCasa navigate={navigate} />
      )}

      {/* Personalizar Avatar */}
      {currentScreen === 'personalizar-avatar' && (
        <PersonalizarAvatar navigate={navigate} />
      )}

      {/* Loja Avatar */}
      {currentScreen === 'loja' && (
        <LojaAvatar navigate={navigate} />
      )}

      {/* Loja de Moedas */}
      {currentScreen === 'loja-moedas' && (
        <LojaDeMoedas navigate={navigate} />
      )}

      {/* Comunidade */}
      {currentScreen === 'comunidade' && (
        <ComunidadeScreen navigate={navigate} />
      )}

      {/* Conquistas */}
      {currentScreen === 'conquistas' && (
        <Conquistas navigate={navigate} />
      )}

      {/* Perfil */}
      {currentScreen === 'perfil' && (
        <Perfil navigate={navigate} />
      )}

      {/* Edital */}
      {currentScreen === 'edital' && (
        <Edital navigate={navigate} />
      )}

      {/* Buscar Alunos */}
      {currentScreen === 'buscar-alunos' && (
        <BuscarAlunos navigate={navigate} />
      )}

      {/* Perfil Público */}
      {currentScreen === 'perfil-publico' && (
        <PerfilPublico navigate={navigate} aluno={screenData?.aluno} />
      )}

      {/* Mapa Mental Português */}
      {currentScreen === 'mapa-mental-portugues' && (
        <MapaMentalPortugues navigate={navigate} />
      )}

      {/* Flashcards */}
      {currentScreen === 'flashcards' && (
        <Flashcards navigate={navigate} />
      )}

      {/* Português Completo */}
      {currentScreen === 'portugues-completo' && (
        <PortuguesCompleto navigate={navigate} />
      )}

      {/* Grade de Matérias */}
      {currentScreen === 'grade-materias' && (
        <GradeMaterias navigate={navigate} />
      )}

      {/* Detalhes da Matéria */}
      {currentScreen === 'materia-detail' && (
        <MateriaDetail navigate={navigate} />
      )}

      {/* Regras da Matéria */}
      {currentScreen === 'regras-materia' && (
        <RegrasMateria navigate={navigate} />
      )}

      {/* Detalhes do Concurso */}
      {currentScreen === 'concurso-detail' && (
        <ConcursoDetail navigate={navigate} />
      )}

      {/* Simulado */}
      {currentScreen === 'simulado' && (
        <Simulado navigate={navigate} />
      )}

      {/* Escolher Banca Simulado */}
      {currentScreen === 'escolher-banca-simulado' && (
        <EscolherBancaSimulado navigate={navigate} />
      )}

      {/* Questões */}
      {currentScreen === 'questoes' && (
        <Questoes navigate={navigate} />
      )}

      {/* Resultado */}
      {currentScreen === 'resultado' && (
        <Resultado navigate={navigate} />
      )}

      {/* Quadro Rascunho */}
      {currentScreen === 'quadro-rascunho' && (
        <QuadroRascunho navigate={navigate} />
      )}

      {/* Hall Principal */}
      {currentScreen === 'hall-principal' && (
        <HallPrincipal navigate={navigate} />
      )}
    </Suspense>
  );
}
