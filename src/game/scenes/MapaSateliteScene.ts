/**
 * 🛰️ CENA DO MAPA SATÉLITE INTERATIVO
 * 
 * Mapa estilo Google Maps com todos os locais clicáveis
 * Sistema de marcadores por categoria
 * Versão 2.0 - Rio desenhado com linhas segmentadas
 */

import Phaser from 'phaser';
import { todosLocaisMapa, categoriasCores, LocalMapa, CategoriaLocal } from '../../data/coordenadasMapa';

export class MapaSateliteScene extends Phaser.Scene {
  private jogador!: Phaser.GameObjects.Container;
  private controles!: {
    cima: Phaser.Input.Keyboard.Key;
    baixo: Phaser.Input.Keyboard.Key;
    esquerda: Phaser.Input.Keyboard.Key;
    direita: Phaser.Input.Keyboard.Key;
    enter: Phaser.Input.Keyboard.Key;
    espaco: Phaser.Input.Keyboard.Key;
  };
  private velocidade: number = 400;
  private marcadores: Map<string, Phaser.GameObjects.Container> = new Map();
  private localSelecionado: LocalMapa | null = null;
  private painelInfo!: Phaser.GameObjects.Container;
  private filtrosAtivos: Set<CategoriaLocal> = new Set();
  private miniMapa!: Phaser.GameObjects.Container;

  constructor() {
    super({ key: 'MapaSateliteScene' });
  }

  create() {
    // Mundo 2000x2000
    this.physics.world.setBounds(0, 0, 2000, 2000);

    // Criar fundo satélite
    this.criarFundoSatelite();

    // Adicionar grid de coordenadas
    this.criarGridCoordenadas();

    // Criar todos os marcadores
    this.criarMarcadores();

    // Criar jogador
    this.criarJogador();

    // Configurar câmera
    this.configurarCamera();

    // Configurar controles
    this.configurarControles();

    // Criar HUD
    this.criarHUD();

    // Criar painel de informações
    this.criarPainelInfo();

    // Criar mini-mapa
    this.criarMiniMapa();

    // Criar filtros de categoria
    this.criarFiltros();

    // Todos os filtros ativos inicialmente
    Object.keys(categoriasCores).forEach(cat => {
      this.filtrosAtivos.add(cat as CategoriaLocal);
    });
  }

