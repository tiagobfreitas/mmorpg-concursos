/**
 * ⚓ PORTO DAS MISSÕES IMERSIVAS
 * 
 * Sistema completo de transformação e missões históricas
 */

import { useState, useEffect } from 'react';
import { 
  todasMissoesImersivas, 
  MissaoImersiva, 
  TarefaMissao,
  obterProximaMissaoImersiva,
  concluirTarefa,
  obterProgressoMissao
} from '../data/missoesImersivas';
import { missoesImersivasParte2 } from '../data/missoesImersivasParte2';

export default function PortoMissoesImersivas() {
  const [missaoAtual, setMissaoAtual] = useState<MissaoImersiva | null>(null);
  const [tarefaAtual, setTarefaAtual] = useState<TarefaMissao | null>(null);
  const [transformado, setTransformado] = useState(false);
  const [mostrarDialogo, setMostrarDialogo] = useState(false);
  const [dialogoIndex, setDialogoIndex] = useState(0);
  const [inventario, setInventario] = useState<string[]>([]);
  const [mostrarConclusao, setMostrarConclusao] = useState(false);

  const todasMissoes = [...todasMissoesImersivas, ...missoesImersivasParte2];

  useEffect(() => {
    // Carregar primeira missão desbloqueada
    const proximaMissao = todasMissoes.find(m => m.desbloqueada && !m.concluida);
    if (proximaMissao) {
      setMissaoAtual(proximaMissao);
    }
  }, []);

  const iniciarMissao = (missao: MissaoImersiva) => {
    setMissaoAtual(missao);
    setTransformado(false);
    setTarefaAtual(null);
    setInventario([]);
    setMostrarConclusao(false);
  };

  const transformarPersonagem = () => {
    setTransformado(true);
    // Iniciar primeira tarefa
    if (missaoAtual) {
      setTarefaAtual(missaoAtual.tarefas[0]);
    }
  };

  const iniciarTarefa = (tarefa: TarefaMissao) => {
    setTarefaAtual(tarefa);
    setMostrarDialogo(true);
    setDialogoIndex(0);
  };

  const avancarDialogo = () => {
    if (!tarefaAtual) return;

    if (dialogoIndex < tarefaAtual.dialogos.length - 1) {
      setDialogoIndex(dialogoIndex + 1);
    } else {
      setMostrarDialogo(false);
    }
  };

  const completarTarefa = () => {
    if (!missaoAtual || !tarefaAtual) return;

    // Adicionar itens ao inventário
    setInventario([...inventario, ...tarefaAtual.itensRecebidos]);

    // Marcar tarefa como concluída
    concluirTarefa(missaoAtual.id, tarefaAtual.id);

    // Verificar se completou todas as tarefas
    const progresso = obterProgressoMissao(missaoAtual.id);
    if (progresso.concluidas === progresso.total) {
      setMostrarConclusao(true);
    } else {
      // Próxima tarefa
      const proximaTarefa = missaoAtual.tarefas.find(t => !t.concluida);
      if (proximaTarefa) {
        setTarefaAtual(proximaTarefa);
      }
    }
  };

  const finalizarMissao = () => {
    if (!missaoAtual) return;
    
    missaoAtual.concluida = true;
    setTransformado(false);
    setMostrarConclusao(false);
    
    // Desbloquear próxima missão
    const proximaMissao = todasMissoes.find(m => m.numero === missaoAtual.numero + 1);
    if (proximaMissao) {
      proximaMissao.desbloqueada = true;
    }
    
    setMissaoAtual(null);
  };

  if (!missaoAtual) {
    return (
      <div className="min-h-screen bg-gradient-to-b from-blue-900 via-blue-800 to-blue-900 p-8">
        {/* Porto */}
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-12">
            <h1 className="text-6xl mb-4">⚓ PORTO DA HISTÓRIA</h1>
            <p className="text-white text-2xl">Vista a camisa dos heróis e VIVA a história do Brasil!</p>
          </div>

          {/* Caravelas e Navios */}
          <div className="mb-12 text-center text-8xl">
            🚢 ⛵ 🚢 ⛵ 🚢
          </div>

          {/* Grade de Missões */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {todasMissoes.map((missao) => (
              <div
                key={missao.id}
                className={`p-6 rounded-lg border-4 ${
                  missao.desbloqueada
                    ? 'bg-gradient-to-br from-yellow-500 to-orange-500 border-yellow-300 cursor-pointer hover:scale-105'
                    : 'bg-gray-700 border-gray-600 opacity-50'
                } transition-all`}
                onClick={() => missao.desbloqueada && !missao.concluida && iniciarMissao(missao)}
              >
                {/* Ícone */}
                <div className="text-6xl text-center mb-4">
                  {missao.avatarTransformacao.emoji}
                </div>

                {/* Título */}
                <h3 className="text-white text-xl mb-2 text-center">
                  {missao.titulo}
                </h3>

                {/* Época */}
                <p className="text-white text-sm text-center mb-3 opacity-80">
                  {missao.epocaHistorica}
                </p>

                {/* Status */}
                <div className="text-center">
                  {missao.concluida ? (
                    <span className="bg-green-600 text-white px-4 py-2 rounded-full text-sm">
                      ✓ Concluída
                    </span>
                  ) : missao.desbloqueada ? (
                    <span className="bg-blue-600 text-white px-4 py-2 rounded-full text-sm">
                      Disponível
                    </span>
                  ) : (
                    <span className="bg-gray-600 text-white px-4 py-2 rounded-full text-sm">
                      🔒 Bloqueada
                    </span>
                  )}
                </div>

                {/* Recompensas */}
                {missao.desbloqueada && (
                  <div className="mt-4 flex justify-center gap-3 text-sm">
                    <span className="bg-blue-700 text-white px-3 py-1 rounded">
                      {missao.recompensaXP} XP
                    </span>
                    <span className="bg-yellow-600 text-white px-3 py-1 rounded">
                      {missao.recompensaMoedas} 🪙
                    </span>
                  </div>
                )}
              </div>
            ))}
          </div>
        </div>
      </div>
    );
  }

  // Tela de Introdução
  if (!transformado) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-purple-900 via-indigo-900 to-blue-900 p-8 flex items-center justify-center">
        <div className="max-w-4xl w-full bg-black/60 rounded-lg border-4 border-yellow-500 p-8">
          {/* NPC que ordena */}
          <div className="text-center mb-6">
            <div className="text-8xl mb-4">👑</div>
            <h2 className="text-4xl text-yellow-400 mb-2">{missaoAtual.npcQueOrdena}</h2>
          </div>

          {/* Introdução */}
          <div className="bg-gray-900 rounded-lg p-6 mb-6">
            <pre className="text-white text-lg whitespace-pre-wrap font-sans">
              {missaoAtual.introducao}
            </pre>
          </div>

          {/* Contexto Histórico */}
          <div className="bg-blue-900/50 rounded-lg p-6 mb-6">
            <pre className="text-white whitespace-pre-wrap font-sans">
              {missaoAtual.contextoHistorico}
            </pre>
          </div>

          {/* Avatar de Transformação */}
          <div className="bg-gradient-to-r from-yellow-600 to-orange-600 rounded-lg p-6 mb-6">
            <div className="flex items-center gap-6">
              <div className="text-9xl">{missaoAtual.avatarTransformacao.emoji}</div>
              <div className="flex-1">
                <h3 className="text-3xl text-white mb-2">{missaoAtual.avatarTransformacao.nome}</h3>
                <p className="text-white mb-2">{missaoAtual.avatarTransformacao.descricao}</p>
                <p className="text-white text-sm"><strong>Roupa:</strong> {missaoAtual.avatarTransformacao.roupa}</p>
                <p className="text-white text-sm">
                  <strong>Acessórios:</strong> {missaoAtual.avatarTransformacao.acessorios.join(', ')}
                </p>
              </div>
            </div>
          </div>

          {/* Botão de Transformação */}
          <button
            onClick={transformarPersonagem}
            className="w-full bg-gradient-to-r from-green-500 to-emerald-500 hover:from-green-600 hover:to-emerald-600 text-white text-2xl py-6 rounded-lg transition-all transform hover:scale-105"
          >
            🎭 TRANSFORMAR E INICIAR MISSÃO!
          </button>
        </div>
      </div>
    );
  }

  // Tela de Conclusão
  if (mostrarConclusao) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-green-900 via-emerald-900 to-teal-900 p-8 flex items-center justify-center">
        <div className="max-w-4xl w-full bg-black/70 rounded-lg border-4 border-green-500 p-8">
          {/* Ícone de Sucesso */}
          <div className="text-center mb-6">
            <div className="text-9xl mb-4">🎉</div>
            <h2 className="text-5xl text-green-400 mb-4">MISSÃO COMPLETA!</h2>
          </div>

          {/* Personagem */}
          <div className="text-center mb-6">
            <div className="text-8xl mb-2">{missaoAtual.avatarTransformacao.emoji}</div>
            <h3 className="text-3xl text-white">{missaoAtual.avatarTransformacao.nome}</h3>
          </div>

          {/* Conclusão */}
          <div className="bg-gray-900 rounded-lg p-6 mb-6">
            <pre className="text-white text-lg whitespace-pre-wrap font-sans">
              {missaoAtual.conclusao}
            </pre>
          </div>

          {/* Aprendizado */}
          <div className="bg-blue-900/50 rounded-lg p-6 mb-6">
            <h4 className="text-2xl text-blue-300 mb-4">📚 O que você aprendeu:</h4>
            <ul className="space-y-2">
              {missaoAtual.aprendizado.map((item, index) => (
                <li key={index} className="text-white flex items-start gap-2">
                  <span className="text-green-400">✓</span>
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>

          {/* Recompensas */}
          <div className="grid grid-cols-3 gap-4 mb-6">
            <div className="bg-blue-600 rounded-lg p-4 text-center">
              <div className="text-4xl mb-2">⭐</div>
              <div className="text-white text-2xl">+{missaoAtual.recompensaXP}</div>
              <div className="text-white text-sm">XP</div>
            </div>
            <div className="bg-yellow-600 rounded-lg p-4 text-center">
              <div className="text-4xl mb-2">🪙</div>
              <div className="text-white text-2xl">+{missaoAtual.recompensaMoedas}</div>
              <div className="text-white text-sm">Moedas</div>
            </div>
            <div className="bg-purple-600 rounded-lg p-4 text-center">
              <div className="text-4xl mb-2">🏆</div>
              <div className="text-white text-sm">{missaoAtual.conquistaEspecial}</div>
            </div>
          </div>

          {/* Botão Finalizar */}
          <button
            onClick={finalizarMissao}
            className="w-full bg-gradient-to-r from-purple-500 to-pink-500 hover:from-purple-600 hover:to-pink-600 text-white text-2xl py-6 rounded-lg transition-all"
          >
            🚢 VOLTAR AO PORTO
          </button>
        </div>
      </div>
    );
  }

  // Tela de Tarefa Ativa
  if (tarefaAtual) {
    const progresso = obterProgressoMissao(missaoAtual.id);

    return (
      <div className="min-h-screen bg-gradient-to-br from-indigo-900 via-purple-900 to-pink-900 p-4">
        {/* HUD Superior */}
        <div className="max-w-7xl mx-auto mb-4">
          <div className="bg-black/70 rounded-lg p-4 flex items-center justify-between">
            <div className="flex items-center gap-4">
              <div className="text-5xl">{missaoAtual.avatarTransformacao.emoji}</div>
              <div>
                <h3 className="text-white text-xl">{missaoAtual.avatarTransformacao.nome}</h3>
                <p className="text-gray-300 text-sm">{missaoAtual.epocaHistorica}</p>
              </div>
            </div>
            <div className="text-right">
              <div className="text-white text-lg">
                Tarefa {tarefaAtual.ordem} de {missaoAtual.tarefas.length}
              </div>
              <div className="w-64 bg-gray-700 rounded-full h-3 mt-2">
                <div
                  className="bg-green-500 h-3 rounded-full transition-all"
                  style={{ width: `${progresso.porcentagem}%` }}
                />
              </div>
            </div>
          </div>
        </div>

        {/* Área Principal da Tarefa */}
        <div className="max-w-7xl mx-auto">
          <div className="bg-black/60 rounded-lg border-4 border-blue-500 p-8">
            {/* Cabeçalho da Tarefa */}
            <div className="text-center mb-6">
              <div className="text-6xl mb-3">
                {tarefaAtual.tipo === 'navegar' && '🚢'}
                {tarefaAtual.tipo === 'negociar' && '🤝'}
                {tarefaAtual.tipo === 'construir' && '🔨'}
                {tarefaAtual.tipo === 'lutar' && '⚔️'}
                {tarefaAtual.tipo === 'explorar' && '🗺️'}
                {tarefaAtual.tipo === 'coletar' && '📦'}
                {tarefaAtual.tipo === 'conversar' && '💬'}
                {tarefaAtual.tipo === 'plantar' && '🌱'}
                {tarefaAtual.tipo === 'minerar' && '⛏️'}
                {tarefaAtual.tipo === 'escrever' && '📜'}
              </div>
              <h2 className="text-4xl text-yellow-400 mb-2">{tarefaAtual.descricao}</h2>
              <p className="text-white text-xl">{tarefaAtual.objetivo}</p>
              <p className="text-gray-400 mt-2">📍 Local: {tarefaAtual.local}</p>
            </div>

            {/* Diálogos */}
            {mostrarDialogo && tarefaAtual.dialogos.length > 0 && (
              <div className="bg-gray-900 rounded-lg p-6 mb-6 border-2 border-yellow-500">
                <div className="mb-4">
                  <span className="text-yellow-400 text-xl">
                    {tarefaAtual.dialogos[dialogoIndex].personagem}:
                  </span>
                </div>
                <p className="text-white text-2xl mb-6">
                  {tarefaAtual.dialogos[dialogoIndex].fala}
                </p>
                <button
                  onClick={avancarDialogo}
                  className="w-full bg-yellow-600 hover:bg-yellow-700 text-white py-3 rounded-lg text-lg"
                >
                  {dialogoIndex < tarefaAtual.dialogos.length - 1 ? '▶ Continuar' : '✓ Entendido'}
                </button>
              </div>
            )}

            {/* Itens Necessários */}
            {!mostrarDialogo && tarefaAtual.itensNecessarios.length > 0 && (
              <div className="bg-red-900/30 rounded-lg p-4 mb-6">
                <h4 className="text-red-300 mb-2">🎒 Itens Necessários:</h4>
                <div className="flex flex-wrap gap-2">
                  {tarefaAtual.itensNecessarios.map((item, index) => (
                    <span key={index} className="bg-red-700 text-white px-3 py-1 rounded-full text-sm">
                      {item}
                    </span>
                  ))}
                </div>
              </div>
            )}

            {/* Minigame Placeholder */}
            {!mostrarDialogo && tarefaAtual.minigame && (
              <div className="bg-gradient-to-r from-purple-600 to-blue-600 rounded-lg p-8 mb-6 text-center">
                <div className="text-6xl mb-4">🎮</div>
                <h3 className="text-white text-2xl mb-4">Mini-jogo: {tarefaAtual.minigame}</h3>
                <p className="text-white mb-4">Complete a atividade para prosseguir!</p>
                <button
                  onClick={completarTarefa}
                  className="bg-green-600 hover:bg-green-700 text-white px-8 py-4 rounded-lg text-xl"
                >
                  ✓ Completar Tarefa
                </button>
              </div>
            )}

            {/* Inventário */}
            {inventario.length > 0 && (
              <div className="bg-blue-900/30 rounded-lg p-4">
                <h4 className="text-blue-300 mb-2">🎒 Seu Inventário:</h4>
                <div className="flex flex-wrap gap-2">
                  {inventario.map((item, index) => (
                    <span key={index} className="bg-blue-700 text-white px-3 py-1 rounded-full text-sm">
                      {item}
                    </span>
                  ))}
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
    );
  }

  return null;
}
