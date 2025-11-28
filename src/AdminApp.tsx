/**
 * 🎛️ ADMIN APP - APLICAÇÃO COMPLETA DO PAINEL ADMINISTRATIVO
 * 
 * Sistema completo de gerenciamento da plataforma Concurseiro Ninja
 */

import { useState } from 'react';
import { AppProvider } from './context/AppContext';
import AdminPanel from './screens/admin/AdminPanel';

function AdminLogin({ onLogin }: { onLogin: () => void }) {
  const [usuario, setUsuario] = useState('');
  const [senha, setSenha] = useState('');

  const handleLogin = (e: React.FormEvent) => {
    e.preventDefault();
    // Validação simples (substituir por autenticação real)
    if (usuario === 'admin' && senha === 'admin123') {
      onLogin();
    } else {
      alert('Credenciais inválidas!');
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-navy via-accent to-ninja-red flex items-center justify-center p-4">
      <div className="bg-white rounded-3xl shadow-2xl p-8 w-full max-w-md">
        {/* Logo */}
        <div className="text-center mb-8">
          <div className="text-6xl mb-4">🥷</div>
          <h1 className="text-navy text-2xl mb-2">Admin Panel</h1>
          <p className="text-muted-foreground">Concurseiro Ninja</p>
        </div>

        {/* Formulário */}
        <form onSubmit={handleLogin} className="space-y-4">
          <div>
            <label className="block text-sm font-semibold text-navy mb-2">
              Usuário
            </label>
            <input
              type="text"
              value={usuario}
              onChange={(e) => setUsuario(e.target.value)}
              placeholder="admin"
              className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
              required
            />
          </div>

          <div>
            <label className="block text-sm font-semibold text-navy mb-2">
              Senha
            </label>
            <input
              type="password"
              value={senha}
              onChange={(e) => setSenha(e.target.value)}
              placeholder="••••••••"
              className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
              required
            />
          </div>

          <button
            type="submit"
            className="w-full py-3 bg-gradient-to-r from-blue-600 to-purple-600 text-white rounded-lg font-semibold hover:opacity-90 transition-opacity"
          >
            Entrar no Painel
          </button>
        </form>

        {/* Info */}
        <div className="mt-6 p-4 bg-blue-50 rounded-lg">
          <p className="text-xs text-blue-900 text-center">
            🔒 <strong>Acesso restrito</strong><br />
            Apenas administradores autorizados
          </p>
        </div>

        {/* Credenciais de Teste */}
        <div className="mt-4 p-3 bg-yellow-50 border border-yellow-200 rounded-lg">
          <p className="text-xs text-yellow-900 text-center">
            <strong>🧪 Credenciais de Teste:</strong><br />
            Usuário: <code className="font-mono">admin</code><br />
            Senha: <code className="font-mono">admin123</code>
          </p>
        </div>
      </div>
    </div>
  );
}

export default function AdminApp() {
  const [autenticado, setAutenticado] = useState(false);

  const handleLogout = () => {
    setAutenticado(false);
  };

  return (
    <AppProvider>
      {!autenticado ? (
        <AdminLogin onLogin={() => setAutenticado(true)} />
      ) : (
        <AdminPanel onLogout={handleLogout} />
      )}
    </AppProvider>
  );
}
