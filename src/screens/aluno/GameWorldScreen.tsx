/**
 * 🎮 TELA DO MUNDO RPG
 * Wrapper para integrar GameWorld com o sistema de navegação
 */

import { Suspense } from 'react';
import { ArrowLeft } from 'lucide-react';
import GameWorld from '../../components/game/GameWorld';
import { Button } from '../../components/ui/button';

interface GameWorldScreenProps {
  navigate: (screen: string) => void;
}

function LoadingGame() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-900 to-slate-800 flex items-center justify-center">
      <div className="text-center">
        <div className="text-6xl mb-4 animate-bounce">🎮</div>
        <h2 className="text-2xl font-bold text-white mb-2">Carregando Mundo...</h2>
        <p className="text-gray-400">Conectando ao servidor multiplayer</p>
        <div className="mt-4 flex justify-center gap-2">
          <div className="w-3 h-3 bg-yellow-600 rounded-full animate-bounce" style={{ animationDelay: '0ms' }}></div>
          <div className="w-3 h-3 bg-yellow-600 rounded-full animate-bounce" style={{ animationDelay: '150ms' }}></div>
          <div className="w-3 h-3 bg-yellow-600 rounded-full animate-bounce" style={{ animationDelay: '300ms' }}></div>
        </div>
      </div>
    </div>
  );
}

export default function GameWorldScreen({ navigate }: GameWorldScreenProps) {
  return (
    <div className="relative w-full h-screen">
      {/* Botão de voltar fixo */}
      <div className="absolute top-4 left-4 z-50">
        <Button
          onClick={() => navigate('home')}
          variant="outline"
          size="sm"
          className="bg-black/70 backdrop-blur-sm border-yellow-600/50 text-yellow-400 hover:bg-yellow-600/20"
        >
          <ArrowLeft className="w-4 h-4 mr-2" />
          Sair do Mundo
        </Button>
      </div>

      {/* Mundo do Jogo */}
      <Suspense fallback={<LoadingGame />}>
        <GameWorld />
      </Suspense>
    </div>
  );
}
