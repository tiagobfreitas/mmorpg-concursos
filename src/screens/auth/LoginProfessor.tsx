/**
 * 👨‍🏫 LOGIN PROFESSOR
 * 
 * Tela de acesso para professores da plataforma
 * Design: Educacional, profissional, acolhedor
 */

import { useState } from 'react';
import { GraduationCap, Lock, Mail, Eye, EyeOff, AlertCircle, BookOpen, Users, Video, Award, TrendingUp, CheckCircle } from 'lucide-react';

interface LoginProfessorProps {
  onLogin: (dados: { email: string; senha: string }) => void;
  onVoltar?: () => void;
}

export default function LoginProfessor({ onLogin, onVoltar }: LoginProfessorProps) {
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
    <div className="min-h-screen bg-gradient-to-br from-emerald-50 via-teal-50 to-cyan-50 flex items-center justify-center p-4">
      {/* Elementos decorativos */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="absolute top-20 left-20 w-64 h-64 bg-emerald-200/30 rounded-full blur-3xl" />
        <div className="absolute bottom-20 right-20 w-96 h-96 bg-teal-200/30 rounded-full blur-3xl" />
      </div>

      {/* Container Principal */}
      <div className="relative w-full max-w-6xl grid grid-cols-1 lg:grid-cols-5 gap-0 bg-white rounded-3xl shadow-2xl overflow-hidden">
        
        {/* Lado Esquerdo - Área do Professor (3 colunas) */}
        <div className="lg:col-span-3 bg-gradient-to-br from-emerald-600 via-teal-600 to-cyan-600 p-12 text-white flex flex-col justify-between">
          {/* Header */}
          <div>
            <div className="flex items-center gap-3 mb-6">
              <div className="w-16 h-16 rounded-2xl bg-white/20 backdrop-blur-sm flex items-center justify-center shadow-lg">
                <GraduationCap className="w-10 h-10 text-white" />
              </div>
              <div>
                <h1 className="text-2xl font-bold">Área do Professor</h1>
                <p className="text-emerald-100 text-sm">Concurseiro Ninja</p>
              </div>
            </div>

            <h2 className="text-3xl font-bold mb-4 mt-8">
              Bem-vindo de volta! 👋
            </h2>
            <p className="text-emerald-100 text-lg mb-8">
              Transforme vidas através da educação. Seus alunos estão esperando!
            </p>

            {/* Cards de Recursos */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-8">
              <div className="bg-white/10 backdrop-blur-sm rounded-xl p-4 border border-white/20">
                <div className="w-10 h-10 rounded-lg bg-white/20 flex items-center justify-center mb-3">
                  <BookOpen className="w-6 h-6 text-white" />
                </div>
                <h3 className="font-semibold mb-1">Criar Conteúdo</h3>
                <p className="text-sm text-emerald-100">Adicione questões, vídeos e materiais</p>
              </div>

              <div className="bg-white/10 backdrop-blur-sm rounded-xl p-4 border border-white/20">
                <div className="w-10 h-10 rounded-lg bg-white/20 flex items-center justify-center mb-3">
                  <Users className="w-6 h-6 text-white" />
                </div>
                <h3 className="font-semibold mb-1">Gerenciar Turmas</h3>
                <p className="text-sm text-emerald-100">Acompanhe o progresso dos alunos</p>
              </div>

              <div className="bg-white/10 backdrop-blur-sm rounded-xl p-4 border border-white/20">
                <div className="w-10 h-10 rounded-lg bg-white/20 flex items-center justify-center mb-3">
                  <Video className="w-6 h-6 text-white" />
                </div>
                <h3 className="font-semibold mb-1">Vídeo Aulas</h3>
                <p className="text-sm text-emerald-100">Grave e publique suas aulas</p>
              </div>

              <div className="bg-white/10 backdrop-blur-sm rounded-xl p-4 border border-white/20">
                <div className="w-10 h-10 rounded-lg bg-white/20 flex items-center justify-center mb-3">
                  <TrendingUp className="w-6 h-6 text-white" />
                </div>
                <h3 className="font-semibold mb-1">Análises</h3>
                <p className="text-sm text-emerald-100">Veja estatísticas detalhadas</p>
              </div>
            </div>

            {/* Estatísticas Rápidas */}
            <div className="bg-white/10 backdrop-blur-sm rounded-xl p-6 border border-white/20">
              <h3 className="font-semibold mb-4 flex items-center gap-2">
                <Award className="w-5 h-5" />
                Impacto da sua aula
              </h3>
              <div className="grid grid-cols-3 gap-4 text-center">
                <div>
                  <div className="text-3xl font-bold mb-1">245</div>
                  <div className="text-xs text-emerald-100">Alunos Ativos</div>
                </div>
                <div>
                  <div className="text-3xl font-bold mb-1">89%</div>
                  <div className="text-xs text-emerald-100">Satisfação</div>
                </div>
                <div>
                  <div className="text-3xl font-bold mb-1">1.2k</div>
                  <div className="text-xs text-emerald-100">Questões Criadas</div>
                </div>
              </div>
            </div>
          </div>

          {/* Footer */}
          <div className="text-sm text-emerald-100 border-t border-white/20 pt-6">
            <p className="flex items-center gap-2">
              <CheckCircle className="w-4 h-4" />
              Você faz a diferença na vida de centenas de alunos!
            </p>
          </div>
        </div>

        {/* Lado Direito - Formulário (2 colunas) */}
        <div className="lg:col-span-2 p-8 md:p-10 flex flex-col justify-center bg-gradient-to-br from-white to-emerald-50/30">
          {/* Título */}
          <div className="mb-8">
            <h2 className="text-3xl font-bold text-slate-800 mb-2">Fazer Login</h2>
            <p className="text-slate-600">Acesse sua área de ensino</p>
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
                E-mail
              </label>
              <div className="relative">
                <Mail className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-emerald-600" />
                <input
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="professor@email.com"
                  className="w-full pl-12 pr-4 py-3.5 border-2 border-slate-200 rounded-xl focus:border-emerald-500 focus:ring-4 focus:ring-emerald-500/10 outline-none transition-all"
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
                <Lock className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-emerald-600" />
                <input
                  type={mostrarSenha ? 'text' : 'password'}
                  value={senha}
                  onChange={(e) => setSenha(e.target.value)}
                  placeholder="••••••••"
                  className="w-full pl-12 pr-12 py-3.5 border-2 border-slate-200 rounded-xl focus:border-emerald-500 focus:ring-4 focus:ring-emerald-500/10 outline-none transition-all"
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
                  className="w-4 h-4 text-emerald-600 border-slate-300 rounded focus:ring-2 focus:ring-emerald-500"
                  disabled={carregando}
                />
                <span className="text-sm text-slate-600">Lembrar-me</span>
              </label>

              <button
                type="button"
                className="text-sm text-emerald-600 hover:text-emerald-700 font-semibold transition-colors"
                disabled={carregando}
              >
                Esqueceu a senha?
              </button>
            </div>

            {/* Botão de Login */}
            <button
              type="submit"
              disabled={carregando}
              className="w-full bg-gradient-to-r from-emerald-600 to-teal-600 hover:from-emerald-700 hover:to-teal-700 text-white py-4 rounded-xl font-semibold shadow-lg hover:shadow-xl transition-all disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center gap-2"
            >
              {carregando ? (
                <>
                  <div className="w-5 h-5 border-2 border-white/30 border-t-white rounded-full animate-spin" />
                  Autenticando...
                </>
              ) : (
                <>
                  <GraduationCap className="w-5 h-5" />
                  Acessar Área do Professor
                </>
              )}
            </button>
          </form>

          {/* Cadastro */}
          <div className="mt-6 text-center">
            <p className="text-sm text-slate-600">
              Ainda não é professor?{' '}
              <button className="text-emerald-600 hover:text-emerald-700 font-semibold transition-colors">
                Candidate-se aqui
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

          {/* Mensagem Motivacional */}
          <div className="mt-8 bg-gradient-to-r from-emerald-50 to-teal-50 border-2 border-emerald-200 rounded-xl p-4">
            <div className="flex items-start gap-3">
              <Award className="w-5 h-5 text-emerald-600 flex-shrink-0 mt-0.5" />
              <div>
                <p className="text-xs font-semibold text-emerald-900 mb-1">💚 Você é essencial!</p>
                <p className="text-xs text-emerald-800">
                  Sua dedicação transforma sonhos em aprovações. Continue inspirando!
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
