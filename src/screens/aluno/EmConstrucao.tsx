/**
 * 🚧 TELA EM CONSTRUÇÃO
 * 
 * Placeholder para telas que ainda serão implementadas
 */

import { ArrowLeft, Clock, Sparkles } from 'lucide-react';

interface EmConstrucaoProps {
  navigate: (screen: string) => void;
  titulo?: string;
  descricao?: string;
  emoji?: string;
}

export default function EmConstrucao({ 
  navigate, 
  titulo = "Tela em Construção",
  descricao = "Esta funcionalidade está sendo desenvolvida e estará disponível em breve!",
  emoji = "🚧"
}: EmConstrucaoProps) {
  return (
    <div className="min-h-screen bg-gradient-to-br from-muted to-white">
      {/* Header */}
      <div className="bg-navy p-4 flex items-center gap-4">
        <button
          onClick={() => navigate('home')}
          className="w-10 h-10 rounded-full bg-white/20 flex items-center justify-center hover:bg-white/30 transition-colors"
        >
          <ArrowLeft className="w-5 h-5 text-white" />
        </button>
        <h1 className="text-white">Em Desenvolvimento</h1>
      </div>

      {/* Content */}
      <div className="flex items-center justify-center p-4 min-h-[calc(100vh-80px)]">
        <div className="max-w-lg w-full bg-white rounded-3xl shadow-2xl p-8 text-center">
          {/* Emoji animado */}
          <div className="text-9xl mb-6 animate-bounce-slow">
            {emoji}
          </div>

          {/* Título */}
          <h2 className="text-navy mb-4">{titulo}</h2>

          {/* Descrição */}
          <p className="text-muted-foreground mb-8 text-lg">
            {descricao}
          </p>

          {/* Features em desenvolvimento */}
          <div className="bg-blue-50 rounded-2xl p-6 mb-8 text-left">
            <div className="flex items-center gap-2 mb-4">
              <Sparkles className="w-5 h-5 text-blue-600" />
              <h3 className="text-navy">Em breve você poderá:</h3>
            </div>
            <ul className="space-y-2 text-sm text-muted-foreground">
              <li className="flex items-center gap-2">
                <span className="text-blue-600">✓</span>
                Acessar conteúdos exclusivos
              </li>
              <li className="flex items-center gap-2">
                <span className="text-blue-600">✓</span>
                Ganhar mais XP e moedas
              </li>
              <li className="flex items-center gap-2">
                <span className="text-blue-600">✓</span>
                Desbloquear novas conquistas
              </li>
            </ul>
          </div>

          {/* Info de desenvolvimento */}
          <div className="flex items-center justify-center gap-2 text-sm text-muted-foreground mb-6">
            <Clock className="w-4 h-4" />
            <span>Nossa equipe está trabalhando nisso!</span>
          </div>

          {/* Botão Voltar */}
          <button
            onClick={() => navigate('home')}
            className="w-full bg-navy text-white py-4 rounded-xl hover:bg-navy/90 transition-colors flex items-center justify-center gap-2 font-semibold"
          >
            <ArrowLeft className="w-5 h-5" />
            Voltar para Home
          </button>

          {/* Feedback */}
          <p className="mt-6 text-xs text-muted-foreground">
            💡 Tem sugestões? Entre em contato com nosso suporte!
          </p>
        </div>
      </div>
    </div>
  );
}
