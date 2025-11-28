/**
 * 🎮 COMPONENTE PRINCIPAL DO METAVERSO NINJA
 * 
 * Integra Phaser.js com React
 * Sistema de portas mágicas com anel de ouro
 */

import { useEffect, useRef, useState } from 'react';
import Phaser from 'phaser';
import { MainScene } from '../game/scenes/MainScene';

export default function MetaversoNinja() {
  const gameRef = useRef<HTMLDivElement>(null);
  const [gameInstance, setGameInstance] = useState<Phaser.Game | null>(null);
  const [estatisticas, setEstatisticas] = useState({
    xp: 1250,
    moedas: 450,
    nivel: 5,
    missoesCompletas: 12,
    missoeTotal: 46
  });

  useEffect(() => {
    if (!gameRef.current) return;

    // Configuração do Phaser
    const config: Phaser.Types.Core.GameConfig = {
      type: Phaser.AUTO,
      width: 1280,
      height: 720,
      parent: gameRef.current,
      backgroundColor: '#87ceeb',
      physics: {
        default: 'arcade',
        arcade: {
          gravity: { y: 0, x: 0 },
          debug: false
        }
      },
      scene: [MainScene],
      scale: {
        mode: Phaser.Scale.FIT,
        autoCenter: Phaser.Scale.CENTER_BOTH
      }
    };

    const game = new Phaser.Game(config);
    setGameInstance(game);

    // Cleanup
    return () => {
      game.destroy(true);
    };
  }, []);

  return (
    <div className="relative w-full h-screen bg-gray-900">
      {/* Cabeçalho - REMOVIDO para não atrapalhar o jogo */}
      {/* <div className="absolute top-0 left-0 right-0 z-10 bg-gradient-to-b from-gray-900/90 to-transparent p-4">
        <div className="max-w-7xl mx-auto flex items-center justify-between">
          <h1 className="text-3xl text-yellow-400">
            🥷 Concurseiro Ninja
          </h1>
          
          <div className="flex items-center gap-6">
            <div className="flex items-center gap-2 bg-gray-800/80 px-4 py-2 rounded-lg">
              <span className="text-2xl">⭐</span>
              <div>
                <p className="text-xs text-gray-400">XP</p>
                <p className="text-lg text-yellow-400">{estatisticas.xp}</p>
              </div>
            </div>

            <div className="flex items-center gap-2 bg-gray-800/80 px-4 py-2 rounded-lg">
              <span className="text-2xl">🪙</span>
              <div>
                <p className="text-xs text-gray-400">Moedas</p>
                <p className="text-lg text-yellow-400">{estatisticas.moedas}</p>
              </div>
            </div>

            <div className="flex items-center gap-2 bg-gray-800/80 px-4 py-2 rounded-lg">
              <span className="text-2xl">🎖️</span>
              <div>
                <p className="text-xs text-gray-400">Nível</p>
                <p className="text-lg text-yellow-400">{estatisticas.nivel}</p>
              </div>
            </div>

            <div className="flex items-center gap-2 bg-gray-800/80 px-4 py-2 rounded-lg">
              <span className="text-2xl">📋</span>
              <div>
                <p className="text-xs text-gray-400">Missões</p>
                <p className="text-lg text-yellow-400">
                  {estatisticas.missoesCompletas}/{estatisticas.missoeTotal}
                </p>
              </div>
            </div>
          </div>
        </div>
      </div> */}

      {/* Canvas do jogo */}
      <div ref={gameRef} className="w-full h-full" />

      {/* Guia de portas - Opcional, pode manter */}
      {/* <GuiaPortas /> */}

      {/* Tutorial - Pode remover ou deixar aparecer só 1x */}
      {/* <TutorialPortas /> */}
    </div>
  );
}

/**
 * Guia visual das portas disponíveis
 */
function GuiaPortas() {
  const [aberto, setAberto] = useState(false);

  return (
    <div className="absolute bottom-4 left-4 z-10">
      <button
        onClick={() => setAberto(!aberto)}
        className="bg-yellow-500 hover:bg-yellow-600 text-gray-900 px-4 py-2 rounded-lg flex items-center gap-2 transition-all"
      >
        <span className="text-xl">🚪</span>
        <span>Guia de Portas</span>
      </button>

      {aberto && (
        <div className="absolute bottom-16 left-0 bg-gray-800/95 rounded-lg p-4 w-80 max-h-96 overflow-y-auto">
          <h3 className="text-xl text-yellow-400 mb-3">🗺️ Locais Disponíveis</h3>
          
          <div className="space-y-2">
            <PortaItem
              emoji="🏠"
              nome="Minha Casa"
              descricao="Seu espaço pessoal"
              bloqueada={false}
            />
            <PortaItem
              emoji="🏛️"
              nome="Museu de História"
              descricao="7 missões de História do Brasil"
              bloqueada={false}
            />
            <PortaItem
              emoji="🗺️"
              nome="Instituto Geográfico"
              descricao="Geografia do Brasil e Mundial"
              bloqueada={false}
            />
            <PortaItem
              emoji="➗"
              nome="Academia de Matemática"
              descricao="Do básico ao avançado"
              bloqueada={false}
            />
            <PortaItem
              emoji="📖"
              nome="Academia de Letras"
              descricao="Português completo"
              bloqueada={false}
            />
            <PortaItem
              emoji="👮"
              nome="Academia PM-RJ"
              descricao="Prepare-se para o concurso"
              bloqueada={false}
            />
            <PortaItem
              emoji="🚓"
              nome="Polícia Federal"
              descricao="Concurso PF"
              bloqueada={true}
              requisito="1000 XP"
            />
            <PortaItem
              emoji="🚒"
              nome="Corpo de Bombeiros"
              descricao="Concurso CBM-RJ"
              bloqueada={false}
            />
            <PortaItem
              emoji="💊"
              nome="Farmácia"
              descricao="Medicamentos e saúde"
              bloqueada={false}
            />
            <PortaItem
              emoji="🚗"
              nome="Mecânico de Carros"
              descricao="Mecânica automotiva"
              bloqueada={false}
            />
          </div>
        </div>
      )}
    </div>
  );
}

