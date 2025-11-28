/**
 * 🌳 COMPONENTE AMAZÔNIA DA ALFABETIZAÇÃO
 * 
 * Sistema completo de alfabetização com Pedro Álvares Cabral
 */

import { useEffect, useRef, useState } from 'react';
import Phaser from 'phaser';
import { AmazoniaScene } from '../game/scenes/AmazoniaScene';
import { AnimalAlfabeto, obterProgressoAlfabeto, QuestaoAnimal } from '../data/animaisAlfabeto';
import { 
  todasMissoes, 
  obterMissaoAtual, 
  concluirMissao, 
  verificarMissaoConcluida,
  obterProgressoMissoes 
} from '../data/missoesAlfabetizacao';

export default function AmazoniaAlfabetizacao() {
  const gameRef = useRef<HTMLDivElement>(null);
  const gameInstanceRef = useRef<Phaser.Game | null>(null);
  const [animalAtual, setAnimalAtual] = useState<AnimalAlfabeto | null>(null);
  const [mostrarQuestoes, setMostrarQuestoes] = useState(false);
  const [questaoAtual, setQuestaoAtual] = useState(0);
  const [respostaSelecionada, setRespostaSelecionada] = useState<number | null>(null);
  const [acertos, setAcertos] = useState(0);
  const [mostrarResultado, setMostrarResultado] = useState(false);
  const [missaoAtual, setMissaoAtual] = useState(obterMissaoAtual());
  const [mostrarMissao, setMostrarMissao] = useState(true);
  const [xpGanho, setXpGanho] = useState(0);
  const [moedasGanhas, setMoedasGanhas] = useState(0);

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
      scene: [AmazoniaScene],
      scale: {
        mode: Phaser.Scale.FIT,
        autoCenter: Phaser.Scale.CENTER_BOTH
      }
    };

    gameInstanceRef.current = new Phaser.Game(config);

    // Escutar evento do Phaser
    const scene = gameInstanceRef.current.scene.scenes[0];
    scene.events.on('animalClicado', (animal: AnimalAlfabeto) => {
      setAnimalAtual(animal);
      setMostrarQuestoes(true);
      setQuestaoAtual(0);
      setRespostaSelecionada(null);
      setAcertos(0);
      setMostrarResultado(false);
    });

    return () => {
      if (gameInstanceRef.current) {
        gameInstanceRef.current.destroy(true);
        gameInstanceRef.current = null;
      }
    };
  }, []);

  const handleResponder = () => {
    if (respostaSelecionada === null || !animalAtual) return;

    const questao = animalAtual.questoes[questaoAtual];
    const correto = respostaSelecionada === questao.respostaCorreta;

    if (correto) {
      setAcertos(prev => prev + 1);
    }

    // Próxima questão ou resultado
    setTimeout(() => {
      if (questaoAtual < animalAtual.questoes.length - 1) {
        setQuestaoAtual(prev => prev + 1);
        setRespostaSelecionada(null);
      } else {
        // Fim das questões
        const xp = acertos + (correto ? 1 : 0) * 50;
        const moedas = acertos + (correto ? 1 : 0) * 25;
        setXpGanho(xp);
        setMoedasGanhas(moedas);
        setMostrarResultado(true);

        // Verificar se completou missão
        verificarProgressoMissao();
      }
    }, 1500);
  };

  const verificarProgressoMissao = () => {
    if (!missaoAtual) return;

    const animaisEncontrados = obterProgressoAlfabeto().encontrados;
    // Aqui você verificaria se os animais específicos da missão foram encontrados
    // Por simplicidade, vamos assumir que completou

    const progresso = obterProgressoAlfabeto();
    if (progresso.encontrados >= 5 && !missaoAtual.concluida) {
      concluirMissao(missaoAtual.id);
      setMissaoAtual(obterMissaoAtual());
    }
  };

  const handleFecharQuestoes = () => {
    setMostrarQuestoes(false);
    setAnimalAtual(null);
    setMostrarResultado(false);
  };

  const progresso = obterProgressoAlfabeto();
  const progressoMissoes = obterProgressoMissoes();

  return (
    <div className="relative w-full h-screen bg-gray-900">
      {/* Canvas do jogo */}
      <div ref={gameRef} className="w-full h-full" />

      {/* Missão Atual (canto superior direito) */}
      {missaoAtual && mostrarMissao && (
        <div className="absolute top-4 right-4 z-50 bg-black/90 rounded-lg p-4 border-2 border-yellow-500 max-w-sm">
          <div className="flex items-center justify-between mb-2">
            <h3 className="text-yellow-400">📜 Missão {missaoAtual.numero}</h3>
            <button
              onClick={() => setMostrarMissao(false)}
              className="text-white hover:text-gray-300"
            >
              ✕
            </button>
          </div>
          <p className="text-white text-sm mb-2">{missaoAtual.titulo}</p>
          <div className="bg-gray-800 p-2 rounded text-xs text-gray-300 mb-2 max-h-32 overflow-y-auto">
            {missaoAtual.historia}
          </div>
          <div className="flex gap-2 text-xs">
            <span className="bg-blue-600 text-white px-2 py-1 rounded">
              +{missaoAtual.recompensaXP} XP
            </span>
            <span className="bg-yellow-600 text-white px-2 py-1 rounded">
              +{missaoAtual.recompensaMoedas} 🪙
            </span>
          </div>
        </div>
      )}

      {!mostrarMissao && (
        <button
          onClick={() => setMostrarMissao(true)}
          className="absolute top-4 right-4 z-50 bg-yellow-500 hover:bg-yellow-600 text-black p-3 rounded-full"
        >
          📜
        </button>
      )}

      {/* Progresso Geral (canto inferior direito) */}
      <div className="absolute bottom-4 right-4 z-50 bg-black/90 rounded-lg p-4 border-2 border-green-500">
        <h4 className="text-green-400 mb-2">📊 Progresso</h4>
        <div className="text-white text-sm space-y-1">
          <p>Letras: {progresso.encontrados}/{progresso.total}</p>
          <p>Missões: {progressoMissoes.concluidas}/{progressoMissoes.total}</p>
          <div className="w-full bg-gray-700 rounded-full h-2 mt-2">
            <div 
              className="bg-green-500 h-2 rounded-full transition-all"
              style={{ width: `${progresso.porcentagem}%` }}
            />
          </div>
        </div>
      </div>

      {/* Modal de Questões */}
      {mostrarQuestoes && animalAtual && !mostrarResultado && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/80">
          <div className="w-full max-w-2xl bg-gray-900 rounded-lg border-4 border-yellow-500 overflow-hidden">
            
            {/* Header */}
            <div 
              className="p-6 text-center"
              style={{ backgroundColor: animalAtual.cor }}
            >
              <span className="text-8xl">{animalAtual.emoji}</span>
              <h2 className="text-4xl text-white mt-4">
                {animalAtual.letra} de {animalAtual.nome.toUpperCase()}
              </h2>
              <p className="text-white text-lg mt-2">{animalAtual.som}</p>
            </div>

            {/* Questão */}
            <div className="p-6">
              <div className="bg-gray-800 rounded-lg p-4 mb-6">
                <p className="text-gray-400 text-sm">
                  Questão {questaoAtual + 1} de {animalAtual.questoes.length}
                </p>
                <p className="text-white text-xl mt-2">
                  {animalAtual.questoes[questaoAtual].pergunta}
                </p>
              </div>

              {/* Imagem do Animal */}
              <div className="text-center mb-6">
                <span className="text-9xl">{animalAtual.questoes[questaoAtual].imagemAnimal}</span>
              </div>

              {/* Opções */}
              <div className="grid grid-cols-2 gap-4 mb-6">
                {animalAtual.questoes[questaoAtual].opcoes.map((opcao, index) => (
                  <button
                    key={index}
                    onClick={() => setRespostaSelecionada(index)}
                    className={`p-4 rounded-lg text-lg transition-all ${
                      respostaSelecionada === index
                        ? 'bg-yellow-500 text-black scale-105'
                        : 'bg-gray-800 text-white hover:bg-gray-700'
                    }`}
                  >
                    {opcao}
                  </button>
                ))}
              </div>

              {/* Dica */}
              {respostaSelecionada !== null && (
                <div className="bg-blue-900 rounded-lg p-3 mb-4">
                  <p className="text-blue-300 text-sm">
                    💡 Dica: {animalAtual.questoes[questaoAtual].dica}
                  </p>
                </div>
              )}

              {/* Botão Responder */}
              <button
                onClick={handleResponder}
                disabled={respostaSelecionada === null}
                className="w-full bg-green-600 hover:bg-green-700 disabled:bg-gray-600 disabled:cursor-not-allowed text-white py-4 rounded-lg text-lg transition-colors"
              >
                ✅ Responder
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Modal de Resultado */}
      {mostrarResultado && animalAtual && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/80">
          <div className="w-full max-w-2xl bg-gray-900 rounded-lg border-4 border-green-500 overflow-hidden">
            
            {/* Header */}
            <div className="bg-gradient-to-r from-green-500 to-emerald-500 p-6 text-center">
              <span className="text-8xl">{animalAtual.emoji}</span>
              <h2 className="text-4xl text-white mt-4">
                🎉 PARABÉNS!
              </h2>
            </div>

            {/* Resultados */}
            <div className="p-8">
              <div className="text-center mb-6">
                <p className="text-white text-2xl mb-4">
                  Você aprendeu a letra <span className="text-yellow-400 text-4xl">{animalAtual.letra}</span>!
                </p>
                <p className="text-gray-400 text-lg">
                  {animalAtual.curiosidade}
                </p>
              </div>

              <div className="bg-gray-800 rounded-lg p-6 mb-6">
                <div className="grid grid-cols-3 gap-4 text-center">
                  <div>
                    <p className="text-gray-400 text-sm">Acertos</p>
                    <p className="text-green-400 text-3xl">{acertos}/{animalAtual.questoes.length}</p>
                  </div>
                  <div>
                    <p className="text-gray-400 text-sm">XP Ganho</p>
                    <p className="text-blue-400 text-3xl">+{xpGanho}</p>
                  </div>
                  <div>
                    <p className="text-gray-400 text-sm">Moedas</p>
                    <p className="text-yellow-400 text-3xl">+{moedasGanhas} 🪙</p>
                  </div>
                </div>
              </div>

              {/* Progresso do Alfabeto */}
              <div className="bg-gray-800 rounded-lg p-4 mb-6">
                <p className="text-white text-center mb-2">
                  📚 Alfabeto: {progresso.encontrados}/{progresso.total} letras
                </p>
                <div className="w-full bg-gray-700 rounded-full h-4">
                  <div 
                    className="bg-green-500 h-4 rounded-full transition-all"
                    style={{ width: `${progresso.porcentagem}%` }}
                  />
                </div>
              </div>

              <button
                onClick={handleFecharQuestoes}
                className="w-full bg-green-600 hover:bg-green-700 text-white py-4 rounded-lg text-lg transition-colors"
              >
                ✨ Continuar Explorando
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Botão de Voltar */}
      <button
        onClick={() => window.history.back()}
        className="absolute bottom-4 left-4 z-50 bg-red-600 hover:bg-red-700 text-white px-6 py-3 rounded-lg transition-colors"
      >
        ← Voltar ao Mapa
      </button>
    </div>
  );
}
