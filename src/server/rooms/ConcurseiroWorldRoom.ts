/**
 * 🌍 SALA PRINCIPAL DO MUNDO
 * Hub central onde jogadores se encontram, interagem e iniciam quests
 */

import { Room, Client } from 'colyseus';
import { Schema, MapSchema, ArraySchema, type } from '@colyseus/schema';

// Schema do Jogador
export class Player extends Schema {
  @type("string") id: string = "";
  @type("string") sessionId: string = "";
  @type("string") name: string = "Concurseiro";
  @type("number") x: number = 400;
  @type("number") y: number = 300;
  @type("string") avatar: string = "ninja-1";
  @type("string") direction: string = "down";
  @type("boolean") moving: boolean = false;
  @type("number") level: number = 1;
  @type("number") xp: number = 0;
  @type("number") coins: number = 100;
  @type("string") currentQuest: string = "";
  @type("number") questProgress: number = 0;
  @type("boolean") inDialog: boolean = false;
}

// Schema de NPC
export class NPC extends Schema {
  @type("string") id: string = "";
  @type("string") name: string = "";
  @type("number") x: number = 0;
  @type("number") y: number = 0;
  @type("string") sprite: string = "";
  @type("string") questId: string = "";
  @type("boolean") hasQuest: boolean = false;
  @type("number") nearbyPlayersCount: number = 0;
}

// Schema de Mensagem de Chat
export class ChatMessage extends Schema {
  @type("string") playerId: string = "";
  @type("string") playerName: string = "";
  @type("string") message: string = "";
  @type("number") timestamp: number = Date.now();
}

// Estado do Mundo
export class WorldState extends Schema {
  @type({ map: Player }) players = new MapSchema<Player>();
  @type({ map: NPC }) npcs = new MapSchema<NPC>();
  @type([ChatMessage]) chatMessages = new ArraySchema<ChatMessage>();
  @type("number") serverTime: number = 0;
  @type("number") dayNightCycle: number = 0; // 0-24
}

export class ConcurseiroWorldRoom extends Room<WorldState> {
  maxClients = 50;
  private updateInterval: any;

  onCreate(options: any) {
    this.setState(new WorldState());

    // Criar NPCs do mundo
    this.createNPCs();

    // Atualizar estado a cada 100ms
    this.updateInterval = this.setSimulationInterval((deltaTime) => {
      this.state.serverTime += deltaTime;
      
      // Ciclo dia/noite (24 horas = 24 minutos real)
      this.state.dayNightCycle = (this.state.serverTime / 60000) % 24;

      // Verificar proximidade de jogadores com NPCs
      this.checkNPCProximity();
    }, 100);

    // Handlers de mensagens
    this.setupMessageHandlers();

    console.log("🌍 Mundo Concurseiro criado!");
  }

  createNPCs() {
    const npcs = [
      {
        id: 'dra-sofia',
        name: 'Dra. Sofia',
        x: 500,
        y: 400,
        sprite: 'npc-professora',
        questId: 'portugues-crase-master',
        hasQuest: true
      },
      {
        id: 'einstein',
        name: 'Albert Einstein',
        x: 700,
        y: 300,
        sprite: 'npc-einstein',
        questId: 'fisica-relatividade',
        hasQuest: true
      },
      {
        id: 'sensei-ninja',
        name: 'Sensei Ninja',
        x: 600,
        y: 500,
        sprite: 'npc-sensei',
        questId: 'tecnicas-estudo',
        hasQuest: true
      },
      {
        id: 'mercador',
        name: 'Mercador',
        x: 300,
        y: 350,
        sprite: 'npc-mercador',
        questId: '',
        hasQuest: false
      }
    ];

    npcs.forEach(npcData => {
      const npc = new NPC();
      Object.assign(npc, npcData);
      this.state.npcs.set(npc.id, npc);
    });
  }

