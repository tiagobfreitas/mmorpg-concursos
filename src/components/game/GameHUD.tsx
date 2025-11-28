/**
 * 🎯 HUD DO JOGO
 * Interface de informações permanentes (HP, XP, moedas, etc)
 */

import { Users, Map, Package, Settings } from 'lucide-react';
import CoinDisplay from '../CoinDisplay';

interface GameHUDProps {
  user: any;
  players: number;
  onOpenMap: () => void;
  onOpenInventory: () => void;
}

export default function GameHUD({ user, players, onOpenMap, onOpenInventory }: GameHUDProps) {
  if (!user) return null;

  const xpPercent = ((user.xp || 0) / ((user.level || 1) * 1000)) * 100;

  return (
    <div className="absolute top-0 left-0 right-0 p-4">
      <div className="max-w-7xl mx-auto flex items-start justify-between gap-4">
        {/* Painel Esquerdo - Info do Jogador */}
        <div className="bg-black/70 backdrop-blur-sm border-2 border-yellow-600/50 rounded-xl p-4 min-w-[300px]">
          {/* Avatar e Nome */}
          <div className="flex items-center gap-3 mb-3">
            <div className="w-12 h-12 rounded-full bg-gradient-to-br from-yellow-600 to-orange-600 flex items-center justify-center text-2xl">
              {user.avatar === 'ninja-1' ? '🥷' : '👤'}
            </div>
            <div className="flex-1">
              <h3 className="font-bold text-white">{user.nome}</h3>
              <div className="flex items-center gap-2">
                <span className="text-xs bg-yellow-600 text-white px-2 py-0.5 rounded-full font-bold">
                  Nível {user.level || 1}
                </span>
                <span className="text-xs text-gray-400">
                  {user.classe || 'Concurseiro'}
                </span>
              </div>
            </div>
          </div>

          {/* HP Bar */}
          <div className="mb-2">
            <div className="flex justify-between text-xs text-gray-300 mb-1">
              <span>HP</span>
              <span>100/100</span>
            </div>
            <div className="h-2 bg-gray-700 rounded-full overflow-hidden">
              <div 
                className="h-full bg-gradient-to-r from-red-600 to-red-500 transition-all"
                style={{ width: '100%' }}
              />
            </div>
          </div>

          {/* XP Bar */}
          <div className="mb-2">
            <div className="flex justify-between text-xs text-gray-300 mb-1">
              <span>XP</span>
              <span>{user.xp || 0}/{(user.level || 1) * 1000}</span>
            </div>
            <div className="h-2 bg-gray-700 rounded-full overflow-hidden">
              <div 
                className="h-full bg-gradient-to-r from-blue-600 to-blue-500 transition-all"
                style={{ width: `${xpPercent}%` }}
              />
            </div>
          </div>

          {/* Moedas */}
          <div className="flex items-center justify-between">
            <CoinDisplay coins={user.moedas || 0} />
            <div className="flex items-center gap-1 text-sm text-gray-400">
              <Users className="w-4 h-4" />
              <span>{players} online</span>
            </div>
          </div>
        </div>

        {/* Painel Direito - Ações Rápidas */}
        <div className="flex gap-2">
          <button
            onClick={onOpenMap}
            className="bg-black/70 backdrop-blur-sm border-2 border-yellow-600/50 rounded-xl p-3 hover:bg-yellow-600/20 transition-colors group"
            title="Mapa (M)"
          >
            <Map className="w-6 h-6 text-yellow-400 group-hover:scale-110 transition-transform" />
          </button>

          <button
            onClick={onOpenInventory}
            className="bg-black/70 backdrop-blur-sm border-2 border-yellow-600/50 rounded-xl p-3 hover:bg-yellow-600/20 transition-colors group"
            title="Inventário (I)"
          >
            <Package className="w-6 h-6 text-yellow-400 group-hover:scale-110 transition-transform" />
          </button>

          <button
            className="bg-black/70 backdrop-blur-sm border-2 border-yellow-600/50 rounded-xl p-3 hover:bg-yellow-600/20 transition-colors group"
            title="Configurações (ESC)"
          >
            <Settings className="w-6 h-6 text-yellow-400 group-hover:scale-110 transition-transform" />
          </button>
        </div>
      </div>
    </div>
  );
}