  private criarFundoSatelite() {
    const bg = this.add.graphics();
    
    // ========================================
    // BASE: Grama/Vegetação
    // ========================================
    bg.fillStyle(0x4a7c59, 1);
    bg.fillRect(0, 0, 2000, 2000);

    // ========================================
    // MONTANHAS (parte superior do mapa)
    // ========================================
    const montanhas = [
      // Montanha grande à esquerda
      { x: 200, y: 300, raio: 150, altura: 3 },
      { x: 150, y: 400, raio: 120, altura: 2 },
      { x: 300, y: 350, raio: 100, altura: 2 },
      
      // Cordilheira central superior
      { x: 600, y: 200, raio: 180, altura: 4 },
      { x: 750, y: 250, raio: 160, altura: 3 },
      { x: 900, y: 220, raio: 140, altura: 3 },
      { x: 1050, y: 280, raio: 130, altura: 2 },
      
      // Montanhas à direita
      { x: 1600, y: 350, raio: 170, altura: 3 },
      { x: 1750, y: 400, raio: 140, altura: 2 },
      { x: 1800, y: 250, raio: 110, altura: 2 },
    ];

    montanhas.forEach(montanha => {
      // Sombra da montanha (mais escuro)
      bg.fillStyle(0x2d5016, 0.6);
      bg.fillCircle(montanha.x + 20, montanha.y + 20, montanha.raio);
      
      // Camadas de altitude (degradê de verde escuro para cinza)
      for (let i = montanha.altura; i >= 0; i--) {
        const cores = [0x8b7355, 0x6b634a, 0x5a5a3a, 0x4a6b3a, 0x3a5a2a];
        const raioAtual = montanha.raio * (1 - (i * 0.15));
        bg.fillStyle(cores[i] || 0x4a7c59, 1);
        bg.fillCircle(montanha.x, montanha.y - (i * 10), raioAtual);
      }
      
      // Neve no topo (para montanhas altas)
      if (montanha.altura >= 3) {
        bg.fillStyle(0xf0f0f0, 0.9);
        bg.fillCircle(montanha.x, montanha.y - (montanha.altura * 10), montanha.raio * 0.3);
      }
    });

    // ========================================
    // FLORESTAS E VEGETAÇÃO DENSA
    // ========================================
    const florestas = [
      { x: 100, y: 600, w: 250, h: 200 },
      { x: 1700, y: 600, w: 280, h: 250 },
      { x: 400, y: 1600, w: 300, h: 350 },
      { x: 1500, y: 1700, w: 400, h: 280 },
      { x: 50, y: 1800, w: 200, h: 180 },
    ];

    florestas.forEach(floresta => {
      // Base da floresta (verde escuro)
      bg.fillStyle(0x2d5016, 0.8);
      bg.fillRect(floresta.x, floresta.y, floresta.w, floresta.h);
      
      // Árvores individuais (círculos verdes variados)
      for (let i = 0; i < 20; i++) {
        const arvoreX = floresta.x + Math.random() * floresta.w;
        const arvoreY = floresta.y + Math.random() * floresta.h;
        const arvoreRaio = 15 + Math.random() * 20;
        const tonalidade = Math.random() > 0.5 ? 0x1e4620 : 0x2d5016;
        
        bg.fillStyle(tonalidade, 0.7);
        bg.fillCircle(arvoreX, arvoreY, arvoreRaio);
      }
    });

    // Árvores espalhadas pelo mapa
    for (let i = 0; i < 50; i++) {
      const x = Math.random() * 2000;
      const y = Math.random() * 2000;
      const raio = 10 + Math.random() * 15;
      
      bg.fillStyle(0x3a5a2a, 0.6);
      bg.fillCircle(x, y, raio);
    }

    // ========================================
    // LAGOS E CORPOS D'ÁGUA
    // ========================================
    const lagos = [
      // Lago grande central
      { x: 1200, y: 600, raio: 120 },
      // Lago médio à esquerda
      { x: 250, y: 1000, raio: 80 },
      // Lagoa pequena superior
      { x: 800, y: 500, raio: 60 },
      // Lago à direita
      { x: 1600, y: 1100, raio: 90 },
      // Lagoa inferior
      { x: 600, y: 1800, raio: 70 },
    ];

    lagos.forEach(lago => {
      // Margem (areia/terra)
      bg.fillStyle(0x8b7355, 0.7);
      bg.fillCircle(lago.x, lago.y, lago.raio + 10);
      
      // Água (azul)
      bg.fillStyle(0x2563eb, 0.8);
      bg.fillCircle(lago.x, lago.y, lago.raio);
      
      // Reflexo (azul claro)
      bg.fillStyle(0x60a5fa, 0.5);
      bg.fillCircle(lago.x - 10, lago.y - 10, lago.raio * 0.6);
      
      // Vegetação ao redor
      for (let i = 0; i < 8; i++) {
        const angulo = (Math.PI * 2 * i) / 8;
        const vegX = lago.x + Math.cos(angulo) * (lago.raio + 20);
        const vegY = lago.y + Math.sin(angulo) * (lago.raio + 20);
        
        bg.fillStyle(0x22c55e, 0.6);
        bg.fillCircle(vegX, vegY, 8);
      }
    });

    // ========================================
    // ÁREAS URBANAS
    // ========================================
    const areasUrbanas = [
      { x: 400, y: 800, w: 1200, h: 600 }, // Centro urbano
      { x: 300, y: 1100, w: 400, h: 300 }, // Área residencial
    ];

    areasUrbanas.forEach(area => {
      bg.fillStyle(0x6b7280, 0.7);
      bg.fillRect(area.x, area.y, area.w, area.h);
      
      // Quarteirões (quadrados cinza escuro)
      for (let x = area.x + 50; x < area.x + area.w - 50; x += 120) {
        for (let y = area.y + 50; y < area.y + area.h - 50; y += 120) {
          bg.fillStyle(0x4b5563, 0.8);
          bg.fillRect(x, y, 80, 80);
        }
      }
    });

    // ========================================
    // RUAS PRINCIPAIS (AVENIDAS)
    // ========================================
    bg.lineStyle(12, 0x1f2937, 1);
    
    // Avenida Horizontal Principal (centro)
    bg.lineBetween(0, 1100, 2000, 1100);
    
    // Avenida Vertical Principal (centro)
    bg.lineBetween(1000, 0, 1000, 2000);
    
    // Avenida Diagonal 1
    bg.lineBetween(0, 800, 1600, 1400);
    
    // Avenida Diagonal 2
    bg.lineBetween(400, 800, 1600, 800);

    // ========================================
    // RUAS SECUNDÁRIAS (GRID URBANO)
    // ========================================
    bg.lineStyle(6, 0x374151, 1);
    
    // Ruas horizontais
    for (let y = 800; y <= 1400; y += 100) {
      bg.lineBetween(400, y, 1600, y);
    }
    
    // Ruas verticais
    for (let x = 400; x <= 1600; x += 100) {
      bg.lineBetween(x, 800, x, 1400);
    }

    // ========================================
    // RUAS MENORES (BECOS/VIELAS)
    // ========================================
    bg.lineStyle(3, 0x4b5563, 0.8);
    
    // Ruas residenciais
    for (let x = 300; x <= 700; x += 50) {
      bg.lineBetween(x, 1100, x, 1400);
    }
    for (let y = 1100; y <= 1400; y += 50) {
      bg.lineBetween(300, y, 700, y);
    }

    // ========================================
    // FAIXAS DAS RUAS (linha amarela)
    // ========================================
    bg.lineStyle(2, 0xfbbf24, 0.6);
    
    // Faixas na avenida principal horizontal (linha tracejada manual)
    for (let x = 0; x < 2000; x += 20) {
      bg.lineBetween(x, 1100, x + 10, 1100);
    }
    
    // Faixas na avenida principal vertical (linha tracejada manual)
    for (let y = 0; y < 2000; y += 20) {
      bg.lineBetween(1000, y, 1000, y + 10);
    }

    // ========================================
    // PARQUES E PRAÇAS
    // ========================================
    const parques = [
      { x: 800, y: 1200, raio: 80 },
      { x: 1000, y: 1100, raio: 60 },
      { x: 500, y: 950, raio: 50 },
    ];

    parques.forEach(parque => {
      // Grama do parque (verde claro)
      bg.fillStyle(0x22c55e, 0.8);
      bg.fillCircle(parque.x, parque.y, parque.raio);
      
      // Caminho interno (marrom)
      bg.lineStyle(4, 0x92400e, 1);
      bg.strokeCircle(parque.x, parque.y, parque.raio * 0.7);
      
      // Árvores no parque
      for (let i = 0; i < 6; i++) {
        const angulo = (Math.PI * 2 * i) / 6;
        const arvoreX = parque.x + Math.cos(angulo) * parque.raio * 0.6;
        const arvoreY = parque.y + Math.sin(angulo) * parque.raio * 0.6;
        
        bg.fillStyle(0x15803d, 0.9);
        bg.fillCircle(arvoreX, arvoreY, 12);
      }
      
      // Fonte/lago central
      bg.fillStyle(0x3b82f6, 0.6);
      bg.fillCircle(parque.x, parque.y, parque.raio * 0.3);
    });

    // ========================================
    // RIO PRINCIPAL (atravessa o mapa)
    // ========================================
    bg.lineStyle(35, 0x1e40af, 0.9);
    
    const pontosRio = [
      { x: 0, y: 1500 },
      { x: 200, y: 1450 },
      { x: 400, y: 1420 },
      { x: 600, y: 1400 },
      { x: 800, y: 1430 },
      { x: 1000, y: 1500 },
      { x: 1200, y: 1550 },
      { x: 1400, y: 1570 },
      { x: 1600, y: 1550 },
      { x: 1800, y: 1520 },
      { x: 2000, y: 1500 }
    ];
    
    bg.beginPath();
    bg.moveTo(pontosRio[0].x, pontosRio[0].y);
    
    pontosRio.forEach(ponto => {
      bg.lineTo(ponto.x, ponto.y);
    });
    
    bg.strokePath();

    // Reflexos no rio (azul claro)
    bg.lineStyle(15, 0x60a5fa, 0.5);
    bg.beginPath();
    bg.moveTo(pontosRio[0].x, pontosRio[0].y - 8);
    pontosRio.forEach(ponto => {
      bg.lineTo(ponto.x, ponto.y - 8);
    });
    bg.strokePath();

    // Margens do rio (areia)
    bg.lineStyle(8, 0xd97706, 0.6);
    bg.beginPath();
    bg.moveTo(pontosRio[0].x, pontosRio[0].y - 20);
    pontosRio.forEach(ponto => {
      bg.lineTo(ponto.x, ponto.y - 20);
    });
    bg.strokePath();
    
    bg.beginPath();
    bg.moveTo(pontosRio[0].x, pontosRio[0].y + 20);
    pontosRio.forEach(ponto => {
      bg.lineTo(ponto.x, ponto.y + 20);
    });
    bg.strokePath();

    // ========================================
    // PONTES SOBRE O RIO
    // ========================================
    const pontes = [
      { x: 400, y: 1420 },
      { x: 800, y: 1430 },
      { x: 1200, y: 1550 },
      { x: 1600, y: 1550 },
    ];

    pontes.forEach(ponte => {
      // Estrutura da ponte (cinza)
      bg.fillStyle(0x6b7280, 1);
      bg.fillRect(ponte.x - 30, ponte.y - 5, 60, 10);
      
      // Pilares
      bg.fillStyle(0x374151, 1);
      bg.fillRect(ponte.x - 25, ponte.y - 30, 8, 30);
      bg.fillRect(ponte.x + 17, ponte.y - 30, 8, 30);
      
      // Guardas da ponte
      bg.lineStyle(2, 0xffffff, 0.8);
      bg.lineBetween(ponte.x - 30, ponte.y - 5, ponte.x + 30, ponte.y - 5);
      bg.lineBetween(ponte.x - 30, ponte.y + 5, ponte.x + 30, ponte.y + 5);
    });

    // ========================================
    // CAMPOS ABERTOS (gramado claro)
    // ========================================
    const campos = [
      { x: 100, y: 100, w: 300, h: 200 },
      { x: 1700, y: 100, w: 250, h: 300 },
      { x: 1600, y: 1700, w: 350, h: 250 },
    ];

    campos.forEach(campo => {
      bg.fillStyle(0x86efac, 0.5);
      bg.fillRect(campo.x, campo.y, campo.w, campo.h);
      
      // Flores espalhadas
      for (let i = 0; i < 15; i++) {
        const florX = campo.x + Math.random() * campo.w;
        const florY = campo.y + Math.random() * campo.h;
        const corFlor = Math.random() > 0.5 ? 0xfbbf24 : 0xf472b6;
        
        bg.fillStyle(corFlor, 0.7);
        bg.fillCircle(florX, florY, 3);
      }
    });

    // ========================================
    // TRILHAS/CAMINHOS DE TERRA
    // ========================================
    bg.lineStyle(8, 0x92400e, 0.7);
    
    // Trilha da montanha
    bg.lineBetween(200, 300, 400, 600);
    bg.lineBetween(400, 600, 600, 800);
    
    // Trilha ao redor do lago
    bg.strokeCircle(1200, 600, 140);

    bg.setDepth(-1000);
  }

