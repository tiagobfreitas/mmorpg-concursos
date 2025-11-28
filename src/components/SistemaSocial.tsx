/**
 * 👥 COMPONENTE SISTEMA SOCIAL
 * 
 * Reuniões, Convites, Guilds
 */

import { useState } from 'react';
import { 
  alunosDisponiveis, 
  guildsExistentes, 
  Aluno, 
  Guild, 
  ReuniaoEstudo,
  Convite,
  criarReuniao,
  criarConvite,
  criarGuild,
  calcularBonusGrupo,
  calcularBonusGuild
} from '../data/sistemaSocial';

interface SistemaSocialProps {
  jogadorAtual: Aluno;
  onFechar: () => void;
}

export default function SistemaSocial({ jogadorAtual, onFechar }: SistemaSocialProps) {
  const [abaSelecionada, setAbaSelecionada] = useState<'reunioes' | 'guilds' | 'amigos'>('reunioes');
  const [reuniaoAtual, setReuniaoAtual] = useState<ReuniaoEstudo | null>(null);
  const [guildSelecionada, setGuildSelecionada] = useState<Guild | null>(null);
  const [criandoGuild, setCriandoGuild] = useState(false);
  const [convitesPendentes, setConvitesPendentes] = useState<Convite[]>([]);

  // Criar reunião na casa do jogador
  const handleCriarReuniao = (tema: string) => {
    const reuniao = criarReuniao(jogadorAtual, jogadorAtual.casaId, tema, 10);
    setReuniaoAtual(reuniao);
  };

  // Convidar aluno para reunião
  const handleConvidarAluno = (aluno: Aluno) => {
    if (!reuniaoAtual) return;
    if (reuniaoAtual.participantes.length >= reuniaoAtual.capacidadeMaxima) {
      alert('Reunião cheia!');
      return;
    }

    const convite = criarConvite(
      jogadorAtual,
      aluno,
      reuniaoAtual.id,
      `Venha estudar ${reuniaoAtual.tema} na minha casa!`
    );

    // Simular aceitação automática (em produção seria via servidor)
    setTimeout(() => {
      setReuniaoAtual(prev => {
        if (!prev) return null;
        return {
          ...prev,
          participantes: [...prev.participantes, aluno]
        };
      });
    }, 1000);
  };

  // Iniciar reunião
  const handleIniciarReuniao = () => {
    if (!reuniaoAtual) return;
    setReuniaoAtual({
      ...reuniaoAtual,
      status: 'em_andamento',
      dataInicio: new Date()
    });
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/80">
      <div className="w-full max-w-4xl h-[90vh] bg-gray-900 rounded-lg border-2 border-yellow-500 overflow-hidden flex flex-col">
        
        {/* Header */}
        <div className="bg-gradient-to-r from-yellow-500 to-orange-500 p-4 flex items-center justify-between">
          <h2 className="text-2xl text-white">👥 Sistema Social</h2>
          <button
            onClick={onFechar}
            className="text-white hover:text-gray-200 text-2xl"
          >
            ✕
          </button>
        </div>

        {/* Abas */}
        <div className="flex border-b border-gray-700">
          <button
            onClick={() => setAbaSelecionada('reunioes')}
            className={`flex-1 py-3 text-center transition-colors ${
              abaSelecionada === 'reunioes'
                ? 'bg-yellow-500 text-black'
                : 'bg-gray-800 text-white hover:bg-gray-700'
            }`}
          >
            🏠 Reuniões de Estudo
          </button>
          <button
            onClick={() => setAbaSelecionada('guilds')}
            className={`flex-1 py-3 text-center transition-colors ${
              abaSelecionada === 'guilds'
                ? 'bg-yellow-500 text-black'
                : 'bg-gray-800 text-white hover:bg-gray-700'
            }`}
          >
            🏰 Guilds/Clãs
          </button>
          <button
            onClick={() => setAbaSelecionada('amigos')}
            className={`flex-1 py-3 text-center transition-colors ${
              abaSelecionada === 'amigos'
                ? 'bg-yellow-500 text-black'
                : 'bg-gray-800 text-white hover:bg-gray-700'
            }`}
          >
            👥 Amigos ({alunosDisponiveis.filter(a => a.online && a.id !== jogadorAtual.id).length})
          </button>
        </div>

        {/* Conteúdo */}
        <div className="flex-1 overflow-y-auto p-4">
          
          {/* ABA: REUNIÕES */}
          {abaSelecionada === 'reunioes' && (
            <div>
              {!reuniaoAtual ? (
                <div className="text-center py-12">
                  <h3 className="text-xl text-white mb-4">📚 Criar Reunião de Estudo</h3>
                  <p className="text-gray-400 mb-6">
                    Convide até 10 amigos para estudar juntos em sua casa!<br/>
                    Bônus de XP: <span className="text-green-400">+{((calcularBonusGrupo(10) - 1) * 100).toFixed(0)}%</span> com grupo cheio
                  </p>

                  <div className="grid grid-cols-2 gap-4 max-w-2xl mx-auto">
                    <button
                      onClick={() => handleCriarReuniao('Português')}
                      className="bg-blue-600 hover:bg-blue-700 text-white py-4 px-6 rounded-lg transition-colors"
                    >
                      📖 Português
                    </button>
                    <button
                      onClick={() => handleCriarReuniao('Matemática')}
                      className="bg-purple-600 hover:bg-purple-700 text-white py-4 px-6 rounded-lg transition-colors"
                    >
                      ➗ Matemática
                    </button>
                    <button
                      onClick={() => handleCriarReuniao('PM-RJ')}
                      className="bg-yellow-600 hover:bg-yellow-700 text-white py-4 px-6 rounded-lg transition-colors"
                    >
                      👮 PM-RJ
                    </button>
                    <button
                      onClick={() => handleCriarReuniao('Bombeiros')}
                      className="bg-red-600 hover:bg-red-700 text-white py-4 px-6 rounded-lg transition-colors"
                    >
                      🚒 Bombeiros
                    </button>
                    <button
                      onClick={() => handleCriarReuniao('INSS')}
                      className="bg-green-600 hover:bg-green-700 text-white py-4 px-6 rounded-lg transition-colors"
                    >
                      📋 INSS
                    </button>
                    <button
                      onClick={() => handleCriarReuniao('Estudo Livre')}
                      className="bg-gray-600 hover:bg-gray-700 text-white py-4 px-6 rounded-lg transition-colors"
                    >
                      ✨ Estudo Livre
                    </button>
                  </div>
                </div>
              ) : (
                <div>
                  {/* Status da Reunião */}
                  <div className="bg-gray-800 rounded-lg p-6 mb-6 border-2 border-yellow-500">
                    <div className="flex items-center justify-between mb-4">
                      <h3 className="text-2xl text-yellow-400">📚 {reuniaoAtual.tema}</h3>
                      <span className={`px-4 py-2 rounded-full text-sm ${
                        reuniaoAtual.status === 'aguardando' ? 'bg-yellow-500 text-black' :
                        reuniaoAtual.status === 'em_andamento' ? 'bg-green-500 text-white' :
                        'bg-gray-500 text-white'
                      }`}>
                        {reuniaoAtual.status === 'aguardando' ? '⏳ Aguardando' :
                         reuniaoAtual.status === 'em_andamento' ? '▶️ Em Andamento' :
                         '✅ Finalizada'}
                      </span>
                    </div>

                    <div className="grid grid-cols-3 gap-4 mb-4">
                      <div className="bg-gray-700 p-3 rounded">
                        <p className="text-gray-400 text-sm">Participantes</p>
                        <p className="text-white text-xl">
                          {reuniaoAtual.participantes.length}/{reuniaoAtual.capacidadeMaxima}
                        </p>
                      </div>
                      <div className="bg-gray-700 p-3 rounded">
                        <p className="text-gray-400 text-sm">Bônus XP</p>
                        <p className="text-green-400 text-xl">
                          +{((calcularBonusGrupo(reuniaoAtual.participantes.length) - 1) * 100).toFixed(0)}%
                        </p>
                      </div>
                      <div className="bg-gray-700 p-3 rounded">
                        <p className="text-gray-400 text-sm">Duração</p>
                        <p className="text-white text-xl">{reuniaoAtual.duracao} min</p>
                      </div>
                    </div>

                    {/* Lista de Participantes */}
                    <div className="mb-4">
                      <h4 className="text-white mb-2">👥 Participantes:</h4>
                      <div className="grid grid-cols-2 gap-2">
                        {reuniaoAtual.participantes.map(aluno => (
                          <div key={aluno.id} className="flex items-center gap-2 bg-gray-700 p-2 rounded">
                            <span className="text-2xl">{aluno.avatar}</span>
                            <div>
                              <p className="text-white text-sm">{aluno.nome}</p>
                              <p className="text-gray-400 text-xs">
                                Nível {aluno.nivel} • {aluno.especialidade}
                              </p>
                            </div>
                          </div>
                        ))}
                      </div>
                    </div>

                    {/* Botões de Ação */}
                    <div className="flex gap-4">
                      {reuniaoAtual.status === 'aguardando' && (
                        <>
                          <button
                            onClick={handleIniciarReuniao}
                            disabled={reuniaoAtual.participantes.length < 2}
                            className="flex-1 bg-green-600 hover:bg-green-700 disabled:bg-gray-600 disabled:cursor-not-allowed text-white py-3 rounded-lg transition-colors"
                          >
                            ▶️ Iniciar Reunião
                          </button>
                          <button
                            onClick={() => setReuniaoAtual(null)}
                            className="flex-1 bg-red-600 hover:bg-red-700 text-white py-3 rounded-lg transition-colors"
                          >
                            ❌ Cancelar
                          </button>
                        </>
                      )}
                      {reuniaoAtual.status === 'em_andamento' && (
                        <button
                          onClick={() => setReuniaoAtual({ ...reuniaoAtual, status: 'finalizada' })}
                          className="flex-1 bg-yellow-600 hover:bg-yellow-700 text-white py-3 rounded-lg transition-colors"
                        >
                          🏁 Finalizar Reunião
                        </button>
                      )}
                    </div>
                  </div>

                  {/* Lista de Alunos para Convidar */}
                  {reuniaoAtual.status === 'aguardando' && (
                    <div>
                      <h4 className="text-white text-lg mb-3">📩 Convidar Amigos:</h4>
                      <div className="grid grid-cols-2 gap-3">
                        {alunosDisponiveis
                          .filter(a => a.online && a.id !== jogadorAtual.id && !reuniaoAtual.participantes.find(p => p.id === a.id))
                          .map(aluno => (
                            <div key={aluno.id} className="bg-gray-800 p-3 rounded-lg flex items-center justify-between">
                              <div className="flex items-center gap-2">
                                <span className="text-2xl">{aluno.avatar}</span>
                                <div>
                                  <p className="text-white text-sm">{aluno.nome}</p>
                                  <p className="text-gray-400 text-xs">
                                    Nível {aluno.nivel} • {aluno.especialidade}
                                  </p>
                                </div>
                              </div>
                              <button
                                onClick={() => handleConvidarAluno(aluno)}
                                className="bg-blue-600 hover:bg-blue-700 text-white px-3 py-1 rounded text-sm transition-colors"
                              >
                                📨 Convidar
                              </button>
                            </div>
                          ))}
                      </div>
                    </div>
                  )}
                </div>
              )}
            </div>
          )}

          {/* ABA: GUILDS */}
          {abaSelecionada === 'guilds' && (
            <div>
              {!guildSelecionada && !criandoGuild ? (
                <div>
                  <div className="flex justify-between items-center mb-6">
                    <h3 className="text-xl text-white">🏰 Guilds Disponíveis</h3>
                    <button
                      onClick={() => setCriandoGuild(true)}
                      className="bg-yellow-500 hover:bg-yellow-600 text-black px-4 py-2 rounded-lg transition-colors"
                    >
                      ➕ Criar Minha Guild
                    </button>
                  </div>

                  <div className="grid gap-4">
                    {guildsExistentes.map(guild => (
                      <div
                        key={guild.id}
                        className="bg-gray-800 rounded-lg p-4 border-2 hover:border-yellow-500 transition-colors cursor-pointer"
                        style={{ borderColor: guild.cor }}
                        onClick={() => setGuildSelecionada(guild)}
                      >
                        <div className="flex items-start justify-between mb-3">
                          <div className="flex items-center gap-3">
                            <span className="text-4xl">{guild.emblema}</span>
                            <div>
                              <h4 className="text-white text-lg">{guild.nome}</h4>
                              <p className="text-gray-400 text-sm">[{guild.sigla}]</p>
                            </div>
                          </div>
                          <div className="text-right">
                            <p className="text-yellow-400">#{guild.ranking}</p>
                            <p className="text-gray-400 text-sm">Ranking</p>
                          </div>
                        </div>

                        <p className="text-gray-300 text-sm mb-3">{guild.descricao}</p>

                        <div className="flex gap-4 text-sm">
                          <div className="bg-gray-700 px-3 py-1 rounded">
                            <span className="text-gray-400">Membros:</span>
                            <span className="text-white ml-1">{guild.membros.length}/{guild.capacidadeMaxima}</span>
                          </div>
                          <div className="bg-gray-700 px-3 py-1 rounded">
                            <span className="text-gray-400">Nível:</span>
                            <span className="text-white ml-1">{guild.nivel}</span>
                          </div>
                          <div className="bg-gray-700 px-3 py-1 rounded">
                            <span className="text-gray-400">Vitórias:</span>
                            <span className="text-white ml-1">{guild.concursosVencidos}</span>
                          </div>
                          <div className="bg-gray-700 px-3 py-1 rounded">
                            <span className="text-gray-400">Bônus:</span>
                            <span className="text-green-400 ml-1">
                              +{((calcularBonusGuild(guild.nivel) - 1) * 100).toFixed(0)}% XP
                            </span>
                          </div>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              ) : criandoGuild ? (
                <FormularioCriarGuild
                  jogador={jogadorAtual}
                  onCriar={(novaGuild) => {
                    guildsExistentes.push(novaGuild);
                    setCriandoGuild(false);
                    setGuildSelecionada(novaGuild);
                  }}
                  onCancelar={() => setCriandoGuild(false)}
                />
              ) : guildSelecionada && (
                <DetalhesGuild
                  guild={guildSelecionada}
                  jogador={jogadorAtual}
                  onVoltar={() => setGuildSelecionada(null)}
                />
              )}
            </div>
          )}

          {/* ABA: AMIGOS */}
          {abaSelecionada === 'amigos' && (
            <div>
              <h3 className="text-xl text-white mb-4">👥 Alunos Online</h3>
              <div className="grid grid-cols-2 gap-4">
                {alunosDisponiveis
                  .filter(a => a.online && a.id !== jogadorAtual.id)
                  .map(aluno => (
                    <div key={aluno.id} className="bg-gray-800 rounded-lg p-4">
                      <div className="flex items-center gap-3 mb-3">
                        <span className="text-4xl">{aluno.avatar}</span>
                        <div>
                          <p className="text-white text-lg">{aluno.nome}</p>
                          <p className="text-gray-400 text-sm">
                            Nível {aluno.nivel} • {aluno.xp} XP
                          </p>
                          <p className="text-yellow-400 text-sm">
                            ⭐ {aluno.especialidade}
                          </p>
                        </div>
                      </div>
                      <div className="flex gap-2">
                        <button className="flex-1 bg-blue-600 hover:bg-blue-700 text-white py-2 rounded text-sm transition-colors">
                          💬 Chat
                        </button>
                        <button className="flex-1 bg-green-600 hover:bg-green-700 text-white py-2 rounded text-sm transition-colors">
                          🏠 Visitar
                        </button>
                      </div>
                    </div>
                  ))}
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

// Componente: Formulário de Criar Guild
function FormularioCriarGuild({ 
  jogador, 
  onCriar, 
  onCancelar 
}: { 
  jogador: Aluno; 
  onCriar: (guild: Guild) => void; 
  onCancelar: () => void; 
}) {
  const [nome, setNome] = useState('');
  const [sigla, setSigla] = useState('');
  const [descricao, setDescricao] = useState('');
  const [emblema, setEmblema] = useState('⚔️');
  const [cor, setCor] = useState('#3b82f6');
  const [nivelMinimo, setNivelMinimo] = useState(1);
  const [aprovacaoObrigatoria, setAprovacaoObrigatoria] = useState(false);

  const emblemas = ['⚔️', '🛡️', '👑', '🏆', '⭐', '💎', '🔥', '⚡', '🎯', '🦅', '🐉', '🦁'];
  const cores = ['#3b82f6', '#ef4444', '#10b981', '#f59e0b', '#8b5cf6', '#ec4899', '#06b6d4', '#84cc16'];

  const handleCriar = () => {
    if (!nome || !sigla || !descricao) {
      alert('Preencha todos os campos!');
      return;
    }

    const novaGuild = criarGuild(
      jogador,
      nome,
      sigla,
      descricao,
      emblema,
      cor,
      { nivelMinimo, aprovacaoObrigatoria }
    );

    onCriar(novaGuild);
  };

  return (
    <div className="max-w-2xl mx-auto">
      <h3 className="text-2xl text-yellow-400 mb-6">➕ Criar Nova Guild/Clã</h3>

      <div className="space-y-4">
        <div>
          <label className="block text-white mb-2">Nome da Guild:</label>
          <input
            type="text"
            value={nome}
            onChange={(e) => setNome(e.target.value)}
            placeholder="Ex: Ninjas do Conhecimento"
            className="w-full bg-gray-800 text-white border border-gray-700 rounded px-4 py-2"
            maxLength={50}
          />
        </div>

        <div>
          <label className="block text-white mb-2">Sigla (3-5 letras):</label>
          <input
            type="text"
            value={sigla}
            onChange={(e) => setSigla(e.target.value.toUpperCase())}
            placeholder="Ex: NDC"
            className="w-full bg-gray-800 text-white border border-gray-700 rounded px-4 py-2 uppercase"
            maxLength={5}
          />
        </div>

        <div>
          <label className="block text-white mb-2">Descrição:</label>
          <textarea
            value={descricao}
            onChange={(e) => setDescricao(e.target.value)}
            placeholder="Descreva o objetivo da sua guild..."
            className="w-full bg-gray-800 text-white border border-gray-700 rounded px-4 py-2 h-24 resize-none"
            maxLength={200}
          />
        </div>

        <div>
          <label className="block text-white mb-2">Escolha o Emblema:</label>
          <div className="grid grid-cols-6 gap-2">
            {emblemas.map(e => (
              <button
                key={e}
                onClick={() => setEmblema(e)}
                className={`text-4xl p-2 rounded border-2 transition-colors ${
                  emblema === e ? 'border-yellow-500 bg-gray-700' : 'border-gray-700 hover:border-gray-600'
                }`}
              >
                {e}
              </button>
            ))}
          </div>
        </div>

        <div>
          <label className="block text-white mb-2">Escolha a Cor:</label>
          <div className="grid grid-cols-8 gap-2">
            {cores.map(c => (
              <button
                key={c}
                onClick={() => setCor(c)}
                className={`h-10 rounded border-2 transition-colors ${
                  cor === c ? 'border-white' : 'border-gray-700'
                }`}
                style={{ backgroundColor: c }}
              />
            ))}
          </div>
        </div>

        <div>
          <label className="block text-white mb-2">Nível Mínimo: {nivelMinimo}</label>
          <input
            type="range"
            min="1"
            max="20"
            value={nivelMinimo}
            onChange={(e) => setNivelMinimo(parseInt(e.target.value))}
            className="w-full"
          />
        </div>

        <div className="flex items-center gap-2">
          <input
            type="checkbox"
            id="aprovacao"
            checked={aprovacaoObrigatoria}
            onChange={(e) => setAprovacaoObrigatoria(e.target.checked)}
            className="w-4 h-4"
          />
          <label htmlFor="aprovacao" className="text-white">
            Exigir aprovação do líder para novos membros
          </label>
        </div>
      </div>

      <div className="flex gap-4 mt-6">
        <button
          onClick={handleCriar}
          className="flex-1 bg-green-600 hover:bg-green-700 text-white py-3 rounded-lg transition-colors"
        >
          ✅ Criar Guild
        </button>
        <button
          onClick={onCancelar}
          className="flex-1 bg-gray-600 hover:bg-gray-700 text-white py-3 rounded-lg transition-colors"
        >
          ❌ Cancelar
        </button>
      </div>
    </div>
  );
}

// Componente: Detalhes da Guild
function DetalhesGuild({ 
  guild, 
  jogador, 
  onVoltar 
}: { 
  guild: Guild; 
  jogador: Aluno; 
  onVoltar: () => void; 
}) {
  const jogadorNaGuild = guild.membros.find(m => m.id === jogador.id);

  return (
    <div>
      <button
        onClick={onVoltar}
        className="mb-4 text-yellow-400 hover:text-yellow-300 transition-colors"
      >
        ← Voltar
      </button>

      <div className="bg-gray-800 rounded-lg p-6 border-2 mb-6" style={{ borderColor: guild.cor }}>
        <div className="flex items-center gap-4 mb-4">
          <span className="text-6xl">{guild.emblema}</span>
          <div>
            <h3 className="text-3xl text-white">{guild.nome}</h3>
            <p className="text-xl text-gray-400">[{guild.sigla}]</p>
          </div>
        </div>

        <p className="text-gray-300 mb-4">{guild.descricao}</p>

        <div className="grid grid-cols-4 gap-4 mb-4">
          <div className="bg-gray-700 p-3 rounded text-center">
            <p className="text-2xl text-white">{guild.membros.length}/{guild.capacidadeMaxima}</p>
            <p className="text-gray-400 text-sm">Membros</p>
          </div>
          <div className="bg-gray-700 p-3 rounded text-center">
            <p className="text-2xl text-yellow-400">#{guild.ranking}</p>
            <p className="text-gray-400 text-sm">Ranking</p>
          </div>
          <div className="bg-gray-700 p-3 rounded text-center">
            <p className="text-2xl text-white">{guild.nivel}</p>
            <p className="text-gray-400 text-sm">Nível</p>
          </div>
          <div className="bg-gray-700 p-3 rounded text-center">
            <p className="text-2xl text-green-400">
              +{((calcularBonusGuild(guild.nivel) - 1) * 100).toFixed(0)}%
            </p>
            <p className="text-gray-400 text-sm">Bônus XP</p>
          </div>
        </div>

        {!jogadorNaGuild && (
          <button className="w-full bg-green-600 hover:bg-green-700 text-white py-3 rounded-lg transition-colors">
            ➕ Solicitar Entrada
          </button>
        )}
      </div>

      {/* Membros */}
      <div className="bg-gray-800 rounded-lg p-6 mb-6">
        <h4 className="text-white text-xl mb-4">👥 Membros ({guild.membros.length})</h4>
        <div className="grid grid-cols-2 gap-3">
          {guild.membros.map(membro => (
            <div key={membro.id} className="bg-gray-700 p-3 rounded flex items-center gap-3">
              <span className="text-2xl">{membro.avatar}</span>
              <div>
                <p className="text-white">{membro.nome}</p>
                <p className="text-gray-400 text-sm">Nível {membro.nivel}</p>
              </div>
              {membro.id === guild.lider.id && (
                <span className="ml-auto text-yellow-400">👑</span>
              )}
            </div>
          ))}
        </div>
      </div>

      {/* Regras */}
      <div className="bg-gray-800 rounded-lg p-6">
        <h4 className="text-white text-xl mb-4">📜 Regras da Guild</h4>
        <ul className="space-y-2">
          {guild.regras.map((regra, index) => (
            <li key={index} className="text-gray-300 flex items-start gap-2">
              <span className="text-yellow-400">•</span>
              {regra}
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}