function PortaItem({ 
  emoji, 
  nome, 
  descricao, 
  bloqueada, 
  requisito 
}: { 
  emoji: string; 
  nome: string; 
  descricao: string; 
  bloqueada: boolean; 
  requisito?: string;
}) {
  return (
    <div className={`p-3 rounded-lg ${bloqueada ? 'bg-red-900/30' : 'bg-gray-700/50'}`}>
      <div className="flex items-start gap-3">
        <span className="text-3xl">{emoji}</span>
        <div className="flex-1">
          <div className="flex items-center gap-2">
            <h4 className="text-white">{nome}</h4>
            {bloqueada && <span className="text-red-400 text-sm">🔒</span>}
          </div>
          <p className="text-xs text-gray-400 mt-1">{descricao}</p>
          {bloqueada && requisito && (
            <p className="text-xs text-red-400 mt-1">Requer: {requisito}</p>
          )}
        </div>
      </div>
    </div>
  );
}

/**
 * Tutorial de como usar as portas
 */
function TutorialPortas() {
  const [mostrar, setMostrar] = useState(true);

  if (!mostrar) return null;

  return (
    <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 z-50">
      <div className="bg-gray-900/95 rounded-2xl p-8 max-w-2xl border-4 border-yellow-500">
        <button
          onClick={() => setMostrar(false)}
          className="absolute top-4 right-4 text-gray-400 hover:text-white text-2xl"
        >
          ✕
        </button>

        <h2 className="text-3xl text-yellow-400 mb-6 text-center">
          🚪 Como usar as Portas Mágicas
        </h2>

        <div className="space-y-6">
          <Step
            numero={1}
            emoji="🚶"
            titulo="Aproxime-se da porta"
            descricao="Use WASD para andar pelo mapa até encontrar uma porta com anel de ouro"
          />

          <Step
            numero={2}
            emoji="💬"
            titulo="Veja a descrição"
            descricao='Quando estiver perto, aparecerá "Pressione E para abrir" e o nome do local'
          />

          <Step
            numero={3}
            emoji="🤚"
            titulo="Aperte E para abrir"
            descricao="Seu personagem irá segurar o anel de ouro automaticamente"
          />

          <Step
            numero={4}
            emoji="✨"
            titulo="Veja a mágica"
            descricao="A porta se abrirá com efeitos especiais e luz dourada"
          />

          <Step
            numero={5}
            emoji="🎒"
            titulo="Entre pela porta"
            descricao="Seu personagem (com mochila) entrará e você será transportado para o local"
          />

          <Step
            numero={6}
            emoji="📚"
            titulo="Complete missões"
            descricao="Responda 50 questões em cada local para ganhar XP, moedas e itens!"
          />
        </div>

        <div className="mt-8 bg-yellow-500/20 border-2 border-yellow-500 rounded-lg p-4">
          <p className="text-yellow-400 text-center">
            💡 <strong>Dica:</strong> Algumas portas estão bloqueadas (🔒) e precisam de XP para abrir!
          </p>
        </div>

        <button
          onClick={() => setMostrar(false)}
          className="w-full mt-6 bg-yellow-500 hover:bg-yellow-600 text-gray-900 py-3 rounded-lg transition-all"
        >
          Entendi! Vamos começar 🚀
        </button>
      </div>
    </div>
  );
}

function Step({ 
  numero, 
  emoji, 
  titulo, 
  descricao 
}: { 
  numero: number; 
  emoji: string; 
  titulo: string; 
  descricao: string;
}) {
  return (
    <div className="flex items-start gap-4">
      <div className="flex-shrink-0 w-12 h-12 bg-yellow-500 rounded-full flex items-center justify-center text-gray-900 text-xl">
        {numero}
      </div>
      <div className="flex-1">
        <h3 className="text-xl text-white mb-1">
          {emoji} {titulo}
        </h3>
        <p className="text-gray-400">{descricao}</p>
      </div>
    </div>
  );
}