  private criarGridCoordenadas() {
    const graphics = this.add.graphics();
    graphics.lineStyle(1, 0xffffff, 0.1);

    // Linhas verticais a cada 100px
    for (let x = 0; x <= 2000; x += 100) {
      graphics.lineBetween(x, 0, x, 2000);
      
      // Números de coordenadas
      if (x % 200 === 0) {
        this.add.text(x + 5, 5, `X: ${x}`, {
          fontSize: '10px',
          color: '#fff',
          backgroundColor: '#000'
        }).setScrollFactor(1).setDepth(10);
      }
    }

    // Linhas horizontais a cada 100px
    for (let y = 0; y <= 2000; y += 100) {
      graphics.lineBetween(0, y, 2000, y);
      
      // Números de coordenadas
      if (y % 200 === 0) {
        this.add.text(5, y + 5, `Y: ${y}`, {
          fontSize: '10px',
          color: '#fff',
          backgroundColor: '#000'
        }).setScrollFactor(1).setDepth(10);
      }
    }

    graphics.setDepth(-500);
  }

  private criarMarcadores() {
    todosLocaisMapa.forEach(local => {
      const marcador = this.criarMarcador(local);
      this.marcadores.set(local.id, marcador);
    });
  }

  private criarMarcador(local: LocalMapa): Phaser.GameObjects.Container {
    const container = this.add.container(local.coordenadas.x, local.coordenadas.y);

    // Pin do marcador (forma de gota)
    const pin = this.add.graphics();
    const cor = parseInt(local.cor.replace('#', '0x'));
    
    // Corpo do pin
    pin.fillStyle(cor, 0.9);
    pin.fillCircle(0, -20, 15);
    pin.fillTriangle(-10, -10, 10, -10, 0, 5);
    
    // Borda
    pin.lineStyle(2, 0xffffff, 1);
    pin.strokeCircle(0, -20, 15);
    
    container.add(pin);

    // Ícone do local
    const icone = this.add.text(0, -20, local.icone, {
      fontSize: '20px'
    }).setOrigin(0.5);
    container.add(icone);

    // Sombra do pin
    const sombra = this.add.ellipse(0, 8, 20, 8, 0x000000, 0.3);
    container.add(sombra);

    // Nome do local (aparece ao passar mouse)
    const nome = this.add.text(0, 15, local.nome, {
      fontSize: '12px',
      color: '#fff',
      backgroundColor: '#000',
      padding: { x: 6, y: 3 }
    }).setOrigin(0.5);
    nome.setVisible(false);
    container.add(nome);

    // Badge de bloqueio
    if (local.bloqueado) {
      const cadeado = this.add.text(10, -30, '🔒', {
        fontSize: '14px',
        backgroundColor: '#ef4444',
        padding: { x: 2, y: 1 }
      });
      container.add(cadeado);
    }

    // Badge de dono (para casas de amigos)
    if (local.dono) {
      const badgeDono = this.add.text(0, -45, `👤 ${local.dono.split(' ')[0]}`, {
        fontSize: '10px',
        color: '#fbbf24',
        backgroundColor: '#000',
        padding: { x: 4, y: 2 }
      }).setOrigin(0.5);
      container.add(badgeDono);
    }

    // Interatividade
    container.setSize(40, 50);
    container.setInteractive();

    container.on('pointerover', () => {
      nome.setVisible(true);
      this.tweens.add({
        targets: container,
        scaleX: 1.2,
        scaleY: 1.2,
        duration: 200,
        ease: 'Back.easeOut'
      });
    });

    container.on('pointerout', () => {
      nome.setVisible(false);
      this.tweens.add({
        targets: container,
        scaleX: 1,
        scaleY: 1,
        duration: 200,
        ease: 'Back.easeIn'
      });
    });

    container.on('pointerdown', () => {
      this.selecionarLocal(local);
    });

    // Animação de pulsar
    this.tweens.add({
      targets: icone,
      scaleX: 1.2,
      scaleY: 1.2,
      duration: 1000,
      yoyo: true,
      repeat: -1,
      ease: 'Sine.easeInOut'
    });

    container.setDepth(100);
    return container;
  }

