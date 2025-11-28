/**
 * 🥷 CONCURSEIRO NINJA - ESCOLHA DE MODO
 * 
 * Tela principal onde o aluno escolhe entre:
 * - MODO ESTUDO (acadêmico, sério, foco total)
 * - MODO GAME (gamificado, lúdico, Vila Ninja)
 */

import { GraduationCap, Gamepad2, BookOpen, Trophy, Brain, Sparkles } from 'lucide-react';
import UserHeader from '../../components/UserHeader';

interface EscolhaModoProps {
  navigate: (screen: string) => void;
  onSelectMode: (mode: 'estudo' | 'game') => void;
  usuarioLogado?: any;
  onLogout?: () => void;
}

export default function EscolhaModo({ navigate, onSelectMode, usuarioLogado, onLogout }: EscolhaModoProps) {
  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-50 to-gray-100">
      {/* Header */}
      <div className="bg-white shadow-sm">
        <div className="max-w-7xl mx-auto px-4 py-6">
          <div className="flex items-center justify-between">
            <div className="flex-1 text-center">
              <div className="text-5xl mb-2">🥷</div>
              <h1 className="text-navy mb-2">Concurseiro Ninja</h1>
              <p className="text-muted-foreground">Escolha seu modo de estudo preferido</p>
            </div>
            
            {/* User Info */}
            {usuarioLogado && (
              <div className="absolute right-4 top-4">
                <UserHeader 
                  usuario={usuarioLogado} 
                  onLogout={onLogout}
                  showLogout={true}
                />
              </div>
            )}
          </div>
        </div>
      </div>

      {/* Content */}
      <div className="max-w-7xl mx-auto px-4 py-12">
        {/* Introdução */}
        <div className="text-center mb-12">
          <h2 className="text-navy mb-4">Como você quer estudar hoje?</h2>
          <p className="text-muted-foreground text-lg max-w-2xl mx-auto">
            Nossa plataforma oferece 2 ambientes distintos para você escolher a melhor forma de aprender
          </p>
        </div>

        {/* Cards de escolha */}
        <div className="grid md:grid-cols-2 gap-8 max-w-6xl mx-auto">
          
          {/* MODO ESTUDO */}
          <button
            onClick={() => onSelectMode('estudo')}
            className="group bg-white rounded-3xl p-8 shadow-lg hover:shadow-2xl transition-all duration-300 hover:scale-105 text-left border-2 border-transparent hover:border-blue-500"
          >
            <div className="flex items-center gap-4 mb-6">
              <div className="w-16 h-16 rounded-2xl bg-gradient-to-br from-blue-500 to-blue-600 flex items-center justify-center group-hover:scale-110 transition-transform">
                <GraduationCap className="w-8 h-8 text-white" />
              </div>
              <div>
                <h3 className="text-navy mb-1">Modo Estudo</h3>
                <p className="text-sm text-muted-foreground">Ambiente Acadêmico</p>
              </div>
            </div>

            <p className="text-muted-foreground mb-6">
              Foco total no aprendizado. Interface limpa, sem distrações, com ferramentas pedagógicas avançadas e design instrucional científico.
            </p>

            <div className="space-y-3 mb-6">
              <div className="flex items-start gap-3">
                <BookOpen className="w-5 h-5 text-blue-600 flex-shrink-0 mt-0.5" />
                <div>
                  <p className="text-sm font-semibold text-navy">Questões com Análise Profunda</p>
                  <p className="text-xs text-muted-foreground">Explicação na lousa + vídeos + referências</p>
                </div>
              </div>
              <div className="flex items-start gap-3">
                <Brain className="w-5 h-5 text-blue-600 flex-shrink-0 mt-0.5" />
                <div>
                  <p className="text-sm font-semibold text-navy">Mapas Mentais Automáticos</p>
                  <p className="text-xs text-muted-foreground">Conexões entre tópicos e resumos visuais</p>
                </div>
              </div>
              <div className="flex items-start gap-3">
                <Sparkles className="w-5 h-5 text-blue-600 flex-shrink-0 mt-0.5" />
                <div>
                  <p className="text-sm font-semibold text-navy">3 Níveis de Dificuldade</p>
                  <p className="text-xs text-muted-foreground">Progressão gradual do básico ao avançado</p>
                </div>
              </div>
            </div>

            <div className="bg-blue-50 rounded-xl p-4">
              <p className="text-sm text-center text-blue-900 font-semibold">
                ✅ Ideal para foco máximo e aprendizado profundo
              </p>
            </div>

            <div className="mt-6 text-center">
              <span className="inline-flex items-center gap-2 text-blue-600 font-semibold group-hover:gap-4 transition-all">
                Entrar no Modo Estudo
                <span className="text-xl">→</span>
              </span>
            </div>
          </button>

          {/* MODO GAME */}
          <button
            onClick={() => onSelectMode('game')}
            className="group bg-white rounded-3xl p-8 shadow-lg hover:shadow-2xl transition-all duration-300 hover:scale-105 text-left border-2 border-transparent hover:border-purple-500"
          >
            <div className="flex items-center gap-4 mb-6">
              <div className="w-16 h-16 rounded-2xl bg-gradient-to-br from-purple-500 to-pink-600 flex items-center justify-center group-hover:scale-110 transition-transform">
                <Gamepad2 className="w-8 h-8 text-white" />
              </div>
              <div>
                <h3 className="text-navy mb-1">Modo Game</h3>
                <p className="text-sm text-muted-foreground">Ambiente Gamificado</p>
              </div>
            </div>

            <p className="text-muted-foreground mb-6">
              Aprenda jogando! Explore a Vila Ninja, complete missões, construa sua casa e interaja com outros alunos em um metaverso educacional.
            </p>

            <div className="space-y-3 mb-6">
              <div className="flex items-start gap-3">
                <span className="text-lg flex-shrink-0">🏰</span>
                <div>
                  <p className="text-sm font-semibold text-navy">Vila Ninja Interativa</p>
                  <p className="text-xs text-muted-foreground">Explore castelos temáticos e cenários</p>
                </div>
              </div>
              <div className="flex items-start gap-3">
                <Trophy className="w-5 h-5 text-purple-600 flex-shrink-0 mt-0.5" />
                <div>
                  <p className="text-sm font-semibold text-navy">Missões e Conquistas</p>
                  <p className="text-xs text-muted-foreground">XP, moedas, recompensas e ranking</p>
                </div>
              </div>
              <div className="flex items-start gap-3">
                <span className="text-lg flex-shrink-0">🏠</span>
                <div>
                  <p className="text-sm font-semibold text-navy">Construa sua Casa Virtual</p>
                  <p className="text-xs text-muted-foreground">Personalize e decore com itens desbloqueados</p>
                </div>
              </div>
            </div>

            <div className="bg-purple-50 rounded-xl p-4">
              <p className="text-sm text-center text-purple-900 font-semibold">
                ✅ Ideal para motivação e diversão no aprendizado
              </p>
            </div>

            <div className="mt-6 text-center">
              <span className="inline-flex items-center gap-2 text-purple-600 font-semibold group-hover:gap-4 transition-all">
                Entrar no Modo Game
                <span className="text-xl">→</span>
              </span>
            </div>
          </button>
        </div>

        {/* Info adicional */}
        <div className="mt-12 text-center">
          <div className="bg-white rounded-2xl p-6 max-w-3xl mx-auto shadow-sm">
            <p className="text-sm text-muted-foreground mb-4">
              💡 <span className="font-semibold text-navy">Dica:</span> Você pode alternar entre os modos a qualquer momento!
            </p>
            <p className="text-xs text-muted-foreground">
              Ambos os ambientes compartilham seu progresso, moedas e conquistas
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
