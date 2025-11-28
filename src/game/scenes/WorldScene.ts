/**
 * 🌍 CENA PRINCIPAL DO MUNDO
 * Integração Phaser + Colyseus
 */

import Phaser from 'phaser';
import { Client, Room } from 'colyseus.js';

export class WorldScene extends Phaser.Scene {
  private client!: Client;
  private room!: Room;
  private player!: Phaser.Physics.Arcade.Sprite;
  private playerText!: Phaser.GameObjects.Text;
  private otherPlayers: Map<string, Phaser.Physics.Arcade.Sprite> = new Map();
  private otherPlayerTexts: Map<string, Phaser.GameObjects.Text> = new Map();
  private npcs: Map<string, Phaser.GameObjects.Sprite> = new Map();
  private npcLabels: Map<string, Phaser.GameObjects.Text> = new Map();
  private npcQuests: Map<string, Phaser.GameObjects.Image> = new Map();
  private cursors!: Phaser.Types.Input.Keyboard.CursorKeys;
  private interactKey!: Phaser.Input.Keyboard.Key;
  private chatKey!: Phaser.Input.Keyboard.Key;
  private currentUserId: string = '';
  private currentUserName: string = '';
  private currentUserAvatar: string = '';
  private currentUserLevel: number = 1;

  constructor() {
    super({ key: 'WorldScene' });
  }

  init(data: any) {
    this.currentUserId = data.userId || 'player_' + Date.now();
    this.currentUserName = data.userName || 'Concurseiro';
    this.currentUserAvatar = data.userAvatar || 'ninja-1';
    this.currentUserLevel = data.userLevel || 1;
  }

  preload() {
    // Carregar assets
    this.load.image('tiles', '/assets/tilesets/medieval-tileset.png');
    this.load.tilemapTiledJSON('world-map', '/assets/maps/world-map.json');
    
    // Sprites de avatares (8 direções)
    this.load.spritesheet('ninja-1', '/assets/characters/ninja-1.png', {
      frameWidth: 32,
      frameHeight: 48
    });
    
    // NPCs
    this.load.spritesheet('npc-professora', '/assets/npcs/professora.png', {
      frameWidth: 32,
      frameHeight: 48
    });
    this.load.spritesheet('npc-einstein', '/assets/npcs/einstein.png', {
      frameWidth: 32,
      frameHeight: 48
    });
    this.load.spritesheet('npc-sensei', '/assets/npcs/sensei.png', {
      frameWidth: 32,
      frameHeight: 48
    });
    
    // UI
    this.load.image('quest-icon', '/assets/ui/quest-icon.png');
    this.load.image('portal', '/assets/objects/portal.png');
  }

  async create() {
    // Criar mapa
    this.createMap();
    
    // Conectar ao Colyseus
    await this.connectToServer();
    
    // Criar jogador local
    this.createLocalPlayer();
    
    // Criar NPCs
    this.createNPCs();
    
    // Configurar controles
    this.setupControls();
    
    // Configurar câmera
    this.setupCamera();
    
    // Listeners do servidor
    this.setupServerListeners();
  }

  createMap() {
    const map = this.make.tilemap({ key: 'world-map' });
    const tileset = map.addTilesetImage('medieval', 'tiles');
    
    // Layers
    const groundLayer = map.createLayer('Ground', tileset!, 0, 0);
    const decorLayer = map.createLayer('Decoration', tileset!, 0, 0);
    const collisionLayer = map.createLayer('Collision', tileset!, 0, 0);
    
    // Configurar colisões
    collisionLayer?.setCollisionByProperty({ collides: true });
    
    // Bounds do mundo
    this.physics.world.setBounds(0, 0, map.widthInPixels, map.heightInPixels);
  }

  async connectToServer() {
    try {
      this.client = new Client('ws://localhost:2567');
      
      this.room = await this.client.joinOrCreate('concurseiro_world', {
        userId: this.currentUserId,
        name: this.currentUserName,
        avatar: this.currentUserAvatar,
        level: this.currentUserLevel
      });

      console.log('✅ Conectado ao servidor!', this.room.sessionId);
    } catch (error) {
      console.error('❌ Erro ao conectar:', error);
      // Mostrar mensagem de erro ao usuário
      this.scene.start('ErrorScene', { error: 'Não foi possível conectar ao servidor' });
    }
  }

