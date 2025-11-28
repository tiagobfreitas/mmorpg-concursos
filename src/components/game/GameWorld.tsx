/**
 * 🎮 COMPONENTE PRINCIPAL DO JOGO
 * Integração React + Phaser
 */

import { useEffect, useRef, useState } from 'react';
import Phaser from 'phaser';
import { WorldScene } from '../../game/scenes/WorldScene';
import { useApp } from '../../context/AppContext';
import NPCDialog from './NPCDialog';
import GameHUD from './GameHUD';
import ChatBox from './ChatBox';
import QuestTracker from './QuestTracker';
import Notification from './Notification';

export default function GameWorld() {
  const gameRef = useRef<Phaser.Game | null>(null);
  const { user } = useApp();
  
  // Estados da UI
  const [npcDialog, setNpcDialog] = useState<any>(null);
  const [chatOpen, setChatOpen] = useState(false);
  const [currentQuest, setCurrentQuest] = useState<any>(null);
  const [notification, setNotification] = useState<any>(null);
  const [players, setPlayers] = useState<number>(1);

  useEffect(() => {
    if (!user) return;

    const config: Phaser.Types.Core.GameConfig = {
      type: Phaser.AUTO,
      width: 1280,
      height: 720,
      parent: 'game-container',
      backgroundColor: '#2d2d2d',
      physics: {
        default: 'arcade',
        arcade: {
          gravity: { y: 0 },
          debug: false
        }
      },
      scene: [WorldScene],
      scale: {
        mode: Phaser.Scale.FIT,
        autoCenter: Phaser.Scale.CENTER_BOTH
      }
    };

    gameRef.current = new Phaser.Game(config);

    // Passar dados do usuário para o jogo
    const scene = gameRef.current.scene.scenes[0] as WorldScene;
    scene.scene.start('WorldScene', {
      userId: user.id,
      userName: user.nome,
      userAvatar: user.avatar || 'ninja-1',
      userLevel: user.level || 1
    });

    // Escutar eventos do Phaser
    scene.events.on('open-npc-dialog', (data: any) => {
      setNpcDialog(data);
    });

    scene.events.on('open-chat', () => {
      setChatOpen(true);
    });

    scene.events.on('quest-started', (data: any) => {
      setCurrentQuest(data);
    });

    scene.events.on('quest-completed', (data: any) => {
      setCurrentQuest(null);
      setNotification({
        message: `Quest completa! +${data.xpGained} XP, +${data.coinsGained} moedas`,
        type: 'success'
      });
    });

    scene.events.on('show-notification', (data: any) => {
      setNotification(data);
    });

    scene.events.on('new-chat-message', (data: any) => {
      // Atualizar chat
      console.log('Nova mensagem:', data);
    });

    return () => {
      gameRef.current?.destroy(true);
    };
  }, [user]);

  const handleAcceptQuest = (questId: string, questName: string) => {
    const scene = gameRef.current?.scene.scenes[0] as WorldScene;
    if (scene && scene.room) {
      scene.room.send('accept-quest', { questId, questName });
      setCurrentQuest({ questId, questName, progress: 0 });
      setNpcDialog(null);
    }
  };

  const handleSendChat = (message: string) => {
    const scene = gameRef.current?.scene.scenes[0] as WorldScene;
    if (scene && scene.room) {
      scene.room.send('chat', { message });
    }
  };

  return (
    <div className="relative w-full h-screen bg-slate-900 overflow-hidden">
      {/* Canvas do Phaser */}
      <div id="game-container" className="w-full h-full" />

      {/* UI Overlay React */}
      <div className="absolute inset-0 pointer-events-none">
        {/* Container com pointer-events-auto nos elementos interativos */}
        
        {/* HUD permanente - topo */}
        <div className="pointer-events-auto">
          <GameHUD
            user={user}
            players={players}
            onOpenMap={() => console.log('Abrir mapa')}
            onOpenInventory={() => console.log('Abrir inventário')}
          />
        </div>

        {/* Quest Tracker - lado direito */}
        {currentQuest && (
          <div className="absolute top-20 right-4 pointer-events-auto">
            <QuestTracker quest={currentQuest} />
          </div>
        )}

        {/* Chat - canto inferior esquerdo */}
        {chatOpen && (
          <div className="absolute bottom-4 left-4 pointer-events-auto">
            <ChatBox
              onClose={() => setChatOpen(false)}
              onSendMessage={handleSendChat}
            />
          </div>
        )}

        {/* Diálogo NPC - centro */}
        {npcDialog && (
          <div className="absolute inset-0 flex items-center justify-center pointer-events-auto">
            <NPCDialog
              npc={npcDialog}
              onClose={() => setNpcDialog(null)}
              onAcceptQuest={handleAcceptQuest}
            />
          </div>
        )}

        {/* Notificações - topo centro */}
        {notification && (
          <div className="absolute top-20 left-1/2 -translate-x-1/2 pointer-events-auto">
            <Notification
              message={notification.message}
              type={notification.type}
              onClose={() => setNotification(null)}
            />
          </div>
        )}

        {/* Controles - canto inferior direito */}
        <div className="absolute bottom-4 right-4 pointer-events-auto">
          <div className="bg-black/70 backdrop-blur-sm rounded-xl p-3 text-white text-sm space-y-1">
            <div>⬆️⬇️⬅️➡️ Mover</div>
            <div>E - Interagir</div>
            <div>ENTER - Chat</div>
            <div>ESC - Menu</div>
          </div>
        </div>
      </div>
    </div>
  );
}
