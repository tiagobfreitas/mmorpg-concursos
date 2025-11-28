/**
 * 🥷 LOGIN ALUNO
 * 
 * Tela de acesso para alunos da plataforma
 * Design: Gamificado, ninja, motivacional, jovem
 */

import { useState } from 'react';
import { Zap, Lock, Mail, Eye, EyeOff, AlertCircle, Trophy, Target, Star, Flame, Sword, Shield } from 'lucide-react';

interface LoginAlunoProps {
  onLogin: (dados: { email: string; senha: string }) => void;
  onVoltar?: () => void;
}

export default function LoginAluno({ onLogin, onVoltar }: LoginAlunoProps) {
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
      setErro('Preencha todos os campos para começar sua jornada!');
      return;
    }

    if (!email.includes('@')) {
      setErro('E-mail inválido, ninja!');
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
    <div className="min-h-screen bg-gradient-to-br from-purple-900 via-indigo-900 to-blue-900 flex items-center justify-center p-4 relative overflow-hidden">
      {/* Background Animado */}
      <div className="absolute inset-0 opacity-20">
        <div className="absolute top-10 left-10 w-32 h-32 bg-yellow-400 rounded-full blur-3xl animate-pulse" />
        <div className="absolute top-40 right-20 w-40 h-40 bg-purple-400 rounded-full blur-3xl animate-pulse" style={{ animationDelay: '1s' }} />
        <div className="absolute bottom-20 left-1/3 w-36 h-36 bg-pink-400 rounded-full blur-3xl animate-pulse" style={{ animationDelay: '2s' }} />
        <div className="absolute bottom-40 right-1/4 w-48 h-48 bg-blue-400 rounded-full blur-3xl animate-pulse" style={{ animationDelay: '3s' }} />
      </div>

      {/* Estrelas decorativas */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        {[...Array(20)].map((_, i) => (
          <div
            key={i}
            className="absolute w-2 h-2 bg-white rounded-full animate-pulse"
            style={{
              top: `${Math.random() * 100}%`,
              left: `${Math.random() * 100}%`,
              animationDelay: `${Math.random() * 3}s`,
              opacity: Math.random() * 0.7 + 0.3
            }}
          />
        ))}
      </div>

      {/* Container Principal */}
      <div className="relative w-full max-w-6xl grid grid-cols-1 lg:grid-cols-2 gap-0 bg-gradient-to-br from-slate-900/95 to-slate-800/95 backdrop-blur-xl rounded-3xl shadow-2xl overflow-hidden border-2 border-purple-500/30">
        
        {/* Lado Esquerdo - Gamificação */}
        <div className="p-8 md:p-12 flex flex-col justify-center text-white relative overflow-hidden">
          {/* Ninja Logo */}
          <div className="relative mb-8">
            <div className="relative w-32 h-32 mx-auto">
              {/* Círculo externo animado */}
              <div className="absolute inset-0 bg-gradient-to-r from-purple-500 to-pink-500 rounded-full animate-spin" style={{ animationDuration: '3s' }} />
              <div className="absolute inset-1 bg-slate-900 rounded-full flex items-center justify-center">
                <div className="text-6xl">🥷</div>
              </div>
            </div>
            <h1 className="text-4xl font-bold text-center mt-4 bg-gradient-to-r from-purple-400 via-pink-400 to-blue-400 bg-clip-text text-transparent">
              Concurseiro Ninja
            </h1>
            <p className="text-center text-purple-300 mt-2">Seu caminho para a aprovação!</p>
          </div>

          {/* Mensagem Motivacional */}
          <div className="bg-gradient-to-r from-purple-600/20 to-pink-600/20 backdrop-blur-sm rounded-2xl p-6 border-2 border-purple-500/30 mb-6">
            <div className="flex items-start gap-4">
              <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-yellow-400 to-orange-500 flex items-center justify-center flex-shrink-0 shadow-lg">
                <Flame className="w-7 h-7 text-white" />
              </div>
              <div>
                <h3 className="font-bold text-lg mb-1">Continue sua jornada! 🚀</h3>
                <p className="text-sm text-purple-200">
                  Cada questão resolvida é um passo mais perto do seu objetivo!
                </p>
              </div>
            </div>
          </div>

          {/* Cards de Conquistas */}
          <div className="grid grid-cols-2 gap-4 mb-6">
            <div className="bg-gradient-to-br from-yellow-500/20 to-orange-500/20 rounded-xl p-4 border-2 border-yellow-500/30">
              <div className="flex items-center gap-3 mb-2">
                <Trophy className="w-6 h-6 text-yellow-400" />
                <span className="font-bold text-yellow-400">Nível 15</span>
              </div>
              <p className="text-xs text-yellow-200">Ninja em Treinamento</p>
            </div>

            <div className="bg-gradient-to-br from-purple-500/20 to-pink-500/20 rounded-xl p-4 border-2 border-purple-500/30">
              <div className="flex items-center gap-3 mb-2">
                <Star className="w-6 h-6 text-purple-400" />
                <span className="font-bold text-purple-400">850 XP</span>
              </div>
              <p className="text-xs text-purple-200">Pontos de Experiência</p>
            </div>

            <div className="bg-gradient-to-br from-blue-500/20 to-cyan-500/20 rounded-xl p-4 border-2 border-blue-500/30">
              <div className="flex items-center gap-3 mb-2">
                <Target className="w-6 h-6 text-blue-400" />
                <span className="font-bold text-blue-400">127</span>
              </div>
              <p className="text-xs text-blue-200">Questões Resolvidas</p>
            </div>

            <div className="bg-gradient-to-br from-green-500/20 to-emerald-500/20 rounded-xl p-4 border-2 border-green-500/30">
              <div className="flex items-center gap-3 mb-2">
                <Shield className="w-6 h-6 text-green-400" />
                <span className="font-bold text-green-400">85%</span>
              </div>
              <p className="text-xs text-green-200">Taxa de Acerto</p>
            </div>
          </div>

          {/* Ranking */}
          <div className="bg-gradient-to-r from-indigo-600/20 to-purple-600/20 backdrop-blur-sm rounded-2xl p-5 border-2 border-indigo-500/30">
            <div className="flex items-center justify-between mb-4">
              <h3 className="font-bold flex items-center gap-2">
                <Sword className="w-5 h-5 text-orange-400" />
                Seu Ranking
              </h3>
              <span className="bg-gradient-to-r from-yellow-400 to-orange-500 text-white text-xs font-bold px-3 py-1 rounded-full">
                Top 10%
              </span>
            </div>
            <div className="space-y-2">
              <div className="flex items-center justify-between text-sm">
                <span className="text-purple-200">Posição Nacional</span>
                <span className="font-bold text-yellow-400">#234 de 2.450</span>
              </div>
              <div className="flex items-center justify-between text-sm">
                <span className="text-purple-200">Sequência Atual</span>
                <span className="font-bold text-orange-400">7 dias 🔥</span>
              </div>
            </div>
          </div>

          {/* Footer */}
          <div className="mt-8 text-center text-sm text-purple-300">
            <p>💪 Transforme seus sonhos em realidade!</p>
          </div>
        </div>

        {/* Lado Direito - Formulário */}
        <div className="p-8 md:p-12 flex flex-col justify-center bg-white">
          {/* Header Mobile */}
          <div className="lg:hidden mb-6 text-center">
            <div className="text-5xl mb-2">🥷</div>
            <h1 className="text-2xl font-bold bg-gradient-to-r from-purple-600 to-pink-600 bg-clip-text text-transparent">
              Concurseiro Ninja
            </h1>
          </div>

          {/* Título */}
          <div className="mb-8">
            <h2 className="text-3xl font-bold text-slate-800 mb-2">Bem-vindo de volta! 👋</h2>
            <p className="text-slate-600">Entre e continue sua jornada ninja</p>
          </div>

          {/* Mensagem de Erro */}
          {erro && (
            <div className="mb-6 bg-red-50 border-l-4 border-red-500 rounded-lg p-4 flex items-start gap-3">
              <AlertCircle className="w-5 h-5 text-red-500 flex-shrink-0 mt-0.5" />
              <div>
                <p className="text-sm font-semibold text-red-800">Ops!</p>
                <p className="text-sm text-red-700">{erro}</p>
              </div>
            </div>
          )}

          {/* Formulário */}
          <form onSubmit={handleSubmit} className="space-y-6">
            {/* E-mail */}
            <div>
              <label className="block text-sm font-semibold text-slate-700 mb-2">
                E-mail
              </label>
              <div className="relative">
                <Mail className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-purple-600" />
                <input
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="seu@email.com"
                  className="w-full pl-12 pr-4 py-3.5 border-2 border-slate-200 rounded-xl focus:border-purple-500 focus:ring-4 focus:ring-purple-500/10 outline-none transition-all"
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
                <Lock className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-purple-600" />
                <input
                  type={mostrarSenha ? 'text' : 'password'}
                  value={senha}
                  onChange={(e) => setSenha(e.target.value)}
                  placeholder="••••••••"
                  className="w-full pl-12 pr-12 py-3.5 border-2 border-slate-200 rounded-xl focus:border-purple-500 focus:ring-4 focus:ring-purple-500/10 outline-none transition-all"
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
                  className="w-4 h-4 text-purple-600 border-slate-300 rounded focus:ring-2 focus:ring-purple-500"
                  disabled={carregando}
                />
                <span className="text-sm text-slate-600">Lembrar-me</span>
              </label>

              <button
                type="button"
                className="text-sm text-purple-600 hover:text-purple-700 font-semibold transition-colors"
                disabled={carregando}
              >
                Esqueceu a senha?
              </button>
            </div>

            {/* Botão de Login */}
            <button
              type="submit"
              disabled={carregando}
              className="w-full bg-gradient-to-r from-purple-600 via-pink-600 to-purple-600 hover:from-purple-700 hover:via-pink-700 hover:to-purple-700 text-white py-4 rounded-xl font-bold shadow-lg hover:shadow-xl transition-all disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center gap-2 text-lg"
            >
              {carregando ? (
                <>
                  <div className="w-5 h-5 border-2 border-white/30 border-t-white rounded-full animate-spin" />
                  Entrando...
                </>
              ) : (
                <>
                  <Zap className="w-5 h-5" />
                  Entrar no Metaverso Ninja
                </>
              )}
            </button>
          </form>

          {/* Cadastro */}
          <div className="mt-6 text-center">
            <p className="text-sm text-slate-600">
              Ainda não é um ninja?{' '}
              <button className="text-purple-600 hover:text-purple-700 font-bold transition-colors">
                Cadastre-se grátis! 🚀
              </button>
            </p>
          </div>

          {/* Voltar */}
          {onVoltar && (
            <div className="mt-4 text-center">
              <button
                onClick={onVoltar}
                className="text-sm text-slate-600 hover:text-slate-800 font-semibold transition-colors"
                disabled={carregando}
              >
                ← Voltar
              </button>
            </div>
          )}

          {/* Dica do Dia */}
          <div className="mt-8 bg-gradient-to-r from-purple-50 to-pink-50 border-2 border-purple-200 rounded-xl p-4">
            <div className="flex items-start gap-3">
              <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-yellow-400 to-orange-500 flex items-center justify-center flex-shrink-0">
                <Star className="w-5 h-5 text-white" />
              </div>
              <div>
                <p className="text-xs font-bold text-purple-900 mb-1">💡 Dica do Dia</p>
                <p className="text-xs text-purple-800">
                  Resolver 10 questões por dia aumenta suas chances de aprovação em 65%!
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
