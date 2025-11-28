/**
 * 🚪 DEMONSTRAÇÃO VISUAL DA PORTA
 * 
 * Versão CSS/React para visualizar o conceito
 * antes de implementar no Phaser
 */

'use client';

import { useState } from 'react';

export default function PortaDemo() {
  const [estaAberta, setEstaAberta] = useState(false);
  const [etapa, setEtapa] = useState<
    'inicial' | 'aproximando' | 'segurando' | 'abrindo' | 'entrando' | 'completo'
  >('inicial');

  const abrirPorta = () => {
    // Sequência de animações
    setEtapa('aproximando');
    
    setTimeout(() => {
      setEtapa('segurando');
    }, 1000);

    setTimeout(() => {
      setEtapa('abrindo');
      setEstaAberta(true);
    }, 2000);

    setTimeout(() => {
      setEtapa('entrando');
    }, 3500);

    setTimeout(() => {
      setEtapa('completo');
    }, 5000);

    // Reset após 6 segundos
    setTimeout(() => {
      setEtapa('inicial');
      setEstaAberta(false);
    }, 6000);
  };

  return (
    <div className="min-h-screen bg-gradient-to-b from-sky-400 to-green-400 flex items-center justify-center p-8">
      <div className="max-w-4xl w-full">
        <h1 className="text-4xl text-white text-center mb-8">
          🚪 Sistema de Portas Mágicas - Demo
        </h1>

        {/* Área do jogo */}
        <div className="relative bg-green-500 rounded-xl overflow-hidden" style={{ height: '600px' }}>
          {/* Chão */}
          <div className="absolute bottom-0 w-full h-32 bg-green-700" />

          {/* Porta */}
          <div className="absolute bottom-32 left-1/2 transform -translate-x-1/2">
            <PortaAnimada estaAberta={estaAberta} etapa={etapa} />
          </div>

          {/* Personagem com mochila */}
          <div 
            className={`absolute transition-all duration-1000 ${
              etapa === 'inicial' ? 'bottom-32 left-1/4' :
              etapa === 'aproximando' ? 'bottom-32 left-1/2 -translate-x-32' :
              etapa === 'segurando' ? 'bottom-32 left-1/2 -translate-x-32' :
              etapa === 'abrindo' ? 'bottom-32 left-1/2 -translate-x-32' :
              etapa === 'entrando' ? 'bottom-48 left-1/2 -translate-x-1/2 scale-50 opacity-0' :
              'bottom-48 left-1/2 -translate-x-1/2 scale-0 opacity-0'
            }`}
          >
            <Personagem etapa={etapa} />
          </div>

          {/* Efeitos de luz quando abre */}
          {estaAberta && etapa === 'abrindo' && (
            <div className="absolute bottom-32 left-1/2 transform -translate-x-1/2">
              <div className="absolute w-2 h-64 bg-gradient-to-t from-yellow-400 to-transparent opacity-70 animate-pulse" />
              <div className="absolute w-2 h-64 bg-gradient-to-t from-yellow-400 to-transparent opacity-70 animate-pulse rotate-45" />
              <div className="absolute w-2 h-64 bg-gradient-to-t from-yellow-400 to-transparent opacity-70 animate-pulse -rotate-45" />
            </div>
          )}

          {/* Mensagem de status */}
          <div className="absolute top-4 left-1/2 transform -translate-x-1/2 bg-black/80 px-6 py-3 rounded-lg">
            <p className="text-yellow-400 text-lg">
              {etapa === 'inicial' && '🚶 Aproxime-se da porta...'}
              {etapa === 'aproximando' && '👋 Chegando na porta...'}
              {etapa === 'segurando' && '🤚 Segurando o anel de ouro...'}
              {etapa === 'abrindo' && '✨ A porta está se abrindo!'}
              {etapa === 'entrando' && '🚶 Entrando pela porta...'}
              {etapa === 'completo' && '🎉 Bem-vindo ao novo local!'}
            </p>
          </div>
        </div>

        {/* Controles */}
        <div className="mt-8 bg-white/90 rounded-lg p-6">
          <h3 className="text-xl mb-4">🎮 Controles do Jogo:</h3>
          <div className="grid grid-cols-2 gap-4">
            <div className="bg-blue-100 p-4 rounded-lg">
              <h4 className="font-semibold mb-2">⌨️ Movimentação:</h4>
              <div className="space-y-2 text-sm">
                <div className="flex items-center gap-2">
                  <kbd className="px-3 py-1 bg-white border-2 border-gray-400 rounded">↑</kbd>
                  <span>Andar para cima</span>
                </div>
                <div className="flex items-center gap-2">
                  <kbd className="px-3 py-1 bg-white border-2 border-gray-400 rounded">↓</kbd>
                  <span>Andar para baixo</span>
                </div>
                <div className="flex items-center gap-2">
                  <kbd className="px-3 py-1 bg-white border-2 border-gray-400 rounded">←</kbd>
                  <span>Andar para esquerda</span>
                </div>
                <div className="flex items-center gap-2">
                  <kbd className="px-3 py-1 bg-white border-2 border-gray-400 rounded">→</kbd>
                  <span>Andar para direita</span>
                </div>
              </div>
            </div>
            
            <div className="bg-green-100 p-4 rounded-lg">
              <h4 className="font-semibold mb-2">🚪 Abrir Portas:</h4>
              <div className="space-y-2 text-sm">
                <div className="flex items-center gap-2">
                  <kbd className="px-3 py-1 bg-white border-2 border-gray-400 rounded">ENTER</kbd>
                  <span>Abrir porta (de frente)</span>
                </div>
                <div className="flex items-center gap-2">
                  <kbd className="px-3 py-1 bg-white border-2 border-gray-400 rounded">SPACE</kbd>
                  <span>Abrir porta (de frente)</span>
                </div>
                <div className="flex items-center gap-2">
                  <kbd className="px-3 py-1 bg-white border-2 border-gray-400 rounded">E</kbd>
                  <span>Abrir porta (alternativa)</span>
                </div>
              </div>
            </div>
          </div>
          
          <div className="mt-4 bg-yellow-100 p-3 rounded-lg">
            <p className="text-sm text-center">
              💡 <strong>Dica:</strong> Fique de frente para a porta (use ↑) e pressione ENTER ou ESPAÇO para abrir!
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}

function PortaAnimada({ 
  estaAberta, 
  etapa 
}: { 
  estaAberta: boolean; 
  etapa: string;
}) {
  return (
    <div className="relative">
      {/* Moldura da porta */}
      <div className="relative w-40 h-72 bg-amber-900 rounded-lg border-4 border-amber-950 shadow-2xl">
        {/* Porta (parte que abre) */}
        <div 
          className={`absolute top-2 left-2 w-36 h-64 bg-amber-800 rounded border-2 border-amber-900 transition-all duration-1500 origin-left ${
            estaAberta ? 'rotate-y-90 -translate-x-36 opacity-0' : ''
          }`}
          style={{
            transformStyle: 'preserve-3d',
            transform: estaAberta ? 'perspective(400px) rotateY(-90deg)' : 'perspective(400px) rotateY(0deg)'
          }}
        >
          {/* Tábuas da porta */}
          <div className="absolute top-8 left-4 right-4 h-1 bg-amber-900/50" />
          <div className="absolute top-20 left-4 right-4 h-1 bg-amber-900/50" />
          <div className="absolute top-32 left-4 right-4 h-1 bg-amber-900/50" />
          <div className="absolute top-44 left-4 right-4 h-1 bg-amber-900/50" />

          {/* ANEL DE OURO */}
          <div className={`absolute top-1/2 right-8 transform -translate-y-1/2 ${
            etapa === 'segurando' ? 'animate-pulse scale-125' : ''
          }`}>
            {/* Base dourada */}
            <div className="relative w-8 h-8 bg-gradient-to-br from-yellow-400 via-yellow-500 to-yellow-600 rounded-full shadow-lg">
              {/* Brilho */}
              <div className="absolute inset-0 bg-gradient-to-br from-yellow-200/50 to-transparent rounded-full animate-pulse" />
              
              {/* Argola */}
              <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-6 h-6 border-4 border-yellow-400 rounded-full" />
              
              {/* Brilho dourado */}
              {etapa === 'segurando' && (
                <>
                  <div className="absolute -top-1 -left-1 w-10 h-10 border-2 border-yellow-300 rounded-full animate-ping opacity-75" />
                  <div className="absolute -top-2 -left-2 w-12 h-12 border border-yellow-200 rounded-full animate-ping opacity-50" />
                </>
              )}
            </div>
          </div>
        </div>

        {/* Interior escuro/luz */}
        {estaAberta && (
          <div className="absolute inset-2 bg-gradient-to-t from-yellow-400/80 to-white/50 rounded animate-pulse" />
        )}
      </div>

      {/* Placa acima da porta */}
      <div className="absolute -top-16 left-1/2 transform -translate-x-1/2 bg-gray-800 px-4 py-2 rounded-lg border-2 border-yellow-500 shadow-lg">
        <p className="text-yellow-400 text-sm whitespace-nowrap">
          🏛️ Museu de História
        </p>
      </div>

      {/* Partículas douradas */}
      {etapa === 'segurando' && (
        <div className="absolute top-1/2 right-8">
          {[...Array(8)].map((_, i) => (
            <div
              key={i}
              className="absolute w-1 h-1 bg-yellow-400 rounded-full animate-ping"
              style={{
                top: Math.random() * 20 - 10,
                right: Math.random() * 20 - 10,
                animationDelay: `${i * 0.1}s`
              }}
            />
          ))}
        </div>
      )}
    </div>
  );
}

function Personagem({ etapa }: { etapa: string }) {
  return (
    <div className="relative">
      {/* Corpo */}
      <div className="w-16 h-24 bg-blue-600 rounded-lg relative">
        {/* Cabeça */}
        <div className="absolute -top-8 left-1/2 transform -translate-x-1/2 w-12 h-12 bg-yellow-200 rounded-full border-2 border-yellow-600">
          {/* Olhos */}
          <div className="absolute top-3 left-2 w-2 h-2 bg-black rounded-full" />
          <div className="absolute top-3 right-2 w-2 h-2 bg-black rounded-full" />
          {/* Boca */}
          <div className="absolute bottom-2 left-1/2 transform -translate-x-1/2 w-4 h-1 bg-black rounded-full" />
        </div>

        {/* MOCHILA (característica principal!) */}
        <div className="absolute top-2 -right-4 w-8 h-16 bg-red-600 rounded-lg border-2 border-red-800 shadow-lg">
          {/* Bolso frontal */}
          <div className="absolute top-2 left-1 right-1 h-6 bg-red-700 rounded border border-red-800" />
          {/* Alças */}
          <div className="absolute top-0 -left-1 w-1 h-12 bg-red-800" />
        </div>

        {/* Braços */}
        <div className={`absolute top-4 -left-3 w-3 h-8 bg-blue-500 rounded transition-all duration-300 ${
          etapa === 'segurando' ? '-translate-y-2 rotate-45' : ''
        }`} />
        <div className="absolute top-4 -right-3 w-3 h-8 bg-blue-500 rounded" />

        {/* Pernas */}
        <div className="absolute -bottom-12 left-2 w-5 h-12 bg-blue-700 rounded" />
        <div className="absolute -bottom-12 right-2 w-5 h-12 bg-blue-700 rounded" />
      </div>

      {/* Nome */}
      <div className="absolute -top-16 left-1/2 transform -translate-x-1/2 bg-purple-600 px-3 py-1 rounded">
        <p className="text-white text-xs whitespace-nowrap">Você</p>
      </div>
    </div>
  );
}

function StatusEtapa({ 
  numero, 
  titulo, 
  descricao, 
  ativo 
}: { 
  numero: string; 
  titulo: string; 
  descricao: string; 
  ativo: boolean;
}) {
  return (
    <div className={`p-3 rounded-lg border-2 transition-all ${
      ativo 
        ? 'bg-yellow-100 border-yellow-500 scale-105 shadow-lg' 
        : 'bg-gray-100 border-gray-300'
    }`}>
      <div className={`w-8 h-8 rounded-full flex items-center justify-center mx-auto mb-2 ${
        ativo ? 'bg-yellow-500 text-white' : 'bg-gray-300 text-gray-600'
      }`}>
        {numero}
      </div>
      <h4 className={`font-semibold mb-1 ${ativo ? 'text-yellow-900' : 'text-gray-700'}`}>
        {titulo}
      </h4>
      <p className={`text-xs ${ativo ? 'text-yellow-700' : 'text-gray-500'}`}>
        {descricao}
      </p>
    </div>
  );
}