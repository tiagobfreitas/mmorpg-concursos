import { StrictMode, useState } from 'react';
import { createRoot } from 'react-dom/client';
import { AppProvider } from './context/AppContext';
import ProfessorDashboard from './screens/professor/Dashboard';
import './index.css';

function ProfessorApp() {
  const [currentScreen, setCurrentScreen] = useState('dashboard');

  const navigate = (screen: string) => {
    if (screen === 'login' || screen === 'home') {
      // Voltar para app principal (aluno)
      window.location.href = '/';
    } else {
      setCurrentScreen(screen);
    }
  };

  return (
    <AppProvider>
      <div className="min-h-screen bg-gradient-to-br from-purple-900 via-indigo-900 to-blue-900">
        {/* Header */}
        <div className="bg-black/30 backdrop-blur-sm border-b border-white/10 p-4">
          <div className="max-w-7xl mx-auto flex items-center justify-between">
            <div className="flex items-center gap-3">
              <span className="text-4xl">👨‍🏫</span>
              <div>
                <h1 className="text-white text-xl">Painel do Professor</h1>
                <p className="text-white/60 text-sm">Gerencie conteúdos e alunos</p>
              </div>
            </div>
            <button
              onClick={() => window.location.href = '/'}
              className="bg-white/10 hover:bg-white/20 text-white px-4 py-2 rounded-lg transition-colors"
            >
              ← Voltar ao App
            </button>
          </div>
        </div>

        {/* Conteúdo */}
        <div className="max-w-7xl mx-auto p-6">
          <ProfessorDashboard navigate={navigate} />
        </div>
      </div>
    </AppProvider>
  );
}

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <ProfessorApp />
  </StrictMode>
);