  private criarJogador() {
    // Spawn na Praça Central
    const container = this.add.container(1000, 1100);
    
    // Corpo (círculo azul)
    const corpo = this.add.circle(0, 0, 15, 0x3b82f6);
    container.add(corpo);
    
    // Mochila (retângulo vermelho atrás)
    const mochila = this.add.rectangle(-12, 0, 10, 25, 0xef4444);
    container.add(mochila);
    mochila.setDepth(-1);
    
    // Cabeça (círculo amarelo)
    const cabeca = this.add.circle(0, -20, 8, 0xfbbf24);
    container.add(cabeca);
    
    // Sombra
    const sombra = this.add.ellipse(0, 18, 30, 10, 0x000000, 0.3);
    container.add(sombra);
    sombra.setDepth(-2);
    
    // Adicionar física
    this.physics.add.existing(container);
    const body = container.body as Phaser.Physics.Arcade.Body;
    body.setCollideWorldBounds(true);
    body.setSize(30, 40);
    
    this.jogador = container;
    this.jogador.setDepth(1000);

    // Nome do jogador
    const nomeJogador = this.add.text(0, -50, '🎒 Você', {
      fontSize: '14px',
      color: '#fff',
      backgroundColor: '#6366f1',
      padding: { x: 6, y: 3 }
    }).setOrigin(0.5);
    nomeJogador.setDepth(1001);

    // Atualizar posição do nome
    this.events.on('update', () => {
      nomeJogador.setPosition(this.jogador.x, this.jogador.y - 50);
    });
  }