  createLocalPlayer() {
    // Criar sprite do jogador
    this.player = this.physics.add.sprite(400, 300, this.currentUserAvatar, 0);
    this.player.setCollideWorldBounds(true);
    this.player.setDepth(10);
    
    // Nome do jogador
    this.playerText = this.add.text(0, 0, this.currentUserName, {
      fontSize: '12px',
      color: '#ffffff',
      backgroundColor: '#000000',
      padding: { x: 4, y: 2 }
    }).setOrigin(0.5, 1).setDepth(11);

    // Criar animações
    this.createAnimations(this.currentUserAvatar);
  }

  createAnimations(spriteKey: string) {
    const directions = ['down', 'left', 'right', 'up'];
    const frames = {
      down: [0, 1, 2, 1],
      left: [3, 4, 5, 4],
      right: [6, 7, 8, 7],
      up: [9, 10, 11, 10]
    };

    directions.forEach(dir => {
      this.anims.create({
        key: `${spriteKey}-walk-${dir}`,
        frames: this.anims.generateFrameNumbers(spriteKey, { frames: frames[dir as keyof typeof frames] }),
        frameRate: 8,
        repeat: -1
      });

      this.anims.create({
        key: `${spriteKey}-idle-${dir}`,
        frames: [{ key: spriteKey, frame: frames[dir as keyof typeof frames][0] }],
        frameRate: 1
      });
    });
  }

  createNPCs() {
    // NPCs serão criados quando recebermos do servidor
    this.room.state.npcs.onAdd((npc, key) => {
      const npcSprite = this.add.sprite(npc.x, npc.y, npc.sprite, 0);
      npcSprite.setDepth(5);
      this.npcs.set(key, npcSprite);

      // Nome do NPC
      const label = this.add.text(npc.x, npc.y - 30, npc.name, {
        fontSize: '12px',
        color: '#ffff00',
        backgroundColor: '#000000',
        padding: { x: 4, y: 2 }
      }).setOrigin(0.5).setDepth(6);
      this.npcLabels.set(key, label);

      // Ícone de quest
      if (npc.hasQuest) {
        const questIcon = this.add.image(npc.x, npc.y - 50, 'quest-icon');
        questIcon.setScale(0.5).setDepth(7);
        this.npcQuests.set(key, questIcon);
      }

      // Listener de mudanças no NPC
      npc.onChange(() => {
        npcSprite.setPosition(npc.x, npc.y);
        label.setPosition(npc.x, npc.y - 30);
        
        if (this.npcQuests.has(key)) {
          this.npcQuests.get(key)!.setPosition(npc.x, npc.y - 50);
        }
      });
    });
  }

  setupControls() {
    this.cursors = this.input.keyboard!.createCursorKeys();
    this.interactKey = this.input.keyboard!.addKey('E');
    this.chatKey = this.input.keyboard!.addKey('ENTER');

    // Listener de tecla E
    this.interactKey.on('down', () => {
      this.checkNPCInteraction();
    });

    // Listener de tecla Enter (chat)
    this.chatKey.on('down', () => {
      this.events.emit('open-chat');
    });
  }

  setupCamera() {
    this.cameras.main.startFollow(this.player, true, 0.1, 0.1);
    this.cameras.main.setZoom(1.5);
  }