  setupMessageHandlers() {
    // Movimento do jogador
    this.onMessage("move", (client, data) => {
      const player = this.state.players.get(client.sessionId);
      if (player && !player.inDialog) {
        player.x = Math.max(0, Math.min(1600, data.x));
        player.y = Math.max(0, Math.min(1200, data.y));
        player.direction = data.direction || "down";
        player.moving = data.moving || false;
      }
    });

    // Chat
    this.onMessage("chat", (client, data) => {
      const player = this.state.players.get(client.sessionId);
      if (player && data.message && data.message.length <= 200) {
        const chatMsg = new ChatMessage();
        chatMsg.playerId = player.id;
        chatMsg.playerName = player.name;
        chatMsg.message = data.message;
        chatMsg.timestamp = Date.now();

        this.state.chatMessages.push(chatMsg);

        // Manter apenas últimas 50 mensagens
        if (this.state.chatMessages.length > 50) {
          this.state.chatMessages.shift();
        }

        // Broadcast para todos
        this.broadcast("new-chat-message", {
          playerName: player.name,
          message: data.message
        });
      }
    });

    // Iniciar diálogo com NPC
    this.onMessage("start-dialog", (client, data) => {
      const player = this.state.players.get(client.sessionId);
      if (player) {
        player.inDialog = true;
        
        // Enviar dados do NPC de volta
        const npc = this.state.npcs.get(data.npcId);
        if (npc) {
          client.send("npc-dialog", {
            npcId: npc.id,
            npcName: npc.name,
            questId: npc.questId,
            hasQuest: npc.hasQuest
          });
        }
      }
    });

    // Fechar diálogo
    this.onMessage("close-dialog", (client) => {
      const player = this.state.players.get(client.sessionId);
      if (player) {
        player.inDialog = false;
      }
    });

    // Aceitar quest
    this.onMessage("accept-quest", (client, data) => {
      const player = this.state.players.get(client.sessionId);
      if (player) {
        player.currentQuest = data.questId;
        player.questProgress = 0;
        player.inDialog = false;

        // Broadcast para outros jogadores
        this.broadcast("player-accepted-quest", {
          playerId: player.id,
          playerName: player.name,
          questName: data.questName
        }, { except: client });
      }
    });

    // Completar quest
    this.onMessage("complete-quest", (client, data) => {
      const player = this.state.players.get(client.sessionId);
      if (player) {
        // Dar recompensas
        player.xp += data.xpReward || 0;
        player.coins += data.coinReward || 0;
        player.currentQuest = "";
        player.questProgress = 0;

        // Verificar level up
        const xpNeeded = player.level * 1000;
        if (player.xp >= xpNeeded) {
          player.level++;
          player.xp = player.xp - xpNeeded;

          // Notificar level up
          client.send("level-up", { newLevel: player.level });
          
          this.broadcast("player-level-up", {
            playerId: player.id,
            playerName: player.name,
            newLevel: player.level
          });
        }

        // Confirmar conclusão
        client.send("quest-completed", {
          xpGained: data.xpReward,
          coinsGained: data.coinReward
        });
      }
    });

    // Emote
    this.onMessage("emote", (client, data) => {
      const player = this.state.players.get(client.sessionId);
      if (player) {
        this.broadcast("player-emote", {
          playerId: player.id,
          emote: data.emote
        });
      }
    });
  }

  checkNPCProximity() {
    const proximityRange = 80;

    this.state.npcs.forEach(npc => {
      let nearbyCount = 0;

      this.state.players.forEach(player => {
        const distance = Math.sqrt(
          Math.pow(player.x - npc.x, 2) + Math.pow(player.y - npc.y, 2)
        );

        if (distance < proximityRange) {
          nearbyCount++;
        }
      });

      npc.nearbyPlayersCount = nearbyCount;
    });
  }

  onJoin(client: Client, options: any) {
    console.log(`✅ ${options.name} entrou no mundo!`);

    const player = new Player();
    player.id = options.userId || client.sessionId;
    player.sessionId = client.sessionId;
    player.name = options.name || "Concurseiro";
    player.avatar = options.avatar || "ninja-1";
    player.level = options.level || 1;
    player.xp = options.xp || 0;
    player.coins = options.coins || 100;
    
    // Posição inicial aleatória próxima ao centro
    player.x = 400 + Math.random() * 200 - 100;
    player.y = 300 + Math.random() * 200 - 100;

    this.state.players.set(client.sessionId, player);

    // Notificar outros jogadores
    this.broadcast("player-joined", {
      playerId: player.id,
      playerName: player.name,
      level: player.level
    }, { except: client });

    // Enviar estado inicial ao jogador
    client.send("world-joined", {
      playerId: player.id,
      totalPlayers: this.state.players.size
    });
  }

  onLeave(client: Client, consented: boolean) {
    const player = this.state.players.get(client.sessionId);
    
    if (player) {
      console.log(`❌ ${player.name} saiu do mundo!`);

      // Notificar outros jogadores
      this.broadcast("player-left", {
        playerId: player.id,
        playerName: player.name
      });
    }

    this.state.players.delete(client.sessionId);
  }

  onDispose() {
    console.log("🗑️ Mundo Concurseiro descartado");
    if (this.updateInterval) {
      clearInterval(this.updateInterval);
    }
  }
}