  private configurarCamera() {
    const camera = this.cameras.main;
    camera.startFollow(this.jogador, true, 0.1, 0.1);
    camera.setBounds(0, 0, 2000, 2000);
    camera.setZoom(1.2);

    // Zoom com scroll
    this.input.on('wheel', (pointer: any, gameObjects: any, deltaX: number, deltaY: number) => {
      const zoom = camera.zoom;
      if (deltaY > 0) {
        camera.setZoom(Math.max(0.4, zoom - 0.1));
      } else {
        camera.setZoom(Math.min(3, zoom + 0.1));
      }
    });
  }

  private configurarControles() {
    this.controles = {
      cima: this.input.keyboard!.addKey('UP'),
      baixo: this.input.keyboard!.addKey('DOWN'),
      esquerda: this.input.keyboard!.addKey('LEFT'),
      direita: this.input.keyboard!.addKey('RIGHT'),
      enter: this.input.keyboard!.addKey('ENTER'),
      espaco: this.input.keyboard!.addKey('SPACE')
    };
  }

  private criarHUD() {
    // Título
    const titulo = this.add.text(20, 20, '🛰️ MAPA SATÉLITE - CONCURSEIRO NINJA', {
      fontSize: '24px',
      color: '#fbbf24',
      backgroundColor: '#000',
      padding: { x: 10, y: 5 }
    });
    titulo.setScrollFactor(0);
    titulo.setDepth(2000);

    // Stats
    const stats = this.add.text(20, 60, '⭐ XP: 1250  🪙 450  🎖️ Nível: 5', {
      fontSize: '16px',
      color: '#fff',
      backgroundColor: '#000',
      padding: { x: 8, y: 4 }
    });
    stats.setScrollFactor(0);
    stats.setDepth(2000);

    // Coordenadas do jogador
    const coordText = this.add.text(20, 95, '', {
      fontSize: '14px',
      color: '#10b981',
      backgroundColor: '#000',
      padding: { x: 8, y: 4 }
    });
    coordText.setScrollFactor(0);
    coordText.setDepth(2000);

    this.events.on('update', () => {
      coordText.setText(`📍 Posição: X: ${Math.round(this.jogador.x)} Y: ${Math.round(this.jogador.y)}`);
    });

    // Instruções
    const instrucoes = this.add.text(20, 125, '🎮 ↑↓←→: Mover | CLIQUE: Ver local | ENTER: Entrar | Scroll: Zoom', {
      fontSize: '12px',
      color: '#fff',
      backgroundColor: '#000',
      padding: { x: 8, y: 4 }
    });
    instrucoes.setScrollFactor(0);
    instrucoes.setDepth(2000);
  }

