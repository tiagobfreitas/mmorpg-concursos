/**
 * 🇧🇷 COMPONENTE DO MAPA DO BRASIL
 * 
 * Renderiza o mapa interativo do Brasil com Phaser.js
 */

import { useEffect, useRef } from 'react';
import Phaser from 'phaser';
import { MapaBrasilScene } from '../game/scenes/MapaBrasilScene';

export default function MapaBrasilComponent() {
  const gameRef = useRef<HTMLDivElement>(null);
  const gameInstanceRef = useRef<Phaser.Game | null>(null);

  useEffect(() => {
    if (!gameRef.current || gameInstanceRef.current) return;

    const config: Phaser.Types.Core.GameConfig = {
      type: Phaser.AUTO,
      width: 1280,
      height: 720,
      parent: gameRef.current,
      backgroundColor: '#1e40af',
      physics: {
        default: 'arcade',
        arcade: {
          gravity: { y: 0, x: 0 },
          debug: false
        }
      },
      scene: [MapaBrasilScene],
      scale: {
        mode: Phaser.Scale.FIT,
        autoCenter: Phaser.Scale.CENTER_BOTH
      }
    };

    gameInstanceRef.current = new Phaser.Game(config);

    return () => {
      if (gameInstanceRef.current) {
        gameInstanceRef.current.destroy(true);
        gameInstanceRef.current = null;
      }
    };
  }, []);

  return (
    <div className="relative w-full h-screen bg-gray-900">
      {/* Canvas do jogo */}
      <div ref={gameRef} className="w-full h-full" />

      {/* Instruções flutuantes */}
      <div className="absolute bottom-4 right-4 z-50 bg-black/90 rounded-lg p-4 max-w-sm border-2 border-yellow-500">
        <h3 className="text-yellow-400 mb-3 text-lg">🗺️ Como usar o mapa:</h3>
        
        <div className="space-y-3">
          <div className="flex items-start gap-3">
            <span className="text-2xl">🚶</span>
            <div>
              <p className="text-white text-sm">
                <kbd className="px-2 py-1 bg-gray-700 rounded text-xs">↑ ↓ ← →</kbd>
              </p>
              <p className="text-gray-400 text-xs mt-1">Viajar pelo Brasil</p>
            </div>
          </div>

          <div className="flex items-start gap-3">
            <span className="text-2xl">🏫</span>
            <div>
              <p className="text-white text-sm">
                <kbd className="px-2 py-1 bg-gray-700 rounded text-xs">ENTER</kbd>
              </p>
              <p className="text-gray-400 text-xs mt-1">Entrar na escola/instituição</p>
            </div>
          </div>

          <div className="flex items-start gap-3">
            <span className="text-2xl">🔍</span>
            <div>
              <p className="text-white text-sm">
                <kbd className="px-2 py-1 bg-gray-700 rounded text-xs">Scroll</kbd>
              </p>
              <p className="text-gray-400 text-xs mt-1">Zoom in/out no mapa</p>
            </div>
          </div>
        </div>

        <div className="mt-4 p-3 bg-yellow-500/20 border border-yellow-500 rounded">
          <p className="text-yellow-400 text-xs">
            💡 <strong>Dica:</strong> Viaje pelo Brasil inteiro e encontre escolas em todos os estados!
          </p>
        </div>
      </div>

      {/* Badge de região atual */}
      <div className="absolute top-4 left-4 z-50 bg-black/90 rounded-lg p-3 border-2 border-yellow-500">
        <p className="text-yellow-400 text-sm">📍 Você está em:</p>
        <p className="text-white text-lg">Rio de Janeiro - RJ</p>
        <p className="text-gray-400 text-xs">Região Sudeste</p>
      </div>

      {/* Contador de escolas */}
      <div className="absolute top-4 right-4 z-50 bg-black/90 rounded-lg p-3 border-2 border-yellow-500">
        <p className="text-yellow-400 text-sm">🏫 Escolas descobertas:</p>
        <p className="text-white text-2xl">3 / 14</p>
        <div className="flex gap-1 mt-2">
          <div className="w-3 h-3 bg-green-500 rounded-full"></div>
          <div className="w-3 h-3 bg-green-500 rounded-full"></div>
          <div className="w-3 h-3 bg-green-500 rounded-full"></div>
          <div className="w-3 h-3 bg-gray-600 rounded-full"></div>
          <div className="w-3 h-3 bg-gray-600 rounded-full"></div>
          <div className="w-3 h-3 bg-gray-600 rounded-full"></div>
          <div className="w-3 h-3 bg-gray-600 rounded-full"></div>
        </div>
      </div>
    </div>
  );
}
