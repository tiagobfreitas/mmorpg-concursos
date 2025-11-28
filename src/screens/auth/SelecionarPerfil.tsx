/**
 * 🎭 SELEÇÃO DE PERFIL
 * 
 * Tela inicial para escolher o tipo de acesso
 */

import { Shield, GraduationCap, Zap } from 'lucide-react';

interface SelecionarPerfilProps {
  onSelecionarPerfil: (perfil: 'admin' | 'professor' | 'aluno') => void;
}

export default function SelecionarPerfil({ onSelecionarPerfil }: SelecionarPerfilProps) {
  return (
    <div className="min-h-screen bg-gradient-to-br from-indigo-900 via-purple-900 to-pink-900 flex items-center justify-center p-4 relative overflow-hidden">
      {/* Background Animado */}
      <div className="absolute inset-0 opacity-20">
        <div className="absolute top-20 left-20 w-64 h-64 bg-blue-400 rounded-full blur-3xl animate-pulse" />
        <div className="absolute bottom-20 right-20 w-96 h-96 bg-purple-400 rounded-full blur-3xl animate-pulse" style={{ animationDelay: '1s' }} />
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-80 h-80 bg-pink-400 rounded-full blur-3xl animate-pulse" style={{ animationDelay: '2s' }} />
      </div>

      {/* Container */}
      <div className="relative max-w-6xl w-full">
        {/* Header */}
        <div className="text-center mb-12">
          <div className="text-7xl mb-4 animate-bounce">🥷</div>
          <h1 className="text-5xl md:text-6xl font-bold text-white mb-4 drop-shadow-lg">
            Concurseiro Ninja
          </h1>
          <p className="text-xl text-purple-200">
            Escolha seu perfil para começar
          </p>
        </div>

        {/* Cards de Perfil */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          
          {/* ALUNO */}
          <button
            onClick={() => onSelecionarPerfil('aluno')}
            className="group relative bg-white/10 backdrop-blur-xl rounded-3xl p-8 border-2 border-white/20 hover:border-purple-400 hover:bg-white/20 transition-all duration-300 hover:scale-105 hover:shadow-2xl"
          >
            {/* Glow Effect */}
            <div className="absolute inset-0 bg-gradient-to-br from-purple-500/0 to-pink-500/0 group-hover:from-purple-500/20 group-hover:to-pink-500/20 rounded-3xl transition-all duration-300" />
            
            <div className="relative">
              {/* Ícone */}
              <div className="w-24 h-24 mx-auto mb-6 rounded-2xl bg-gradient-to-br from-purple-500 to-pink-500 flex items-center justify-center shadow-lg group-hover:shadow-purple-500/50 transition-all duration-300 group-hover:scale-110">
                <Zap className="w-12 h-12 text-white" />
              </div>

              {/* Título */}
              <h2 className="text-3xl font-bold text-white mb-3">Aluno</h2>
              <p className="text-purple-200 mb-6">
                Aprenda, pratique e conquiste sua aprovação
              </p>

              {/* Features */}
              <div className="space-y-2 text-left text-sm text-purple-100 mb-6">
                <div className="flex items-center gap-2">
                  <div className="w-2 h-2 bg-purple-400 rounded-full" />
                  <span>Questões organizadas por nível</span>
                </div>
                <div className="flex items-center gap-2">
                  <div className="w-2 h-2 bg-purple-400 rounded-full" />
                  <span>Metaverso gamificado</span>
                </div>
                <div className="flex items-center gap-2">
                  <div className="w-2 h-2 bg-purple-400 rounded-full" />
                  <span>Ranking e conquistas</span>
                </div>
              </div>

              {/* Botão */}
              <div className="bg-gradient-to-r from-purple-600 to-pink-600 text-white py-3 px-6 rounded-xl font-semibold group-hover:from-purple-500 group-hover:to-pink-500 transition-all">
                Entrar como Aluno
              </div>
            </div>
          </button>

          {/* PROFESSOR */}
          <button
            onClick={() => onSelecionarPerfil('professor')}
            className="group relative bg-white/10 backdrop-blur-xl rounded-3xl p-8 border-2 border-white/20 hover:border-emerald-400 hover:bg-white/20 transition-all duration-300 hover:scale-105 hover:shadow-2xl"
          >
            {/* Glow Effect */}
            <div className="absolute inset-0 bg-gradient-to-br from-emerald-500/0 to-teal-500/0 group-hover:from-emerald-500/20 group-hover:to-teal-500/20 rounded-3xl transition-all duration-300" />
            
            <div className="relative">
              {/* Ícone */}
              <div className="w-24 h-24 mx-auto mb-6 rounded-2xl bg-gradient-to-br from-emerald-500 to-teal-500 flex items-center justify-center shadow-lg group-hover:shadow-emerald-500/50 transition-all duration-300 group-hover:scale-110">
                <GraduationCap className="w-12 h-12 text-white" />
              </div>

              {/* Título */}
              <h2 className="text-3xl font-bold text-white mb-3">Professor</h2>
              <p className="text-emerald-200 mb-6">
                Ensine, inspire e transforme vidas
              </p>

              {/* Features */}
              <div className="space-y-2 text-left text-sm text-emerald-100 mb-6">
                <div className="flex items-center gap-2">
                  <div className="w-2 h-2 bg-emerald-400 rounded-full" />
                  <span>Gerenciar turmas e alunos</span>
                </div>
                <div className="flex items-center gap-2">
                  <div className="w-2 h-2 bg-emerald-400 rounded-full" />
                  <span>Criar questões e conteúdo</span>
                </div>
                <div className="flex items-center gap-2">
                  <div className="w-2 h-2 bg-emerald-400 rounded-full" />
                  <span>Acompanhar desempenho</span>
                </div>
              </div>

              {/* Botão */}
              <div className="bg-gradient-to-r from-emerald-600 to-teal-600 text-white py-3 px-6 rounded-xl font-semibold group-hover:from-emerald-500 group-hover:to-teal-500 transition-all">
                Entrar como Professor
              </div>
            </div>
          </button>

          {/* ADMINISTRADOR */}
          <button
            onClick={() => onSelecionarPerfil('admin')}
            className="group relative bg-white/10 backdrop-blur-xl rounded-3xl p-8 border-2 border-white/20 hover:border-blue-400 hover:bg-white/20 transition-all duration-300 hover:scale-105 hover:shadow-2xl"
          >
            {/* Glow Effect */}
            <div className="absolute inset-0 bg-gradient-to-br from-blue-500/0 to-indigo-500/0 group-hover:from-blue-500/20 group-hover:to-indigo-500/20 rounded-3xl transition-all duration-300" />
            
            <div className="relative">
              {/* Ícone */}
              <div className="w-24 h-24 mx-auto mb-6 rounded-2xl bg-gradient-to-br from-blue-500 to-indigo-500 flex items-center justify-center shadow-lg group-hover:shadow-blue-500/50 transition-all duration-300 group-hover:scale-110">
                <Shield className="w-12 h-12 text-white" />
              </div>

              {/* Título */}
              <h2 className="text-3xl font-bold text-white mb-3">Admin</h2>
              <p className="text-blue-200 mb-6">
                Controle total da plataforma
              </p>

              {/* Features */}
              <div className="space-y-2 text-left text-sm text-blue-100 mb-6">
                <div className="flex items-center gap-2">
                  <div className="w-2 h-2 bg-blue-400 rounded-full" />
                  <span>Gerenciar toda plataforma</span>
                </div>
                <div className="flex items-center gap-2">
                  <div className="w-2 h-2 bg-blue-400 rounded-full" />
                  <span>Dashboards e relatórios</span>
                </div>
                <div className="flex items-center gap-2">
                  <div className="w-2 h-2 bg-blue-400 rounded-full" />
                  <span>Controle de permissões</span>
                </div>
              </div>

              {/* Botão */}
              <div className="bg-gradient-to-r from-blue-600 to-indigo-600 text-white py-3 px-6 rounded-xl font-semibold group-hover:from-blue-500 group-hover:to-indigo-500 transition-all">
                Entrar como Admin
              </div>
            </div>
          </button>
        </div>

        {/* Footer */}
        <div className="text-center mt-12 text-white/60 text-sm">
          <p>© 2025 Concurseiro Ninja - Todos os direitos reservados</p>
        </div>
      </div>
    </div>
  );
}