  setupServerListeners() {
    // Outros jogadores
    this.room.state.players.onAdd((player, sessionId) => {
      if (sessionId === this.room.sessionId) {
        return; // Ignorar o próprio jogador
      }

      // Criar sprite do outro jogador
      const otherPlayer = this.add.sprite(player.x, player.y, player.avatar, 0);
      otherPlayer.setDepth(9);
      this.otherPlayers.set(sessionId, otherPlayer as any);

      // Nome do jogador
      const text = this.add.text(0, 0, player.name, {
        fontSize: '12px',
        color: '#00ff00',
        backgroundColor: '#000000',
        padding: { x: 4, y: 2 }
      }).setOrigin(0.5, 1).setDepth(10);
      this.otherPlayerTexts.set(sessionId, text);

      // Listener de mudanças
      player.onChange(() => {
        otherPlayer.setPosition(player.x, player.y);
        text.setPosition(player.x, player.y - 50);

        // Animação
        if (player.moving) {
          otherPlayer.anims.play(`${player.avatar}-walk-${player.direction}`, true);
        } else {
          otherPlayer.anims.play(`${player.avatar}-idle-${player.direction}`, true);
        }
      });
    });

    this.room.state.players.onRemove((player, sessionId) => {
      const sprite = this.otherPlayers.get(sessionId);
      const text = this.otherPlayerTexts.get(sessionId);
      
      sprite?.destroy();
      text?.destroy();
      
      this.otherPlayers.delete(sessionId);
      this.otherPlayerTexts.delete(sessionId);
    });

    // Mensagens do servidor
    this.room.onMessage('player-joined', (data) => {
      console.log(`${data.playerName} entrou no mundo!`);
    });

    this.room.onMessage('player-left', (data) => {
      console.log(`${data.playerName} saiu do mundo!`);
    });

    this.room.onMessage('new-chat-message', (data) => {
      this.events.emit('new-chat-message', data);
    });

    this.room.onMessage('player-level-up', (data) => {
      this.events.emit('show-notification', {
        message: `${data.playerName} subiu para o nível ${data.newLevel}!`,
        type: 'success'
      });
    });

    this.room.onMessage('npc-dialog', (data) => {
      this.events.emit('open-npc-dialog', data);
    });
  }

  checkNPCInteraction() {
    let closestNPC: any = null;
    let closestDistance = Infinity;

    this.room.state.npcs.forEach((npc, key) => {
      const distance = Phaser.Math.Distance.Between(
        this.player.x,
        this.player.y,
        npc.x,
        npc.y
      );

      if (distance < 80 && distance < closestDistance) {
        closestNPC = { npc, key };
        closestDistance = distance;
      }
    });

    if (closestNPC) {
      this.room.send('start-dialog', { npcId: closestNPC.key });
    }
  }

  update() {
    if (!this.player || !this.room) return;

    const speed = 160;
    let moving = false;
    let direction = 'down';

    // Movimento
    if (this.cursors.left.isDown) {
      this.player.setVelocityX(-speed);
      this.player.setVelocityY(0);
      direction = 'left';
      moving = true;
    } else if (this.cursors.right.isDown) {
      this.player.setVelocityX(speed);
      this.player.setVelocityY(0);
      direction = 'right';
      moving = true;
    } else if (this.cursors.up.isDown) {
      this.player.setVelocityX(0);
      this.player.setVelocityY(-speed);
      direction = 'up';
      moving = true;
    } else if (this.cursors.down.isDown) {
      this.player.setVelocityX(0);
      this.player.setVelocityY(speed);
      direction = 'down';
      moving = true;
    } else {
      this.player.setVelocity(0);
    }

    // Animação
    if (moving) {
      this.player.anims.play(`${this.currentUserAvatar}-walk-${direction}`, true);
    } else {
      this.player.anims.play(`${this.currentUserAvatar}-idle-${direction}`, true);
    }

    // Enviar posição para servidor (throttle)
    if (this.game.getFrame() % 3 === 0) {
      this.room.send('move', {
        x: this.player.x,
        y: this.player.y,
        direction,
        moving
      });
    }

    // Atualizar posição do texto do jogador
    this.playerText.setPosition(this.player.x, this.player.y - 50);

    // Mostrar prompt de interação próximo a NPCs
    this.updateInteractionPrompts();
  }

  updateInteractionPrompts() {
    this.room.state.npcs.forEach((npc, key) => {
      const distance = Phaser.Math.Distance.Between(
        this.player.x,
        this.player.y,
        npc.x,
        npc.y
      );

      const label = this.npcLabels.get(key);
      if (label) {
        if (distance < 80) {
          label.setColor('#ffff00');
          // Adicionar texto "Pressione E"
          if (!label.text.includes('[E]')) {
            label.setText(`${npc.name} [E]`);
          }
        } else {
          label.setColor('#ffffff');
          label.setText(npc.name);
        }
      }
    });
  }

  shutdown() {
    if (this.room) {
      this.room.leave();
    }
  }
}
