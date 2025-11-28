/**
 * 🛰️ COMPONENTE MAPA SATÉLITE
 * 
 * Mapa interativo estilo Google Maps com todos os locais clicáveis
 */

import { useEffect, useRef, useState } from 'react';
import Phaser from 'phaser';
import { MapaSateliteScene } from '../game/scenes/MapaSateliteScene';
import { estatisticasMapa, categoriasCores } from '../data/coordenadasMapa';
import { alunosDisponiveis } from '../data/sistemaSocial';
import SistemaSocial from './SistemaSocial';
import SistemaTransporte from './SistemaTransporte';

export default function MapaSatelite() {
  const gameRef = useRef<HTMLDivElement>(null);
  const gameInstanceRef = useRef<Phaser.Game | null>(null);
  const [mostrarLegenda, setMostrarLegenda] = useState(true);
  const [sistemaAberto, setSistemaAberto] = useState<'social' | 'transporte' | null>(null);
  const [posicaoJogador, setPosicaoJogador] = useState({ x: 1000, y: 1100 });
  const [moedas, setMoedas] = useState(450);
  const [nivel, setNivel] = useState(5);

  const jogadorAtual = alunosDisponiveis[0]; // Player principal

  useEffect(() => {
    if (!gameRef.current || gameInstanceRef.current) return;

    const config: Phaser.Types.Core.GameConfig = {
      type: Phaser.AUTO,
      width: 1280,
      height: 720,
      parent: gameRef.current,
      backgroundColor: '#1e293b',
      physics: {
        default: 'arcade',
        arcade: {
          gravity: { y: 0, x: 0 },
          debug: false
        }
      },
      scene: [MapaSateliteScene],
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

  const handleViajar = (destino: { x: number; y: number }) => {
    setPosicaoJogador(destino);
    // Aqui você pode comunicar com o Phaser para mover o jogador
  };

  return (
    <div className="relative w-full h-screen bg-gray-900">
      {/* Canvas do jogo */}
      <div ref={gameRef} className="w-full h-full" />

      {/* Botões Flutuantes (canto esquerdo) */}
      <div className="absolute left-4 top-1/2 -translate-y-1/2 z-50 flex flex-col gap-3">
        {/* Botão Sistema Social */}
        <button
          onClick={() => setSistemaAberto('social')}
          className="bg-purple-600 hover:bg-purple-700 text-white p-4 rounded-full shadow-lg transition-all hover:scale-110"
          title="Sistema Social - Reuniões e Guilds"
        >
          <span className="text-3xl">👥</span>
        </button>

        {/* Botão Sistema Transporte */}
        <button
          onClick={() => setSistemaAberto('transporte')}
          className="bg-blue-600 hover:bg-blue-700 text-white p-4 rounded-full shadow-lg transition-all hover:scale-110"
          title="Sistema de Transporte"
        >
          <span className="text-3xl">🚗</span>
        </button>
      </div>

      {/* Estatísticas do mapa */}
      <div className="absolute top-4 right-4 z-50 bg-black/90 rounded-lg p-4 border-2 border-yellow-500 max-w-xs">
        <h3 className="text-yellow-400 mb-3 text-lg flex items-center gap-2">
          📊 Estatísticas
          <button
            onClick={() => setMostrarLegenda(!mostrarLegenda)}
            className="ml-auto text-white hover:text-yellow-400 transition-colors"
          >
            {mostrarLegenda ? '👁️' : '👁️‍🗨️'}
          </button>
        </h3>
        
        {mostrarLegenda && (
          <>
            <div className="space-y-2 mb-4">
              <div className="flex justify-between items-center">
                <span className="text-gray-400 text-sm">Total de Locais:</span>
                <span className="text-white text-lg">{estatisticasMapa.totalLocais}</span>
              </div>
              <div className="flex justify-between items-center">
                <span className="text-green-400 text-sm">Desbloqueados:</span>
                <span className="text-white text-lg">{estatisticasMapa.locaisDesbloqueados}</span>
              </div>
              <div className="flex justify-between items-center">
                <span className="text-red-400 text-sm">Bloqueados:</span>
                <span className="text-white text-lg">{estatisticasMapa.locaisBloqueados}</span>
              </div>
              <div className="flex justify-between items-center">
                <span className="text-pink-400 text-sm">Casas de Amigos:</span>
                <span className="text-white text-lg">{estatisticasMapa.casasAmigos}</span>
              </div>
            </div>

            <div className="border-t border-gray-700 pt-3 space-y-1">
              <p className="text-xs text-gray-400 mb-2">Por Categoria:</p>
              {Object.entries(estatisticasMapa.porCategoria).map(([cat, count]) => {
                const info = categoriasCores[cat as keyof typeof categoriasCores];
                return (
                  <div key={cat} className="flex justify-between items-center">
                    <span className="text-xs text-gray-300">
                      {info.icone} {info.nome}
                    </span>
                    <span className="text-white text-sm">{count}</span>
                  </div>
                );
              })}
            </div>
          </>
        )}
      </div>

      {/* Instruções (canto inferior esquerdo) */}
      <div className="absolute bottom-4 left-20 z-40 bg-black/90 rounded-lg p-3 max-w-md border-2 border-yellow-500">
        <h3 className="text-yellow-400 mb-2 text-sm">🎮 Controles:</h3>
        
        <div className="space-y-2">
          <p className="text-white text-xs">
            <kbd className="px-2 py-1 bg-gray-700 rounded text-xs">↑ ↓ ← →</kbd> Mover
          </p>
          <p className="text-white text-xs">
            <kbd className="px-2 py-1 bg-gray-700 rounded text-xs">Scroll</kbd> Zoom
          </p>
          <p className="text-white text-xs">
            <kbd className="px-2 py-1 bg-gray-700 rounded text-xs">CLIQUE</kbd> Ver local
          </p>
        </div>
      </div>

      {/* Modais */}
      {sistemaAberto === 'social' && (
        <SistemaSocial
          jogadorAtual={jogadorAtual}
          onFechar={() => setSistemaAberto(null)}
        />
      )}

      {sistemaAberto === 'transporte' && (
        <SistemaTransporte
          posicaoAtual={posicaoJogador}
          moedas={moedas}
          nivel={nivel}
          onViajar={handleViajar}
          onFechar={() => setSistemaAberto(null)}
        />
      )}
    </div>
  );
}