  private criarPainelInfo() {
    const painel = this.add.container(640, 360);
    painel.setScrollFactor(0);
    painel.setDepth(3000);
    painel.setVisible(false);

    // Fundo escuro
    const overlay = this.add.rectangle(0, 0, 1280, 720, 0x000000, 0.8);
    overlay.setInteractive();
    overlay.on('pointerdown', () => {
      painel.setVisible(false);
      this.localSelecionado = null;
    });
    painel.add(overlay);

    // Caixa de informações
    const caixa = this.add.rectangle(0, 0, 600, 500, 0x1f2937);
    caixa.setStrokeStyle(4, 0xfbbf24);
    painel.add(caixa);

    this.painelInfo = painel;
  }

  private selecionarLocal(local: LocalMapa) {
    this.localSelecionado = local;
    
    // Limpar painel anterior
    this.painelInfo.removeAll(true);

    // Overlay
    const overlay = this.add.rectangle(0, 0, 1280, 720, 0x000000, 0.8);
    overlay.setInteractive();
    overlay.on('pointerdown', () => {
      this.painelInfo.setVisible(false);
      this.localSelecionado = null;
    });
    this.painelInfo.add(overlay);

    // Caixa
    const caixa = this.add.rectangle(0, 0, 700, 550, 0x1f2937);
    caixa.setStrokeStyle(4, parseInt(local.cor.replace('#', '0x')));
    this.painelInfo.add(caixa);

    // Cabeçalho
    const cabecalho = this.add.text(0, -240, `${local.icone} ${local.nome}`, {
      fontSize: '28px',
      color: local.cor,
      fontStyle: 'bold'
    }).setOrigin(0.5);
    this.painelInfo.add(cabecalho);

    // Categoria
    const catInfo = categoriasCores[local.categoria];
    const categoria = this.add.text(0, -205, `${catInfo.icone} ${catInfo.nome}`, {
      fontSize: '16px',
      color: '#fff',
      backgroundColor: local.cor,
      padding: { x: 8, y: 4 }
    }).setOrigin(0.5);
    this.painelInfo.add(categoria);

    // Coordenadas
    const coord = this.add.text(0, -175, `📍 Coordenadas: X: ${local.coordenadas.x} | Y: ${local.coordenadas.y}`, {
      fontSize: '14px',
      color: '#9ca3af'
    }).setOrigin(0.5);
    this.painelInfo.add(coord);

    // Descrição
    const desc = this.add.text(0, -140, local.descricao, {
      fontSize: '14px',
      color: '#d1d5db',
      wordWrap: { width: 600 },
      align: 'center'
    }).setOrigin(0.5);
    this.painelInfo.add(desc);

    // Funcionalidades
    const funcTitle = this.add.text(-320, -90, '✨ FUNCIONALIDADES:', {
      fontSize: '16px',
      color: '#fbbf24',
      fontStyle: 'bold'
    });
    this.painelInfo.add(funcTitle);

    local.funcionalidades.forEach((func, index) => {
      const funcText = this.add.text(-310, -65 + (index * 25), `• ${func}`, {
        fontSize: '13px',
        color: '#fff',
        wordWrap: { width: 600 }
      });
      this.painelInfo.add(funcText);
    });

    // Info adicional
    let yPos = -65 + (local.funcionalidades.length * 25) + 20;

    if (local.dono) {
      const donoText = this.add.text(0, yPos, `👤 Dono: ${local.dono}`, {
        fontSize: '14px',
        color: '#fbbf24',
        backgroundColor: '#374151',
        padding: { x: 8, y: 4 }
      }).setOrigin(0.5);
      this.painelInfo.add(donoText);
      yPos += 30;
    }

    if (local.tipo_imovel) {
      const tipoText = this.add.text(0, yPos, `🏠 Tipo: ${local.tipo_imovel.toUpperCase()}`, {
        fontSize: '14px',
        color: '#fff',
        backgroundColor: '#374151',
        padding: { x: 8, y: 4 }
      }).setOrigin(0.5);
      this.painelInfo.add(tipoText);
      yPos += 30;
    }

    if (local.capacidade) {
      const capText = this.add.text(0, yPos, `👥 Capacidade: ${local.capacidade} pessoas`, {
        fontSize: '14px',
        color: '#fff',
        backgroundColor: '#374151',
        padding: { x: 8, y: 4 }
      }).setOrigin(0.5);
      this.painelInfo.add(capText);
      yPos += 30;
    }

    const nivelText = this.add.text(0, yPos, `🎖️ Nível Mínimo: ${local.nivel_minimo}`, {
      fontSize: '14px',
      color: local.bloqueado ? '#ef4444' : '#10b981',
      backgroundColor: '#374151',
      padding: { x: 8, y: 4 }
    }).setOrigin(0.5);
    this.painelInfo.add(nivelText);

    // Botões
    const btnY = 230;

    if (local.bloqueado) {
      const btnBloqueado = this.criarBotao(0, btnY, '🔒 BLOQUEADO', '#ef4444', () => {});
      this.painelInfo.add(btnBloqueado);
    } else {
      const btnIr = this.criarBotao(-100, btnY, '📍 IR ATÉ LÁ', '#10b981', () => {
        this.irParaLocal(local);
      });
      this.painelInfo.add(btnIr);

      const btnEntrar = this.criarBotao(100, btnY, '🚪 ENTRAR', '#3b82f6', () => {
        this.entrarNoLocal(local);
      });
      this.painelInfo.add(btnEntrar);
    }

    // Botão fechar
    const btnFechar = this.add.text(320, -250, '✕', {
      fontSize: '24px',
      color: '#fff',
      backgroundColor: '#ef4444',
      padding: { x: 8, y: 4 }
    });
    btnFechar.setInteractive();
    btnFechar.on('pointerdown', () => {
      this.painelInfo.setVisible(false);
      this.localSelecionado = null;
    });
    btnFechar.on('pointerover', () => {
      btnFechar.setScale(1.2);
    });
    btnFechar.on('pointerout', () => {
      btnFechar.setScale(1);
    });
    this.painelInfo.add(btnFechar);

    this.painelInfo.setVisible(true);
  }

