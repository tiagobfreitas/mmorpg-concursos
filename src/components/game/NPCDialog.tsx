/**
 * 💬 DIÁLOGO COM NPC
 * Interface de conversação e aceitação de quests
 */

import { useState } from 'react';
import { X, Scroll, Award, Coins } from 'lucide-react';
import { Button } from '../ui/button';

interface NPCDialogProps {
  npc: {
    npcId: string;
    npcName: string;
    questId?: string;
    hasQuest: boolean;
  };
  onClose: () => void;
  onAcceptQuest: (questId: string, questName: string) => void;
}

// Banco de dados de quests (simplificado - depois vem do servidor)
const QUESTS_DB: Record<string, any> = {
  'portugues-crase-master': {
    name: 'Mestre da Crase',
    description: 'A Dra. Sofia precisa de ajuda para ensinar crase aos novos concurseiros. Complete 10 questões sobre crase para ajudá-la!',
    objectives: [
      'Acertar 10 questões sobre crase',
      'Aplicar o macete "troca por AO"',
      'Não errar mais de 2 questões'
    ],
    rewards: {
      xp: 500,
      coins: 250,
      item: 'Livro da Crase Sagrada'
    },
    difficulty: 'Médio'
  },
  'fisica-relatividade': {
    name: 'Teoria da Relatividade',
    description: 'Albert Einstein quer compartilhar seu conhecimento! Aprenda sobre relatividade especial e geral.',
    objectives: [
      'Estudar o conceito E=mc²',
      'Resolver 5 problemas de física moderna',
      'Compreender dilatação do tempo'
    ],
    rewards: {
      xp: 800,
      coins: 400,
      item: 'Óculos de Einstein'
    },
    difficulty: 'Difícil'
  },
  'tecnicas-estudo': {
    name: 'Técnicas Ninja de Estudo',
    description: 'O Sensei Ninja vai te ensinar as melhores técnicas de memorização e concentração para seus estudos!',
    objectives: [
      'Aprender técnica Pomodoro',
      'Criar 3 mapas mentais',
      'Praticar revisão espaçada'
    ],
    rewards: {
      xp: 600,
      coins: 300,
      item: 'Shuriken do Conhecimento'
    },
    difficulty: 'Fácil'
  }
};

const NPC_DIALOGS: Record<string, string[]> = {
  'dra-sofia': [
    'Olá, jovem concurseiro! Sou a Dra. Sofia, professora de Português.',
    'Vejo que você tem interesse em dominar a língua portuguesa. Isso é excelente!',
    'Tenho uma missão perfeita para você: que tal se tornar um Mestre da Crase?',
    'A crase é temida por muitos, mas com meus ensinamentos, você vai dominá-la!'
  ],
  'einstein': [
    'Guten Tag! Eu sou Albert Einstein.',
    'E=mc²... Ah, desculpe, estava pensando em minhas equações!',
    'Você tem a mente brilhante de um verdadeiro cientista!',
    'Posso te ensinar sobre a Teoria da Relatividade. Interessado?'
  ],
  'sensei-ninja': [
    'Bem-vindo, jovem aprendiz!',
    'Vejo potencial em você... mas potencial sem técnica é como espada sem fio.',
    'Quero te ensinar as técnicas ninjas de estudo que usei para passar em TODOS os concursos!',
    'Com dedicação e as técnicas certas, nenhuma prova te derrotará!'
  ],
  'mercador': [
    'Olá, viajante! Bem-vindo à minha loja!',
    'Tenho os melhores itens para auxiliar seus estudos.',
    'Mapas mentais, flashcards, livros raros... tudo que um concurseiro precisa!',
    'Dê uma olhada no meu estoque!'
  ]
};

