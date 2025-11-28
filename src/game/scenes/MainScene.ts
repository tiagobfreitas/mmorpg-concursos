/**
 * 🌍 CENA PRINCIPAL - METAVERSO NINJA
 * 
 * Mundo aberto com todas as portas interativas
 */

import Phaser from 'phaser';
import { PortasManager } from '../managers/PortasManager';
import { edificiosEducacionais } from '../../data/edificiosEducacionais';

export class MainScene extends Phaser.Scene {
  private jogador!: Phaser.Physics.Arcade.Sprite;
  private portasManager!: PortasManager;
  private controles!: {
    cima: Phaser.Input.Keyboard.Key;
    baixo: Phaser.Input.Keyboard.Key;
    esquerda: Phaser.Input.Keyboard.Key;
    direita: Phaser.Input.Keyboard.Key;
  };
  private velocidade: number = 200;

  constructor() {
    super({ key: 'MainScene' });
  }

  preload() {
    // NÃO carregar assets por enquanto
    // Vamos usar formas geométricas ao invés de sprites
    
    // Quando tiver os assets reais, descomente:
    // this.load.image('mapa-fundo', '/maps/cidade-ninja-fundo.jpg');
    // this.load.spritesheet('jogador-mochila', '/sprites/jogador-mochila.png', {
    //   frameWidth: 64,
    //   frameHeight: 96
    // });
    // this.load.image('particle', '/particles/spark.png');
  }

  create() {
    // FUNDO
    this.criarMapa();

    // CRIAR JOGADOR COM MOCHILA
    this.criarJogador();

    // CRIAR TODAS AS PORTAS
    this.portasManager = new PortasManager(this, this.jogador);

    // CRIAR NPCs VAGANTES
    this.criarNPCs();

    // CONTROLES
    this.configurarControles();

    // UI
    this.criarInterface();

    // CÂMERA
    this.configurarCamera();

    // MÚSICA DE FUNDO
    // this.sound.play('music-main', { loop: true, volume: 0.3 });
  }

  private criarMapa() {
    // Fundo gradiente azul céu
    const bg = this.add.rectangle(0, 0, 4000, 3000, 0x87ceeb);
    bg.setOrigin(0);

    // Chão de grama
    const chao = this.add.rectangle(0, 0, 4000, 3000, 0x90ee90, 0.3);
    chao.setOrigin(0);

    // Grid de ruas
    for (let x = 0; x < 4000; x += 400) {
      const rua = this.add.rectangle(x, 0, 50, 3000, 0x808080, 0.5);
      rua.setOrigin(0);
    }

    for (let y = 0; y < 3000; y += 400) {
      const rua = this.add.rectangle(0, y, 4000, 50, 0x808080, 0.5);
      rua.setOrigin(0);
    }

    // Título da cidade
    const titulo = this.add.text(2000, 50, '🏙️ CIDADE NINJA EDUCACIONAL', {
      fontSize: '48px',
      color: '#ffd700',
      fontStyle: 'bold',
      backgroundColor: '#000',
      padding: { x: 30, y: 15 }
    }).setOrigin(0.5);
    titulo.setScrollFactor(0); // Fixo na tela

    // Áreas demarcadas
    this.criarAreasEspeciais();
  }