  private criarBotao(x: number, y: number, texto: string, cor: string, callback: () => void): Phaser.GameObjects.Container {
    const btn = this.add.container(x, y);

    const bg = this.add.rectangle(0, 0, 180, 40, parseInt(cor.replace('#', '0x')));
    bg.setStrokeStyle(2, 0xffffff);
    btn.add(bg);

    const txt = this.add.text(0, 0, texto, {
      fontSize: '14px',
      color: '#fff',
      fontStyle: 'bold'
    }).setOrigin(0.5);
    btn.add(txt);

    btn.setSize(180, 40);
    btn.setInteractive();

    btn.on('pointerover', () => {
      btn.setScale(1.1);
    });

    btn.on('pointerout', () => {
      btn.setScale(1);
    });

    btn.on('pointerdown', () => {
      callback();
    });

    return btn;
  }

  private irParaLocal(local: LocalMapa) {
    this.painelInfo.setVisible(false);
    
    // Flash branco indicando teleporte
    this.cameras.main.flash(300, 255, 255, 255);
    
    // Som de teleporte (se houver)
    console.log('🚀 Teleportando para:', local.nome);
    
    // Mover jogador até o local INSTANTANEAMENTE
    this.jogador.setPosition(local.coordenadas.x, local.coordenadas.y);
    
    // Camera segue suavemente
    this.cameras.main.pan(local.coordenadas.x, local.coordenadas.y, 500, 'Power2');
    
    // Efeito de chegada
    setTimeout(() => {
      this.cameras.main.flash(200, 100, 255, 100);
    }, 500);
  }

  private entrarNoLocal(local: LocalMapa) {
    console.log('🚪 Entrando no local:', local.nome);
    this.painelInfo.setVisible(false);
    
    // Primeiro, teleportar para o local
    this.jogador.setPosition(local.coordenadas.x, local.coordenadas.y);
    
    // Efeitos visuais de entrada
    this.cameras.main.shake(200, 0.01);
    
    // Flash dourado
    this.cameras.main.flash(500, 255, 215, 0);
    
    // Fade out
    this.cameras.main.fadeOut(800, 0, 0, 0);
    
    // Após fade, mostrar mensagem
    setTimeout(() => {
      // Criar overlay de entrada
      const overlay = this.add.rectangle(
        this.cameras.main.worldView.centerX,
        this.cameras.main.worldView.centerY,
        1280,
        720,
        0x000000,
        1
      );
      overlay.setScrollFactor(0);
      overlay.setDepth(10000);
      
      // Texto de entrada
      const textoEntrada = this.add.text(
        this.cameras.main.worldView.centerX,
        this.cameras.main.worldView.centerY,
        `${local.icone}\n\n${local.nome}\n\nCarregando...`,
        {
          fontSize: '48px',
          color: '#fbbf24',
          align: 'center'
        }
      ).setOrigin(0.5);
      textoEntrada.setScrollFactor(0);
      textoEntrada.setDepth(10001);
      
      // Animação de pulsar
      this.tweens.add({
        targets: textoEntrada,
        alpha: 0.3,
        duration: 800,
        yoyo: true,
        repeat: -1
      });
      
      // Após 2 segundos, fade in de volta
      setTimeout(() => {
        this.cameras.main.fadeIn(1000);
        overlay.destroy();
        textoEntrada.destroy();
        
        // Aqui você pode carregar a cena específica do local
        // this.scene.start('CenaDoLocal', { localId: local.id });
        
        console.log('✅ Dentro de:', local.nome);
        console.log('📋 Funcionalidades:', local.funcionalidades);
      }, 2000);
    }, 800);
  }