export default function NPCDialog({ npc, onClose, onAcceptQuest }: NPCDialogProps) {
  const [dialogStep, setDialogStep] = useState(0);
  const [showQuestDetails, setShowQuestDetails] = useState(false);

  const dialogs = NPC_DIALOGS[npc.npcId] || ['Olá, concurseiro!'];
  const quest = npc.questId ? QUESTS_DB[npc.questId] : null;

  const handleNext = () => {
    if (dialogStep < dialogs.length - 1) {
      setDialogStep(dialogStep + 1);
    } else if (npc.hasQuest && quest) {
      setShowQuestDetails(true);
    }
  };

  const handleAccept = () => {
    if (quest) {
      onAcceptQuest(npc.questId!, quest.name);
    }
  };

  if (showQuestDetails && quest) {
    return (
      <div 
        className="bg-black/50 backdrop-blur-sm w-full h-full flex items-center justify-center p-4"
        onClick={onClose}
      >
        <div 
          className="bg-gradient-to-br from-slate-800 to-slate-900 border-4 border-yellow-600 rounded-2xl p-8 max-w-2xl w-full shadow-2xl"
          onClick={(e) => e.stopPropagation()}
        >
          {/* Header */}
          <div className="flex items-start justify-between mb-6">
            <div className="flex items-center gap-4">
              <div className="w-16 h-16 bg-yellow-600 rounded-full flex items-center justify-center">
                <Scroll className="w-8 h-8 text-white" />
              </div>
              <div>
                <h2 className="text-3xl font-bold text-yellow-400">{quest.name}</h2>
                <div className="flex items-center gap-2 mt-1">
                  <span className={`px-3 py-1 rounded-full text-xs font-bold ${
                    quest.difficulty === 'Fácil' ? 'bg-green-600 text-white' :
                    quest.difficulty === 'Médio' ? 'bg-yellow-600 text-white' :
                    'bg-red-600 text-white'
                  }`}>
                    {quest.difficulty}
                  </span>
                </div>
              </div>
            </div>
            <button
              onClick={onClose}
              className="text-gray-400 hover:text-white transition-colors"
            >
              <X className="w-6 h-6" />
            </button>
          </div>

          {/* Descrição */}
          <div className="mb-6">
            <p className="text-gray-300 leading-relaxed">{quest.description}</p>
          </div>

          {/* Objetivos */}
          <div className="mb-6">
            <h3 className="text-lg font-bold text-white mb-3 flex items-center gap-2">
              <Award className="w-5 h-5 text-yellow-400" />
              Objetivos:
            </h3>
            <ul className="space-y-2">
              {quest.objectives.map((obj: string, idx: number) => (
                <li key={idx} className="flex items-start gap-2 text-gray-300">
                  <span className="text-yellow-400 mt-1">▸</span>
                  <span>{obj}</span>
                </li>
              ))}
            </ul>
          </div>

          {/* Recompensas */}
          <div className="mb-6">
            <h3 className="text-lg font-bold text-white mb-3 flex items-center gap-2">
              <Coins className="w-5 h-5 text-yellow-400" />
              Recompensas:
            </h3>
            <div className="grid grid-cols-3 gap-4">
              <div className="bg-blue-900/50 border border-blue-600 rounded-lg p-3 text-center">
                <div className="text-2xl font-bold text-blue-400">{quest.rewards.xp}</div>
                <div className="text-xs text-gray-400">XP</div>
              </div>
              <div className="bg-yellow-900/50 border border-yellow-600 rounded-lg p-3 text-center">
                <div className="text-2xl font-bold text-yellow-400">{quest.rewards.coins}</div>
                <div className="text-xs text-gray-400">Moedas</div>
              </div>
              <div className="bg-purple-900/50 border border-purple-600 rounded-lg p-3 text-center">
                <div className="text-sm font-bold text-purple-400">{quest.rewards.item}</div>
                <div className="text-xs text-gray-400">Item</div>
              </div>
            </div>
          </div>

          {/* Botões */}
          <div className="flex gap-3">
            <Button
              onClick={onClose}
              variant="outline"
              className="flex-1 border-gray-600 text-gray-300 hover:bg-gray-800"
            >
              Recusar
            </Button>
            <Button
              onClick={handleAccept}
              className="flex-1 bg-gradient-to-r from-yellow-600 to-orange-600 hover:from-yellow-700 hover:to-orange-700 text-white font-bold"
            >
              Aceitar Missão
            </Button>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div 
      className="bg-black/50 backdrop-blur-sm w-full h-full flex items-end justify-center p-4"
      onClick={onClose}
    >
      <div 
        className="bg-gradient-to-br from-slate-800 to-slate-900 border-4 border-yellow-600 rounded-t-2xl p-6 max-w-3xl w-full shadow-2xl mb-0"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Header com avatar do NPC */}
        <div className="flex items-start gap-4 mb-4">
          <div className="w-20 h-20 bg-yellow-600 rounded-full flex items-center justify-center text-4xl">
            {npc.npcId === 'dra-sofia' ? '👩‍🏫' :
             npc.npcId === 'einstein' ? '👨‍🔬' :
             npc.npcId === 'sensei-ninja' ? '🥷' : '🧙'}
          </div>
          <div className="flex-1">
            <h3 className="text-2xl font-bold text-yellow-400 mb-1">{npc.npcName}</h3>
            <div className="bg-slate-700/50 rounded-lg p-4 relative">
              <p className="text-gray-200 leading-relaxed">{dialogs[dialogStep]}</p>
              
              {/* Indicador de mais diálogos */}
              {dialogStep < dialogs.length - 1 && (
                <div className="absolute bottom-2 right-2 text-yellow-400 animate-bounce">
                  ▼
                </div>
              )}
            </div>
          </div>
        </div>

        {/* Botões */}
        <div className="flex justify-end gap-3">
          <Button
            onClick={onClose}
            variant="outline"
            className="border-gray-600 text-gray-300 hover:bg-gray-800"
          >
            Sair
          </Button>
          <Button
            onClick={handleNext}
            className="bg-gradient-to-r from-yellow-600 to-orange-600 hover:from-yellow-700 hover:to-orange-700 text-white font-bold"
          >
            {dialogStep < dialogs.length - 1 ? 'Continuar' : 
             npc.hasQuest ? 'Ver Missão' : 'Entendi'}
          </Button>
        </div>

        {/* Dica */}
        <div className="mt-4 text-center text-xs text-gray-500">
          Pressione ENTER ou clique fora para fechar
        </div>
      </div>
    </div>
  );
}
