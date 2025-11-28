# 🥷 CONCURSEIRO NINJA - CÓDIGO COMPLETO DO PROJETO

## 📋 ÍNDICE

1. [App Principal](#app-principal)
2. [Contexto Global](#contexto-global)
3. [Autenticação](#autenticação)
4. [Screens - Aluno](#screens-aluno)
5. [Screens - Admin](#screens-admin)
6. [Components Principais](#components-principais)
7. [Data & Configurações](#data-configurações)
8. [Estilos](#estilos)
9. [Vite Config](#vite-config)

---

# APP PRINCIPAL

## /App.tsx

```typescript
import { useState, lazy, Suspense } from 'react';
import './styles/globals.css';
import { AppProvider } from './context/AppContext';

// Lazy loading
const AuthExample = lazy(() => import('./screens/auth/AuthExample'));
const Login = lazy(() => import('./screens/aluno/Login'));
const EscolhaModo = lazy(() => import('./screens/aluno/EscolhaModo'));
const ModoEstudo = lazy(() => import('./screens/aluno/ModoEstudo'));
const EstudoMateria = lazy(() => import('./screens/aluno/EstudoMateria'));
const EstudoQuestao = lazy(() => import('./screens/aluno/EstudoQuestao'));
const HomeGame = lazy(() => import('./screens/aluno/HomeGame'));
const EmConstrucao = lazy(() => import('./screens/aluno/EmConstrucao'));
const MapaSatelite = lazy(() => import('./components/MapaSatelite'));

// Funcionalidades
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

// Hubs
const HubEstudos = lazy(() => import('./screens/aluno/HubEstudos'));
const HubConcursos = lazy(() => import('./screens/aluno/HubConcursos'));
const HubAvatar = lazy(() => import('./screens/aluno/HubAvatar'));
const HubMentores = lazy(() => import('./screens/aluno/HubMentores'));
const HubMissoes = lazy(() => import('./screens/aluno/HubMissoes'));
const AlbertEinsteinHub = lazy(() => import('./screens/aluno/AlbertEinsteinHub'));
const PapaiNoelHub = lazy(() => import('./screens/aluno/PapaiNoelHub'));

// Telas de estudo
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

function LoadingScreen() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-purple-600 via-pink-500 to-red-500 flex items-center justify-center">
      <div className="text-center">
        <div className="text-8xl mb-4 animate-bounce">🥷</div>
        <h2 className="text-white text-2xl mb-4">Carregando...</h2>
        <div className="w-64 h-2 bg-white/30 rounded-full overflow-hidden">
          <div className="h-full bg-white rounded-full animate-pulse" style={{ width: '70%' }}></div>
        </div>
      </div>
    </div>
  );
}

export default function App() {
  const [currentScreen, setCurrentScreen] = useState<string>('auth');
  const [screenData, setScreenData] = useState<any>(null);
  const [userType, setUserType] = useState<'aluno' | 'professor' | 'admin' | null>(null);
  const [usuarioLogado, setUsuarioLogado] = useState<any>(null);
  const [modoSelecionado, setModoSelecionado] = useState<'estudo' | 'game' | null>(null);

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
      alert('🎓 Área do Professor em construção!');
      setCurrentScreen('escolha-modo');
    } else if (perfil === 'admin') {
      alert('🛡️ Painel Administrativo em construção!');
      setCurrentScreen('escolha-modo');
    }
  };

  const handleLogout = () => {
    setUsuarioLogado(null);
    setUserType(null);
    setModoSelecionado(null);
    setCurrentScreen('auth');
  };

  const handleSelectMode = (mode: 'estudo' | 'game') => {
    setModoSelecionado(mode);
    if (mode === 'estudo') {
      setCurrentScreen('modo-estudo');
    } else {
      setCurrentScreen('home');
    }
  };

  const voltarEscolhaModo = () => {
    setModoSelecionado(null);
    setCurrentScreen('escolha-modo');
  };

  const implementedScreens = [
    'auth', 'login', 'escolha-modo', 'modo-estudo',
    'estudo-materia', 'estudo-questao', 'home', 'mapa',
    'missoes', 'missao-questoes', 'vila-ninja', 'minha-casa',
    'personalizar-avatar', 'loja-moedas', 'loja', 'comunidade',
    'conquistas', 'perfil', 'edital',
    'hub-estudos', 'hub-concursos', 'hub-avatar', 'hub-mentores',
    'hub-missoes', 'albert-einstein', 'papai-noel',
    'grade-materias', 'materia-detail', 'regras-materia',
    'concurso-detail', 'simulado', 'escolher-banca-simulado',
    'questoes', 'resultado', 'quadro-rascunho', 'hall-principal',
    'onboarding'
  ];

  const isScreenImplemented = implementedScreens.includes(currentScreen);

  return (
    <AppProvider>
      <Suspense fallback={<LoadingScreen />}>
        {!isScreenImplemented && (
          <EmConstrucao navigate={navigate} />
        )}

        {currentScreen === 'auth' && (
          <AuthExample onLoginSuccess={handleLoginSuccess} />
        )}

        {currentScreen === 'escolha-modo' && (
          <EscolhaModo 
            navigate={navigate} 
            onSelectMode={handleSelectMode}
            usuarioLogado={usuarioLogado}
            onLogout={handleLogout}
          />
        )}

        {currentScreen === 'modo-estudo' && (
          <ModoEstudo 
            navigate={navigate} 
            onBackToChoice={voltarEscolhaModo}
            usuarioLogado={usuarioLogado}
            onLogout={handleLogout}
          />
        )}

        {currentScreen === 'estudo-materia' && (
          <EstudoMateria navigate={navigate} materia={screenData?.materia} />
        )}

        {currentScreen === 'estudo-questao' && (
          <EstudoQuestao navigate={navigate} questaoData={screenData} />
        )}

        {currentScreen === 'home' && (
          <HomeGame 
            navigate={navigate} 
            onBackToChoice={voltarEscolhaModo}
            usuarioLogado={usuarioLogado}
            onLogout={handleLogout}
          />
        )}

        {currentScreen === 'mapa' && (
          <div className="w-full h-screen">
            <MapaSatelite />
          </div>
        )}

        {currentScreen === 'missoes' && (
          <MissoesScreen navigate={navigate} />
        )}

        {currentScreen === 'missao-questoes' && screenData?.mission && (
          <MissaoQuestoes navigate={navigate} mission={screenData.mission} />
        )}

        {currentScreen === 'vila-ninja' && (
          <VilaNinja navigate={navigate} userName="Ninja" />
        )}

        {currentScreen === 'minha-casa' && (
          <MinhaCasa navigate={navigate} />
        )}

        {currentScreen === 'personalizar-avatar' && (
          <PersonalizarAvatar navigate={navigate} />
        )}

        {currentScreen === 'loja-moedas' && (
          <LojaDeMoedas navigate={navigate} />
        )}

        {currentScreen === 'loja' && (
          <LojaAvatar navigate={navigate} />
        )}

        {currentScreen === 'comunidade' && (
          <ComunidadeScreen navigate={navigate} />
        )}

        {currentScreen === 'conquistas' && (
          <Conquistas navigate={navigate} />
        )}

        {currentScreen === 'perfil' && (
          <Perfil navigate={navigate} />
        )}

        {currentScreen === 'edital' && (
          <Edital navigate={navigate} />
        )}

        {currentScreen === 'hub-estudos' && (
          <HubEstudos navigate={navigate} />
        )}

        {currentScreen === 'hub-concursos' && (
          <HubConcursos navigate={navigate} />
        )}

        {currentScreen === 'hub-avatar' && (
          <HubAvatar navigate={navigate} />
        )}

        {currentScreen === 'hub-mentores' && (
          <HubMentores navigate={navigate} />
        )}

        {currentScreen === 'hub-missoes' && (
          <HubMissoes navigate={navigate} />
        )}

        {currentScreen === 'albert-einstein' && (
          <AlbertEinsteinHub navigate={navigate} />
        )}

        {currentScreen === 'papai-noel' && (
          <PapaiNoelHub navigate={navigate} />
        )}

        {currentScreen === 'grade-materias' && (
          <GradeMaterias navigate={navigate} />
        )}

        {currentScreen === 'materia-detail' && (
          <MateriaDetail navigate={navigate} materia={screenData?.materia} />
        )}

        {currentScreen === 'regras-materia' && (
          <RegrasMateria navigate={navigate} materia={screenData?.materia} />
        )}

        {currentScreen === 'concurso-detail' && (
          <ConcursoDetail navigate={navigate} concurso={screenData?.concurso} />
        )}

        {currentScreen === 'simulado' && (
          <Simulado navigate={navigate} />
        )}

        {currentScreen === 'escolher-banca-simulado' && (
          <EscolherBancaSimulado navigate={navigate} />
        )}

        {currentScreen === 'questoes' && (
          <Questoes navigate={navigate} />
        )}

        {currentScreen === 'resultado' && (
          <Resultado navigate={navigate} resultado={screenData?.resultado} />
        )}

        {currentScreen === 'quadro-rascunho' && (
          <QuadroRascunho navigate={navigate} />
        )}

        {currentScreen === 'hall-principal' && (
          <HallPrincipal navigate={navigate} />
        )}

        {currentScreen === 'onboarding' && (
          <Onboarding navigate={navigate} />
        )}
      </Suspense>
    </AppProvider>
  );
}
```

---

# CONTEXTO GLOBAL

## /context/AppContext.tsx

```typescript
import { createContext, useContext, useState, ReactNode } from 'react';

interface User {
  id: string;
  name: string;
  coins: number;
  xp: number;
  level: number;
  avatar: {
    head: string;
    body: string;
    legs: string;
    accessory?: string;
  };
}

interface AppContextType {
  user: User;
  updateUser: (updates: Partial<User>) => void;
  addCoins: (amount: number) => void;
  addXP: (amount: number) => void;
}

const AppContext = createContext<AppContextType | undefined>(undefined);

export function AppProvider({ children }: { children: ReactNode }) {
  const [user, setUser] = useState<User>({
    id: '1',
    name: 'Ninja Estudante',
    coins: 1000,
    xp: 2450,
    level: 5,
    avatar: {
      head: 'ninja-head',
      body: 'ninja-body',
      legs: 'ninja-legs',
      accessory: 'ninja-mask'
    }
  });

  const updateUser = (updates: Partial<User>) => {
    setUser(prev => ({ ...prev, ...updates }));
  };

  const addCoins = (amount: number) => {
    setUser(prev => ({ ...prev, coins: prev.coins + amount }));
  };

  const addXP = (amount: number) => {
    setUser(prev => {
      const newXP = prev.xp + amount;
      const newLevel = Math.floor(newXP / 500) + 1;
      return { ...prev, xp: newXP, level: newLevel };
    });
  };

  return (
    <AppContext.Provider value={{ user, updateUser, addCoins, addXP }}>
      {children}
    </AppContext.Provider>
  );
}

export function useApp() {
  const context = useContext(AppContext);
  if (context === undefined) {
    throw new Error('useApp must be used within an AppProvider');
  }
  return context;
}
```

---

# AUTENTICAÇÃO

## /screens/auth/AuthExample.tsx

```typescript
import { useState } from 'react';
import SelecionarPerfil from './SelecionarPerfil';
import LoginAluno from './LoginAluno';
import LoginProfessor from './LoginProfessor';
import LoginAdministrador from './LoginAdministrador';

type Perfil = 'aluno' | 'professor' | 'admin' | null;

interface AuthExampleProps {
  onLoginSuccess?: (perfil: Perfil, dados: { email: string; senha: string }) => void;
}

export default function AuthExample({ onLoginSuccess }: AuthExampleProps) {
  const [perfilSelecionado, setPerfilSelecionado] = useState<Perfil>(null);

  const handleSelecionarPerfil = (perfil: Perfil) => {
    setPerfilSelecionado(perfil);
  };

  const handleLogin = (dados: { email: string; senha: string }) => {
    console.log('Login realizado:', dados, 'Perfil:', perfilSelecionado);
    
    if (onLoginSuccess) {
      onLoginSuccess(perfilSelecionado, dados);
    }
  };

  const handleVoltar = () => {
    setPerfilSelecionado(null);
  };

  if (perfilSelecionado === 'aluno') {
    return <LoginAluno onLogin={handleLogin} onVoltar={handleVoltar} />;
  }

  if (perfilSelecionado === 'professor') {
    return <LoginProfessor onLogin={handleLogin} onVoltar={handleVoltar} />;
  }

  if (perfilSelecionado === 'admin') {
    return <LoginAdministrador onLogin={handleLogin} onVoltar={handleVoltar} />;
  }

  return <SelecionarPerfil onSelecionarPerfil={handleSelecionarPerfil} />;
}
```

## /screens/auth/SelecionarPerfil.tsx

```typescript
import { User, GraduationCap, Shield } from 'lucide-react';

interface SelecionarPerfilProps {
  onSelecionarPerfil: (perfil: 'aluno' | 'professor' | 'admin') => void;
}

export default function SelecionarPerfil({ onSelecionarPerfil }: SelecionarPerfilProps) {
  const perfis = [
    {
      tipo: 'aluno' as const,
      titulo: 'Aluno',
      descricao: 'Acesse o metaverso ninja e comece a estudar!',
      icon: User,
      cor: 'from-purple-600 to-pink-600',
      emoji: '🥷'
    },
    {
      tipo: 'professor' as const,
      titulo: 'Professor',
      descricao: 'Gerencie turmas e acompanhe o progresso dos alunos',
      icon: GraduationCap,
      cor: 'from-emerald-600 to-teal-600',
      emoji: '👨‍🏫'
    },
    {
      tipo: 'admin' as const,
      titulo: 'Administrador',
      descricao: 'Controle total da plataforma e conteúdo',
      icon: Shield,
      cor: 'from-blue-600 to-indigo-600',
      emoji: '🛡️'
    }
  ];

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-900 via-purple-900 to-slate-900 flex items-center justify-center p-4">
      <div className="max-w-5xl w-full">
        <div className="text-center mb-12">
          <div className="text-8xl mb-4">🥷</div>
          <h1 className="text-white mb-4">Concurseiro Ninja</h1>
          <p className="text-white/70 text-xl">Selecione como você deseja acessar</p>
        </div>

        <div className="grid md:grid-cols-3 gap-6">
          {perfis.map((perfil) => {
            const Icon = perfil.icon;
            return (
              <button
                key={perfil.tipo}
                onClick={() => onSelecionarPerfil(perfil.tipo)}
                className="group bg-white/10 backdrop-blur-lg rounded-3xl p-8 hover:bg-white/20 transition-all hover:scale-105 border-2 border-white/20 hover:border-white/40"
              >
                <div className={`w-20 h-20 rounded-2xl bg-gradient-to-br ${perfil.cor} flex items-center justify-center mx-auto mb-4 group-hover:scale-110 transition-transform text-4xl`}>
                  {perfil.emoji}
                </div>
                <h3 className="text-white mb-2">{perfil.titulo}</h3>
                <p className="text-white/60 text-sm">{perfil.descricao}</p>
              </button>
            );
          })}
        </div>
      </div>
    </div>
  );
}
```

---

Devido ao tamanho massivo do projeto (mais de 200 arquivos), vou criar um arquivo adicional com links organizados para você poder ver cada arquivo específico que desejar.