  private criarMiniMapa() {
    const container = this.add.container(1050, 120);
    container.setScrollFactor(0);
    container.setDepth(1999);

    // Fundo
    const bg = this.add.rectangle(0, 0, 200, 200, 0x000000, 0.8);
    bg.setStrokeStyle(2, 0xfbbf24);
    container.add(bg);

    // Título
    const titulo = this.add.text(0, -85, '🗺️ MINI-MAPA', {
      fontSize: '12px',
      color: '#fbbf24'
    }).setOrigin(0.5);
    container.add(titulo);

    this.miniMapa = container;
  }

  private criarFiltros() {
    const container = this.add.container(1050, 400);
    container.setScrollFactor(0);
    container.setDepth(2000);

    // Fundo
    const bg = this.add.rectangle(0, 0, 220, 280, 0x000000, 0.8);
    bg.setStrokeStyle(2, 0xfbbf24);
    container.add(bg);

    // Título
    const titulo = this.add.text(0, -120, '🎯 FILTROS', {
      fontSize: '14px',
      color: '#fbbf24',
      fontStyle: 'bold'
    }).setOrigin(0.5);
    container.add(titulo);

    // Criar botões de filtro
    let yPos = -90;
    Object.entries(categoriasCores).forEach(([cat, info]) => {
      const btn = this.criarBotaoFiltro(0, yPos, info.icone, info.nome, info.cor, cat as CategoriaLocal);
      container.add(btn);
      yPos += 35;
    });
  }

  private criarBotaoFiltro(x: number, y: number, icone: string, nome: string, cor: string, categoria: CategoriaLocal): Phaser.GameObjects.Container {
    const btn = this.add.container(x, y);

    const bg = this.add.rectangle(0, 0, 200, 30, parseInt(cor.replace('#', '0x')), 0.8);
    bg.setStrokeStyle(2, 0xffffff);
    btn.add(bg);

    const txt = this.add.text(-90, 0, `${icone} ${nome}`, {
      fontSize: '12px',
      color: '#fff'
    }).setOrigin(0, 0.5);
    btn.add(txt);

    const check = this.add.text(80, 0, '✓', {
      fontSize: '16px',
      color: '#10b981'
    }).setOrigin(0.5);
    btn.add(check);

    btn.setSize(200, 30);
    btn.setInteractive();

    btn.on('pointerdown', () => {
      if (this.filtrosAtivos.has(categoria)) {
        this.filtrosAtivos.delete(categoria);
        check.setVisible(false);
        bg.setAlpha(0.3);
      } else {
        this.filtrosAtivos.add(categoria);
        check.setVisible(true);
        bg.setAlpha(0.8);
      }
      this.aplicarFiltros();
    });

    btn.on('pointerover', () => {
      btn.setScale(1.05);
    });

    btn.on('pointerout', () => {
      btn.setScale(1);
    });

    return btn;
  }

  private aplicarFiltros() {
    this.marcadores.forEach((marcador, id) => {
      const local = todosLocaisMapa.find(l => l.id === id);
      if (local) {
        marcador.setVisible(this.filtrosAtivos.has(local.categoria));
      }
    });
  }

  update() {
    this.atualizarMovimento();
    this.atualizarMiniMapa();
  }

  private atualizarMovimento() {
    if (!this.jogador || !this.jogador.body) return;

    let velocidadeX = 0;
    let velocidadeY = 0;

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

    if (velocidadeX !== 0 && velocidadeY !== 0) {
      velocidadeX *= 0.7071;
      velocidadeY *= 0.7071;
    }

    const body = this.jogador.body as Phaser.Physics.Arcade.Body;
    body.setVelocity(velocidadeX, velocidadeY);
  }

  private atualizarMiniMapa() {
    // Limpar mini-mapa anterior (exceto fundo e título)
    const children = this.miniMapa.getAll();
    for (let i = children.length - 1; i >= 2; i--) {
      children[i].destroy();
    }

    const escala = 0.08;
    const offsetX = 0;
    const offsetY = 0;

    // Desenhar marcadores no mini-mapa
    todosLocaisMapa.forEach(local => {
      if (this.filtrosAtivos.has(local.categoria)) {
        const x = local.coordenadas.x * escala + offsetX;
        const y = local.coordenadas.y * escala + offsetY;
        
        const ponto = this.add.circle(x, y, 2, parseInt(local.cor.replace('#', '0x')));
        this.miniMapa.add(ponto);
      }
    });

    // Jogador no mini-mapa
    const jogadorX = this.jogador.x * escala + offsetX;
    const jogadorY = this.jogador.y * escala + offsetY;
    const jogadorPonto = this.add.circle(jogadorX, jogadorY, 3, 0x10b981);
    jogadorPonto.setStrokeStyle(1, 0xffffff);
    this.miniMapa.add(jogadorPonto);
  }
}