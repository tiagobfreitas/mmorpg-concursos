/**
 * 📚 MODO ESTUDO - AMBIENTE ACADÊMICO
 * 
 * Interface limpa e minimalista focada em aprendizado profundo
 * Sem gamificação, apenas conteúdo educacional puro
 */

import { useState } from 'react';
import { ArrowLeft, BookOpen, Video, MessageSquare, FileText, Map, BarChart3 } from 'lucide-react';
import UserHeader from '../../components/UserHeader';

interface ModoEstudoProps {
  navigate: (screen: string) => void;
  onBackToChoice: () => void;
  usuarioLogado?: any;
  onLogout?: () => void;
}

export default function ModoEstudo({ navigate, onBackToChoice, usuarioLogado, onLogout }: ModoEstudoProps) {
  const [selectedConcurso] = useState('TRE-SP 2025');

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header Clean */}
      <header className="bg-white border-b border-gray-200">
        <div className="max-w-7xl mx-auto px-4 py-4 flex items-center justify-between">
          <div className="flex items-center gap-4">
            <button
              onClick={onBackToChoice}
              className="w-10 h-10 rounded-lg bg-gray-100 hover:bg-gray-200 flex items-center justify-center transition-colors"
            >
              <ArrowLeft className="w-5 h-5 text-gray-700" />
            </button>
            <div>
              <h1 className="text-navy">Modo Estudo</h1>
              <p className="text-sm text-muted-foreground">{selectedConcurso}</p>
            </div>
          </div>
          
          <div className="flex items-center gap-4">
            <div className="flex items-center gap-2">
              <span className="text-sm text-muted-foreground">Progresso geral:</span>
              <div className="w-32 h-2 bg-gray-200 rounded-full overflow-hidden">
                <div className="h-full bg-blue-600" style={{ width: '35%' }}></div>
              </div>
              <span className="text-sm font-semibold text-navy">35%</span>
            </div>
            
            {/* User Info */}
            {usuarioLogado && (
              <UserHeader 
                usuario={usuarioLogado} 
                onLogout={onLogout}
                showLogout={true}
              />
            )}
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="max-w-7xl mx-auto px-4 py-8">
        
        {/* Banner do Concurso */}
        <div className="bg-gradient-to-r from-blue-600 to-blue-700 rounded-2xl p-8 text-white mb-8 shadow-lg">
          <div className="flex items-center justify-between">
            <div>
              <div className="inline-block bg-white/20 px-3 py-1 rounded-full text-sm font-semibold mb-3">
                📋 Concurso Selecionado
              </div>
              <h2 className="text-white mb-2">{selectedConcurso}</h2>
              <p className="text-white/90 mb-4">
                Tribunal Regional Eleitoral de São Paulo • Técnico Judiciário
              </p>
              <div className="flex items-center gap-4 text-sm">
                <div className="bg-white/20 rounded-lg px-4 py-2">
                  <span className="font-semibold">Inscrições:</span> Até 15/12/2025
                </div>
                <div className="bg-white/20 rounded-lg px-4 py-2">
                  <span className="font-semibold">Prova:</span> 25/01/2026
                </div>
                <div className="bg-white/20 rounded-lg px-4 py-2">
                  <span className="font-semibold">Vagas:</span> 45 + CR
                </div>
              </div>
            </div>
            <button 
              onClick={() => navigate('edital')}
              className="bg-white text-blue-600 px-6 py-3 rounded-xl font-semibold hover:bg-blue-50 transition-colors"
            >
              Ver Edital Completo
            </button>
          </div>
        </div>

        {/* Grade de Matérias do Edital */}
        <div className="bg-white rounded-2xl p-6 shadow-sm mb-8">
          <h3 className="text-navy mb-6">📖 Matérias do Edital</h3>
          
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-4">
            {[
              { nome: 'Língua Portuguesa', questoes: 20, progresso: 45, nivel: 'intermediário' },
              { nome: 'Raciocínio Lógico', questoes: 15, progresso: 30, nivel: 'difícil' },
              { nome: 'Direito Constitucional', questoes: 15, progresso: 60, nivel: 'fácil' },
              { nome: 'Direito Administrativo', questoes: 10, progresso: 25, nivel: 'intermediário' },
              { nome: 'Direito Eleitoral', questoes: 20, progresso: 40, nivel: 'fácil' },
              { nome: 'Informática', questoes: 10, progresso: 70, nivel: 'fácil' }
            ].map((materia, idx) => (
              <button
                key={idx}
                onClick={(e) => {
                  e.preventDefault();
                  e.stopPropagation();
                  navigate('estudo-materia', { materia: materia.nome });
                }}
                className="bg-gray-50 hover:bg-gray-100 rounded-xl p-4 text-left transition-colors border border-gray-200 hover:border-blue-300 group cursor-pointer active:scale-[0.98]"
              >
                <div className="flex items-center justify-between mb-3">
                  <h4 className="text-navy text-sm font-semibold">{materia.nome}</h4>
                  <span className={`text-xs px-2 py-1 rounded-full ${
                    materia.nivel === 'fácil' ? 'bg-green-100 text-green-700' :
                    materia.nivel === 'intermediário' ? 'bg-yellow-100 text-yellow-700' :
                    'bg-red-100 text-red-700'
                  }`}>
                    {materia.nivel}
                  </span>
                </div>
                
                <div className="mb-3">
                  <div className="flex items-center justify-between text-xs text-muted-foreground mb-1">
                    <span>{materia.questoes} questões</span>
                    <span>{materia.progresso}%</span>
                  </div>
                  <div className="h-2 bg-gray-200 rounded-full overflow-hidden">
                    <div 
                      className="h-full bg-blue-600 transition-all"
                      style={{ width: `${materia.progresso}%` }}
                    ></div>
                  </div>
                </div>

                <div className="text-xs text-blue-600 font-semibold opacity-0 group-hover:opacity-100 transition-opacity">
                  Iniciar Estudo →
                </div>
              </button>
            ))}
          </div>
        </div>

        {/* Recursos de Estudo */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-5 gap-4">
          
          {/* Português Completo */}
          <button
            onClick={() => navigate('portugues-completo')}
            className="bg-gradient-to-br from-blue-50 to-purple-50 border-2 border-blue-200 rounded-xl p-6 shadow-sm hover:shadow-md transition-all text-left group"
          >
            <div className="w-12 h-12 rounded-xl bg-blue-100 flex items-center justify-center mb-4 group-hover:scale-110 transition-transform">
              <span className="text-2xl">📝</span>
            </div>
            <h4 className="text-navy mb-2">Português FGV</h4>
            <p className="text-sm text-muted-foreground mb-3">
              Macetes + Questões
            </p>
            <span className="text-xs text-blue-600 font-semibold">Estudar →</span>
          </button>

          {/* Vídeos */}
          <button
            onClick={() => navigate('videos')}
            className="bg-white rounded-xl p-6 shadow-sm hover:shadow-md transition-all text-left group"
          >
            <div className="w-12 h-12 rounded-xl bg-red-100 flex items-center justify-center mb-4 group-hover:scale-110 transition-transform">
              <Video className="w-6 h-6 text-red-600" />
            </div>
            <h4 className="text-navy mb-2">Videoaulas</h4>
            <p className="text-sm text-muted-foreground mb-3">
              120+ vídeos explicativos
            </p>
            <span className="text-xs text-red-600 font-semibold">Assistir →</span>
          </button>

          {/* Chat de Estudos */}
          <button
            onClick={() => navigate('chat-estudos')}
            className="bg-white rounded-xl p-6 shadow-sm hover:shadow-md transition-all text-left group"
          >
            <div className="w-12 h-12 rounded-xl bg-green-100 flex items-center justify-center mb-4 group-hover:scale-110 transition-transform">
              <MessageSquare className="w-6 h-6 text-green-600" />
            </div>
            <h4 className="text-navy mb-2">Chat de Estudos</h4>
            <p className="text-sm text-muted-foreground mb-3">
              Tire dúvidas com colegas
            </p>
            <span className="text-xs text-green-600 font-semibold">Entrar →</span>
          </button>

          {/* Mapas Mentais */}
          <button
            onClick={() => navigate('mapa-mental-portugues')}
            className="bg-white rounded-xl p-6 shadow-sm hover:shadow-md transition-all text-left group"
          >
            <div className="w-12 h-12 rounded-xl bg-purple-100 flex items-center justify-center mb-4 group-hover:scale-110 transition-transform">
              <Map className="w-6 h-6 text-purple-600" />
            </div>
            <h4 className="text-navy mb-2">Mapa Mental - Português</h4>
            <p className="text-sm text-muted-foreground mb-3">
              Todas as regras + macetes
            </p>
            <span className="text-xs text-purple-600 font-semibold">Abrir →</span>
          </button>

          {/* Flashcards */}
          <button
            onClick={() => navigate('flashcards')}
            className="bg-white rounded-xl p-6 shadow-sm hover:shadow-md transition-all text-left group"
          >
            <div className="w-12 h-12 rounded-xl bg-pink-100 flex items-center justify-center mb-4 group-hover:scale-110 transition-transform">
              <span className="text-2xl">🎴</span>
            </div>
            <h4 className="text-navy mb-2">Flashcards</h4>
            <p className="text-sm text-muted-foreground mb-3">
              Memorização rápida
            </p>
            <span className="text-xs text-pink-600 font-semibold">Estudar →</span>
          </button>

          {/* Análise de Desempenho */}
          <button
            onClick={() => navigate('analise-desempenho')}
            className="bg-white rounded-xl p-6 shadow-sm hover:shadow-md transition-all text-left group"
          >
            <div className="w-12 h-12 rounded-xl bg-blue-100 flex items-center justify-center mb-4 group-hover:scale-110 transition-transform">
              <BarChart3 className="w-6 h-6 text-blue-600" />
            </div>
            <h4 className="text-navy mb-2">Desempenho</h4>
            <p className="text-sm text-muted-foreground mb-3">
              Estatísticas detalhadas
            </p>
            <span className="text-xs text-blue-600 font-semibold">Analisar →</span>
          </button>
        </div>

        {/* Simulados Programados */}
        <div className="bg-white rounded-2xl p-6 shadow-sm mt-8">
          <div className="flex items-center justify-between mb-6">
            <h3 className="text-navy">🎯 Simulados Disponíveis</h3>
            <span className="text-sm text-muted-foreground">Organize seus estudos</span>
          </div>

          <div className="space-y-3">
            {[
              { titulo: 'Simulado Geral - 90 questões', tempo: '4h', status: 'Novo' },
              { titulo: 'Português - Compreensão', tempo: '1h30', status: 'Em andamento' },
              { titulo: 'Direito Constitucional', tempo: '1h', status: 'Novo' }
            ].map((sim, idx) => (
              <div key={idx} className="flex items-center justify-between p-4 bg-gray-50 rounded-xl hover:bg-gray-100 transition-colors">
                <div className="flex items-center gap-4">
                  <div className="w-12 h-12 rounded-lg bg-blue-100 flex items-center justify-center">
                    <FileText className="w-6 h-6 text-blue-600" />
                  </div>
                  <div>
                    <h4 className="text-navy text-sm font-semibold">{sim.titulo}</h4>
                    <p className="text-xs text-muted-foreground">Duração: {sim.tempo}</p>
                  </div>
                </div>
                <div className="flex items-center gap-3">
                  <span className={`text-xs px-3 py-1 rounded-full font-semibold ${
                    sim.status === 'Novo' ? 'bg-green-100 text-green-700' : 'bg-yellow-100 text-yellow-700'
                  }`}>
                    {sim.status}
                  </span>
                  <button className="px-4 py-2 bg-blue-600 text-white rounded-lg text-sm font-semibold hover:bg-blue-700 transition-colors">
                    Iniciar
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>
      </main>
    </div>
  );
}