  private criarAreasEspeciais() {
    // ÁREA EDUCACIONAL
    const areaEducacional = this.add.rectangle(1400, 400, 800, 600, 0x4169e1, 0.1);
    areaEducacional.setStrokeStyle(3, 0x4169e1, 0.5);
    
    const labelEdu = this.add.text(1400, 300, '📚 ÁREA EDUCACIONAL', {
      fontSize: '24px',
      color: '#4169e1',
      fontStyle: 'bold'
    }).setOrigin(0.5);

    // ÁREA COMERCIAL
    const areaComercial = this.add.rectangle(600, 800, 1000, 600, 0x32cd32, 0.1);
    areaComercial.setStrokeStyle(3, 0x32cd32, 0.5);
    
    const labelCom = this.add.text(600, 700, '🏪 ÁREA COMERCIAL', {
      fontSize: '24px',
      color: '#32cd32',
      fontStyle: 'bold'
    }).setOrigin(0.5);

    // ÁREA DE SEGURANÇA
    const areaSeguranca = this.add.rectangle(600, 200, 800, 400, 0xff4500, 0.1);
    areaSeguranca.setStrokeStyle(3, 0xff4500, 0.5);
    
    const labelSeg = this.add.text(600, 100, '👮 ÁREA DE SEGURANÇA', {
      fontSize: '24px',
      color: '#ff4500',
      fontStyle: 'bold'
    }).setOrigin(0.5);

    // ÁREA RESIDENCIAL
    const areaResidencial = this.add.rectangle(200, 200, 400, 400, 0xffb6c1, 0.1);
    areaResidencial.setStrokeStyle(3, 0xffb6c1, 0.5);
    
    const labelRes = this.add.text(200, 100, '🏠 ÁREA RESIDENCIAL', {
      fontSize: '24px',
      color: '#ffb6c1',
      fontStyle: 'bold'
    }).setOrigin(0.5);
  }

  private criarJogador() {
    // Criar jogador usando formas geométricas (sem sprites por enquanto)
    const container = this.add.container(200, 300);
    
    // Corpo (círculo azul)
    const corpo = this.add.circle(0, 0, 20, 0x3b82f6);
    container.add(corpo);
    
    // Mochila (retângulo vermelho atrás)
    const mochila = this.add.rectangle(-15, 0, 12, 30, 0xef4444);
    container.add(mochila);
    mochila.setDepth(-1);
    
    // Cabeça (círculo amarelo)
    const cabeca = this.add.circle(0, -25, 10, 0xfbbf24);
    container.add(cabeca);
    
    // Adicionar física ao container
    this.physics.add.existing(container);
    (container.body as Phaser.Physics.Arcade.Body).setCollideWorldBounds(true);
    
    // Guardar referência
    this.jogador = container as any;
    this.jogador.setDepth(100);

    // Nome do jogador acima da cabeça
    const nomeJogador = this.add.text(0, -60, 'Você 🎒', {
      fontSize: '16px',
      color: '#fff',
      backgroundColor: '#6366f1',
      padding: { x: 8, y: 4 }
    }).setOrigin(0.5);

    // Atualizar posição do nome
    this.events.on('update', () => {
      nomeJogador.setPosition(this.jogador.x, this.jogador.y - 60);
    });
  }

  private criarNPCs() {
    // Criar NPCs usando formas geométricas simples
    edificiosEducacionais.forEach(edificio => {
      if (!edificio.npc) return;
      
      // Criar NPC como círculo colorido
      const npc = this.add.circle(
        edificio.posicao.x - 50,
        edificio.posicao.y,
        15,
        0xff6b6b
      );
      
      // Nome do NPC
      const nomeNPC = this.add.text(
        edificio.posicao.x - 50,
        edificio.posicao.y - 30,
        edificio.npc.nome,
        {
          fontSize: '12px',
          color: '#fff',
          backgroundColor: '#000',
          padding: { x: 5, y: 2 }
        }
      ).setOrigin(0.5);
      
      // Animação simples de idle (pulsar)
      this.tweens.add({
        targets: npc,
        scaleX: 1.1,
        scaleY: 1.1,
        duration: 1000,
        yoyo: true,
        repeat: -1,
        ease: 'Sine.easeInOut'
      });
    });
  }

  private configurarControles() {
    this.controles = {
      cima: this.input.keyboard!.addKey('UP'),
      baixo: this.input.keyboard!.addKey('DOWN'),
      esquerda: this.input.keyboard!.addKey('LEFT'),
      direita: this.input.keyboard!.addKey('RIGHT')
    };
  }

