/**
 * 🔐 LOGIN ADMINISTRADOR
 * 
 * Tela de acesso para administradores da plataforma
 * Design: Corporativo, profissional, seguro
 */

import { useState } from 'react';
import { Shield, Lock, Mail, Eye, EyeOff, AlertCircle, Settings, BarChart3, Users, BookOpen } from 'lucide-react';

interface LoginAdministradorProps {
  onLogin: (dados: { email: string; senha: string }) => void;
  onVoltar?: () => void;
}

export default function LoginAdministrador({ onLogin, onVoltar }: LoginAdministradorProps) {
  const [email, setEmail] = useState('');
  const [senha, setSenha] = useState('');
  const [mostrarSenha, setMostrarSenha] = useState(false);
  const [erro, setErro] = useState('');
  const [carregando, setCarregando] = useState(false);
  const [lembrarMe, setLembrarMe] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setErro('');

    if (!email || !senha) {
      setErro('Preencha todos os campos obrigatórios');
      return;
    }

    if (!email.includes('@')) {
      setErro('E-mail inválido');
      return;
    }

    setCarregando(true);

    // Simulação de login
    setTimeout(() => {
      onLogin({ email, senha });
      setCarregando(false);
    }, 1500);
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-900 via-slate-800 to-slate-900 flex items-center justify-center p-4">
      {/* Background Pattern */}
      <div className="absolute inset-0 opacity-10">
        <div className="absolute inset-0" style={{
          backgroundImage: `repeating-linear-gradient(45deg, transparent, transparent 35px, rgba(255,255,255,.05) 35px, rgba(255,255,255,.05) 70px)`
        }} />
      </div>

      {/* Container Principal */}
      <div className="relative w-full max-w-6xl grid grid-cols-1 lg:grid-cols-2 gap-0 bg-white rounded-3xl shadow-2xl overflow-hidden">
        
        {/* Lado Esquerdo - Informações */}
        <div className="hidden lg:flex flex-col justify-between bg-gradient-to-br from-slate-800 to-slate-900 p-12 text-white">
          {/* Logo/Título */}
          <div>
            <div className="flex items-center gap-3 mb-8">
              <div className="w-16 h-16 rounded-2xl bg-gradient-to-br from-blue-500 to-indigo-600 flex items-center justify-center shadow-lg">
                <Shield className="w-10 h-10 text-white" />
              </div>
              <div>
                <h1 className="text-2xl font-bold">Concurseiro Ninja</h1>
                <p className="text-blue-300 text-sm">Painel Administrativo</p>
              </div>
            </div>

            <div className="space-y-6 mt-12">
              <div className="flex items-start gap-4">
                <div className="w-12 h-12 rounded-xl bg-blue-500/20 flex items-center justify-center flex-shrink-0">
                  <Settings className="w-6 h-6 text-blue-400" />
                </div>
                <div>
                  <h3 className="font-semibold mb-1">Controle Total</h3>
                  <p className="text-sm text-slate-300">Gerencie toda a plataforma, usuários e conteúdos</p>
                </div>
              </div>

              <div className="flex items-start gap-4">
                <div className="w-12 h-12 rounded-xl bg-green-500/20 flex items-center justify-center flex-shrink-0">
                  <BarChart3 className="w-6 h-6 text-green-400" />
                </div>
                <div>
                  <h3 className="font-semibold mb-1">Análises Avançadas</h3>
                  <p className="text-sm text-slate-300">Dashboards completos com métricas detalhadas</p>
                </div>
              </div>

              <div className="flex items-start gap-4">
                <div className="w-12 h-12 rounded-xl bg-purple-500/20 flex items-center justify-center flex-shrink-0">
                  <Users className="w-6 h-6 text-purple-400" />
                </div>
                <div>
                  <h3 className="font-semibold mb-1">Gestão de Equipe</h3>
                  <p className="text-sm text-slate-300">Administre professores, alunos e permissões</p>
                </div>
              </div>

              <div className="flex items-start gap-4">
                <div className="w-12 h-12 rounded-xl bg-orange-500/20 flex items-center justify-center flex-shrink-0">
                  <BookOpen className="w-6 h-6 text-orange-400" />
                </div>
                <div>
                  <h3 className="font-semibold mb-1">Conteúdo Completo</h3>
                  <p className="text-sm text-slate-300">Gerencie matérias, questões e materiais</p>
                </div>
              </div>
            </div>
          </div>

          {/* Footer */}
          <div className="text-sm text-slate-400 border-t border-slate-700 pt-6">
            <p>© 2025 Concurseiro Ninja. Todos os direitos reservados.</p>
            <p className="mt-2">Acesso restrito a administradores autorizados.</p>
          </div>
        </div>

        {/* Lado Direito - Formulário */}
        <div className="p-8 md:p-12 flex flex-col justify-center">
          {/* Header Mobile */}
          <div className="lg:hidden mb-8 text-center">
            <div className="w-16 h-16 rounded-2xl bg-gradient-to-br from-blue-500 to-indigo-600 flex items-center justify-center shadow-lg mx-auto mb-4">
              <Shield className="w-10 h-10 text-white" />
            </div>
            <h1 className="text-2xl font-bold text-slate-800">Concurseiro Ninja</h1>
            <p className="text-slate-600 text-sm">Painel Administrativo</p>
          </div>

          {/* Título */}
          <div className="mb-8">
            <h2 className="text-3xl font-bold text-slate-800 mb-2">Área Administrativa</h2>
            <p className="text-slate-600">Acesse o painel de controle da plataforma</p>
          </div>

          {/* Mensagem de Erro */}
          {erro && (
            <div className="mb-6 bg-red-50 border-l-4 border-red-500 rounded-lg p-4 flex items-start gap-3">
              <AlertCircle className="w-5 h-5 text-red-500 flex-shrink-0 mt-0.5" />
              <div>
                <p className="text-sm font-semibold text-red-800">Erro no login</p>
                <p className="text-sm text-red-700">{erro}</p>
              </div>
            </div>
          )}

          {/* Formulário */}
          <form onSubmit={handleSubmit} className="space-y-6">
            {/* E-mail */}
            <div>
              <label className="block text-sm font-semibold text-slate-700 mb-2">
                E-mail Corporativo
              </label>
              <div className="relative">
                <Mail className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-slate-400" />
                <input
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="admin@concurseiro.ninja"
                  className="w-full pl-12 pr-4 py-3.5 border-2 border-slate-200 rounded-xl focus:border-blue-500 focus:ring-4 focus:ring-blue-500/10 outline-none transition-all"
                  disabled={carregando}
                />
              </div>
            </div>

            {/* Senha */}
            <div>
              <label className="block text-sm font-semibold text-slate-700 mb-2">
                Senha
              </label>
              <div className="relative">
                <Lock className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-slate-400" />
                <input
                  type={mostrarSenha ? 'text' : 'password'}
                  value={senha}
                  onChange={(e) => setSenha(e.target.value)}
                  placeholder="••••••••"
                  className="w-full pl-12 pr-12 py-3.5 border-2 border-slate-200 rounded-xl focus:border-blue-500 focus:ring-4 focus:ring-blue-500/10 outline-none transition-all"
                  disabled={carregando}
                />
                <button
                  type="button"
                  onClick={() => setMostrarSenha(!mostrarSenha)}
                  className="absolute right-4 top-1/2 -translate-y-1/2 text-slate-400 hover:text-slate-600 transition-colors"
                  disabled={carregando}
                >
                  {mostrarSenha ? <EyeOff className="w-5 h-5" /> : <Eye className="w-5 h-5" />}
                </button>
              </div>
            </div>

            {/* Opções */}
            <div className="flex items-center justify-between">
              <label className="flex items-center gap-2 cursor-pointer">
                <input
                  type="checkbox"
                  checked={lembrarMe}
                  onChange={(e) => setLembrarMe(e.target.checked)}
                  className="w-4 h-4 text-blue-600 border-slate-300 rounded focus:ring-2 focus:ring-blue-500"
                  disabled={carregando}
                />
                <span className="text-sm text-slate-600">Lembrar-me</span>
              </label>

              <button
                type="button"
                className="text-sm text-blue-600 hover:text-blue-700 font-semibold transition-colors"
                disabled={carregando}
              >
                Esqueceu a senha?
              </button>
            </div>

            {/* Botão de Login */}
            <button
              type="submit"
              disabled={carregando}
              className="w-full bg-gradient-to-r from-blue-600 to-indigo-600 hover:from-blue-700 hover:to-indigo-700 text-white py-4 rounded-xl font-semibold shadow-lg hover:shadow-xl transition-all disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center gap-2"
            >
              {carregando ? (
                <>
                  <div className="w-5 h-5 border-2 border-white/30 border-t-white rounded-full animate-spin" />
                  Autenticando...
                </>
              ) : (
                <>
                  <Shield className="w-5 h-5" />
                  Acessar Painel Administrativo
                </>
              )}
            </button>
          </form>

          {/* Voltar */}
          {onVoltar && (
            <div className="mt-6 text-center">
              <button
                onClick={onVoltar}
                className="text-sm text-slate-600 hover:text-slate-800 font-semibold transition-colors"
                disabled={carregando}
              >
                ← Voltar para seleção de perfil
              </button>
            </div>
          )}

          {/* Aviso de Segurança */}
          <div className="mt-8 bg-amber-50 border border-amber-200 rounded-xl p-4">
            <div className="flex items-start gap-3">
              <AlertCircle className="w-5 h-5 text-amber-600 flex-shrink-0 mt-0.5" />
              <div>
                <p className="text-xs font-semibold text-amber-900 mb-1">Área Restrita</p>
                <p className="text-xs text-amber-800">
                  Este acesso é monitorado. Tentativas não autorizadas serão registradas.
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
