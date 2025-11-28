/**
 * 🚗 COMPONENTE SISTEMA DE TRANSPORTE
 * 
 * Uber, Moto, Taxi, Ônibus, Metrô, Avião
 */

import { useState } from 'react';
import {
  transportesDisponiveis,
  destinosRapidos,
  Transporte,
  Viagem,
  PontoInteresse,
  criarViagem,
  obterMotoristaAleatorio,
  formatarTempo,
  formatarDistancia,
  calcularDistancia
} from '../data/sistemaTransporte';

interface SistemaTransporteProps {
  posicaoAtual: { x: number; y: number };
  moedas: number;
  nivel: number;
  onViajar: (destino: { x: number; y: number }) => void;
  onFechar: () => void;
}

export default function SistemaTransporte({
  posicaoAtual,
  moedas,
  nivel,
  onViajar,
  onFechar
}: SistemaTransporteProps) {
  const [etapa, setEtapa] = useState<'escolher-destino' | 'escolher-transporte' | 'confirmar' | 'viajando'>('escolher-destino');
  const [destinoSelecionado, setDestinoSelecionado] = useState<PontoInteresse | null>(null);
  const [transporteSelecionado, setTransporteSelecionado] = useState<Transporte | null>(null);
  const [viagemAtual, setViagemAtual] = useState<Viagem | null>(null);
  const [filtroCategoria, setFiltroCategoria] = useState<string>('Todos');

  const categorias = ['Todos', ...Array.from(new Set(destinosRapidos.map(d => d.categoria)))];

  const destinosFiltrados = filtroCategoria === 'Todos'
    ? destinosRapidos
    : destinosRapidos.filter(d => d.categoria === filtroCategoria);

  const handleSelecionarDestino = (destino: PontoInteresse) => {
    setDestinoSelecionado(destino);
    setEtapa('escolher-transporte');
  };

  const handleSelecionarTransporte = (transporte: Transporte) => {
    if (!destinoSelecionado) return;
    
    if (transporte.nivelMinimo > nivel) {
      alert(`Você precisa ser nível ${transporte.nivelMinimo} para usar este transporte!`);
      return;
    }

    const viagem = criarViagem(
      transporte,
      { ...posicaoAtual, nome: 'Sua localização' },
      { ...destinoSelecionado.coordenadas, nome: destinoSelecionado.nome }
    );

    if (viagem.custoTotal > moedas) {
      alert(`Você não tem moedas suficientes! Custo: ${viagem.custoTotal} 🪙`);
      return;
    }

    setTransporteSelecionado(transporte);
    setViagemAtual(viagem);
    setEtapa('confirmar');
  };

  const handleConfirmarViagem = () => {
    if (!viagemAtual) return;
    
    setViagemAtual({ ...viagemAtual, status: 'em_viagem', dataInicio: new Date() });
    setEtapa('viajando');

    // Simular viagem
    setTimeout(() => {
      if (viagemAtual.destino) {
        onViajar({ x: viagemAtual.destino.x, y: viagemAtual.destino.y });
      }
      onFechar();
    }, viagemAtual.tempoEstimado * 100); // 100ms por segundo (acelerado para demo)
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/80">
      <div className="w-full max-w-4xl h-[90vh] bg-gray-900 rounded-lg border-2 border-yellow-500 overflow-hidden flex flex-col">
        
        {/* Header */}
        <div className="bg-gradient-to-r from-blue-500 to-purple-500 p-4 flex items-center justify-between">
          <div>
            <h2 className="text-2xl text-white">🚗 Sistema de Transporte</h2>
            <p className="text-sm text-gray-200">
              Saldo: {moedas} 🪙 | Nível: {nivel}
            </p>
          </div>
          <button
            onClick={onFechar}
            className="text-white hover:text-gray-200 text-2xl"
          >
            ✕
          </button>
        </div>

        {/* Conteúdo */}
        <div className="flex-1 overflow-y-auto p-6">
          
          {/* ETAPA 1: ESCOLHER DESTINO */}
          {etapa === 'escolher-destino' && (
            <div>
              <h3 className="text-2xl text-white mb-4">📍 Para onde deseja ir?</h3>

              {/* Filtros de Categoria */}
              <div className="flex gap-2 mb-6 overflow-x-auto">
                {categorias.map(cat => (
                  <button
                    key={cat}
                    onClick={() => setFiltroCategoria(cat)}
                    className={`px-4 py-2 rounded-lg whitespace-nowrap transition-colors ${
                      filtroCategoria === cat
                        ? 'bg-yellow-500 text-black'
                        : 'bg-gray-800 text-white hover:bg-gray-700'
                    }`}
                  >
                    {cat}
                  </button>
                ))}
              </div>

              {/* Lista de Destinos */}
              <div className="grid grid-cols-2 gap-4">
                {destinosFiltrados.map(destino => {
                  const distancia = calcularDistancia(posicaoAtual, destino.coordenadas);
                  
                  return (
                    <button
                      key={destino.id}
                      onClick={() => handleSelecionarDestino(destino)}
                      className="bg-gray-800 hover:bg-gray-700 rounded-lg p-4 text-left transition-colors border-2 border-transparent hover:border-yellow-500"
                    >
                      <div className="flex items-center gap-3 mb-2">
                        <span className="text-3xl">{destino.icone}</span>
                        <div className="flex-1">
                          <p className="text-white">{destino.nome}</p>
                          <p className="text-gray-400 text-sm">{destino.categoria}</p>
                        </div>
                      </div>
                      <div className="flex items-center gap-2 text-sm">
                        <span className="text-gray-400">📏</span>
                        <span className="text-white">{formatarDistancia(distancia)}</span>
                      </div>
                    </button>
                  );
                })}
              </div>
            </div>
          )}

          {/* ETAPA 2: ESCOLHER TRANSPORTE */}
          {etapa === 'escolher-transporte' && destinoSelecionado && (
            <div>
              <button
                onClick={() => setEtapa('escolher-destino')}
                className="mb-4 text-yellow-400 hover:text-yellow-300 transition-colors"
              >
                ← Voltar
              </button>

              <div className="bg-gray-800 rounded-lg p-4 mb-6">
                <p className="text-gray-400 text-sm">Destino:</p>
                <div className="flex items-center gap-3">
                  <span className="text-3xl">{destinoSelecionado.icone}</span>
                  <div>
                    <p className="text-white text-xl">{destinoSelecionado.nome}</p>
                    <p className="text-gray-400 text-sm">{destinoSelecionado.categoria}</p>
                  </div>
                </div>
              </div>

              <h3 className="text-2xl text-white mb-4">🚗 Escolha o transporte:</h3>

              <div className="grid gap-4">
                {transportesDisponiveis.map(transporte => {
                  const distancia = calcularDistancia(posicaoAtual, destinoSelecionado.coordenadas);
                  const custo = transporte.custoKm === 0 
                    ? transporte.custoBase 
                    : transporte.custoBase + (distancia * transporte.custoKm);
                  const tempo = transporte.velocidade >= 9999 
                    ? 0 
                    : (distancia / transporte.velocidade) + transporte.tempoEspera;
                  
                  const bloqueado = transporte.nivelMinimo > nivel;
                  const semDinheiro = Math.round(custo) > moedas;

                  return (
                    <button
                      key={transporte.tipo}
                      onClick={() => handleSelecionarTransporte(transporte)}
                      disabled={bloqueado || semDinheiro}
                      className={`bg-gray-800 rounded-lg p-4 text-left transition-all ${
                        bloqueado || semDinheiro
                          ? 'opacity-50 cursor-not-allowed'
                          : 'hover:bg-gray-700 hover:border-yellow-500'
                      } border-2 border-transparent`}
                    >
                      <div className="flex items-start justify-between mb-3">
                        <div className="flex items-center gap-3">
                          <span className="text-4xl">{transporte.icone}</span>
                          <div>
                            <p className="text-white text-lg">{transporte.nome}</p>
                            <p className="text-gray-400 text-sm">{transporte.descricao}</p>
                          </div>
                        </div>
                        {bloqueado && (
                          <span className="bg-red-500 text-white px-2 py-1 rounded text-xs">
                            🔒 Nível {transporte.nivelMinimo}
                          </span>
                        )}
                      </div>

                      <div className="grid grid-cols-3 gap-3">
                        <div className="bg-gray-700 p-2 rounded">
                          <p className="text-gray-400 text-xs">Custo</p>
                          <p className={`text-lg ${semDinheiro ? 'text-red-400' : 'text-yellow-400'}`}>
                            {Math.round(custo)} 🪙
                          </p>
                        </div>
                        <div className="bg-gray-700 p-2 rounded">
                          <p className="text-gray-400 text-xs">Tempo</p>
                          <p className="text-white text-lg">
                            {formatarTempo(Math.round(tempo))}
                          </p>
                        </div>
                        <div className="bg-gray-700 p-2 rounded">
                          <p className="text-gray-400 text-xs">Capacidade</p>
                          <p className="text-white text-lg">
                            {transporte.capacidade} {transporte.capacidade === 1 ? 'pessoa' : 'pessoas'}
                          </p>
                        </div>
                      </div>
                    </button>
                  );
                })}
              </div>
            </div>
          )}

          {/* ETAPA 3: CONFIRMAR VIAGEM */}
          {etapa === 'confirmar' && viagemAtual && transporteSelecionado && (
            <div>
              <button
                onClick={() => setEtapa('escolher-transporte')}
                className="mb-4 text-yellow-400 hover:text-yellow-300 transition-colors"
              >
                ← Voltar
              </button>

              <h3 className="text-2xl text-white mb-6">✅ Confirmar Viagem</h3>

              {/* Motorista (para transportes terrestres) */}
              {transporteSelecionado.tipo !== 'metro' && transporteSelecionado.tipo !== 'aviao' && (
                <div className="bg-gray-800 rounded-lg p-4 mb-6">
                  <p className="text-gray-400 text-sm mb-2">Seu motorista:</p>
                  <div className="flex items-center gap-3">
                    <span className="text-4xl">{obterMotoristaAleatorio().avatar}</span>
                    <div>
                      <p className="text-white text-lg">{obterMotoristaAleatorio().nome}</p>
                      <div className="flex items-center gap-2 text-sm">
                        <span className="text-yellow-400">⭐ {obterMotoristaAleatorio().avaliacao.toFixed(1)}</span>
                        <span className="text-gray-400">•</span>
                        <span className="text-gray-400">{obterMotoristaAleatorio().viagens} viagens</span>
                      </div>
                      <p className="text-gray-400 text-xs">
                        {obterMotoristaAleatorio().veiculo.modelo} {obterMotoristaAleatorio().veiculo.cor} - {obterMotoristaAleatorio().veiculo.placa}
                      </p>
                    </div>
                  </div>
                </div>
              )}

              {/* Resumo da Viagem */}
              <div className="bg-gray-800 rounded-lg p-6 mb-6">
                <div className="grid grid-cols-2 gap-6 mb-6">
                  <div>
                    <p className="text-gray-400 text-sm mb-2">📍 Origem:</p>
                    <p className="text-white">{viagemAtual.origem.nome}</p>
                    <p className="text-gray-400 text-xs">
                      X: {viagemAtual.origem.x}, Y: {viagemAtual.origem.y}
                    </p>
                  </div>
                  <div>
                    <p className="text-gray-400 text-sm mb-2">🎯 Destino:</p>
                    <p className="text-white">{viagemAtual.destino.nome}</p>
                    <p className="text-gray-400 text-xs">
                      X: {viagemAtual.destino.x}, Y: {viagemAtual.destino.y}
                    </p>
                  </div>
                </div>

                <div className="grid grid-cols-3 gap-4">
                  <div className="bg-gray-700 p-3 rounded text-center">
                    <p className="text-gray-400 text-sm">Distância</p>
                    <p className="text-white text-lg">{formatarDistancia(viagemAtual.distancia)}</p>
                  </div>
                  <div className="bg-gray-700 p-3 rounded text-center">
                    <p className="text-gray-400 text-sm">Tempo</p>
                    <p className="text-white text-lg">{formatarTempo(viagemAtual.tempoEstimado)}</p>
                  </div>
                  <div className="bg-gray-700 p-3 rounded text-center">
                    <p className="text-gray-400 text-sm">Custo</p>
                    <p className="text-yellow-400 text-lg">{viagemAtual.custoTotal} 🪙</p>
                  </div>
                </div>
              </div>

              <div className="flex gap-4">
                <button
                  onClick={handleConfirmarViagem}
                  className="flex-1 bg-green-600 hover:bg-green-700 text-white py-4 rounded-lg text-lg transition-colors"
                >
                  ✅ Confirmar e Viajar
                </button>
                <button
                  onClick={() => setEtapa('escolher-transporte')}
                  className="flex-1 bg-gray-600 hover:bg-gray-700 text-white py-4 rounded-lg text-lg transition-colors"
                >
                  ❌ Cancelar
                </button>
              </div>
            </div>
          )}

          {/* ETAPA 4: VIAJANDO */}
          {etapa === 'viajando' && viagemAtual && transporteSelecionado && (
            <div className="flex flex-col items-center justify-center h-full">
              <span className="text-9xl mb-6 animate-bounce">{transporteSelecionado.icone}</span>
              <h3 className="text-3xl text-white mb-4">Viajando...</h3>
              <p className="text-gray-400 text-lg mb-6">
                Destino: {viagemAtual.destino.nome}
              </p>
              
              {/* Barra de Progresso */}
              <div className="w-full max-w-md bg-gray-700 rounded-full h-4 mb-4">
                <div 
                  className="bg-yellow-500 h-4 rounded-full animate-pulse"
                  style={{ width: '100%', animation: `progress ${viagemAtual.tempoEstimado / 10}s linear` }}
                />
              </div>

              <p className="text-gray-400 text-sm">
                Tempo estimado: {formatarTempo(viagemAtual.tempoEstimado)}
              </p>
            </div>
          )}
        </div>
      </div>

      <style>{`
        @keyframes progress {
          from { width: 0%; }
          to { width: 100%; }
        }
      `}</style>
    </div>
  );
}