  private configurarCamera() {
    this.cameras.main.startFollow(this.jogador, true, 0.1, 0.1);
    this.cameras.main.setBounds(0, 0, 4000, 3000);
    this.cameras.main.setZoom(1);
  }

  private criarInterface() {
    // Painel de status fixo no topo
    const painelStatus = this.add.container(400, 20);
    painelStatus.setScrollFactor(0);
    painelStatus.setDepth(1000);

    const bgPainel = this.add.rectangle(0, 0, 780, 60, 0x1e293b, 0.9);
    bgPainel.setStrokeStyle(2, 0xffd700);

    const textoXP = this.add.text(-370, 0, '⭐ XP: 1250', {
      fontSize: '20px',
      color: '#fbbf24'
    }).setOrigin(0, 0.5);

    const textoMoedas = this.add.text(-230, 0, '🪙 Moedas: 450', {
      fontSize: '20px',
      color: '#fbbf24'
    }).setOrigin(0, 0.5);

    const textoNivel = this.add.text(-70, 0, '🎖️ Nível: 5', {
      fontSize: '20px',
      color: '#fbbf24'
    }).setOrigin(0, 0.5);

    const textoMissoes = this.add.text(90, 0, '📋 Missões: 12/46', {
      fontSize: '20px',
      color: '#fbbf24'
    }).setOrigin(0, 0.5);

    painelStatus.add([bgPainel, textoXP, textoMoedas, textoNivel, textoMissoes]);

    // Mini-mapa
    this.criarMiniMapa();

    // Instruções
    const instrucoes = this.add.text(400, 700, 
      '🎮 ↑↓←→: Mover | ENTER/ESPAÇO: Abrir porta | E: Alternativa',
      {
        fontSize: '16px',
        color: '#fff',
        backgroundColor: '#000',
        padding: { x: 15, y: 8 }
      }
    ).setOrigin(0.5);
    instrucoes.setScrollFactor(0);
    instrucoes.setDepth(1000);
  }

  private criarMiniMapa() {
    const miniMapa = this.add.container(700, 600);
    miniMapa.setScrollFactor(0);
    miniMapa.setDepth(1000);

    const bgMini = this.add.rectangle(0, 0, 180, 140, 0x000, 0.7);
    bgMini.setStrokeStyle(2, 0xffd700);

    const labelMini = this.add.text(0, -55, '🗺️ MAPA', {
      fontSize: '14px',
      color: '#ffd700'
    }).setOrigin(0.5);

    // Atualizar posição do jogador no mini-mapa
    const pontoJogador = this.add.circle(0, 0, 5, 0x00ff00);

    this.events.on('update', () => {
      // Calcular posição relativa (simplificado)
      const miniX = (this.jogador.x / 4000) * 160 - 80;
      const miniY = (this.jogador.y / 3000) * 120 - 60;
      pontoJogador.setPosition(miniX, miniY);
    });

    miniMapa.add([bgMini, labelMini, pontoJogador]);
  }

  update() {
    this.atualizarMovimentoJogador();
  }

  private atualizarMovimentoJogador() {
    if (!this.jogador || !this.jogador.body) return;

    let velocidadeX = 0;
    let velocidadeY = 0;

    // Detectar teclas pressionadas
    if (this.controles.cima.isDown) {
      velocidadeY = -this.velocidade;
    } else if (this.controles.baixo.isDown) {
      velocidadeY = this.velocidade;
    }

    if (this.controles.esquerda.isDown) {
      velocidadeX = -this.velocidade;
    } else if (this.controles.direita.isDown) {
      velocidadeX = this.velocidade;
    }

    // Normalizar diagonal (para não andar mais rápido)
    if (velocidadeX !== 0 && velocidadeY !== 0) {
      velocidadeX *= 0.7071; // 1/sqrt(2)
      velocidadeY *= 0.7071;
    }

    // Aplicar velocidade ao body do container
    const body = this.jogador.body as Phaser.Physics.Arcade.Body;
    body.setVelocity(velocidadeX, velocidadeY);
  }
}