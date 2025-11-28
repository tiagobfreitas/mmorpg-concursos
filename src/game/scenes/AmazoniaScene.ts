/**
 * 🌳 CENA DA AMAZÔNIA - ALFABETIZAÇÃO
 * 
 * Floresta com animais do alfabeto
 */

import Phaser from 'phaser';
import { todosAnimais, AnimalAlfabeto, marcarAnimalEncontrado } from '../../data/animaisAlfabeto';

export class AmazoniaScene extends Phaser.Scene {
  private jogador!: Phaser.GameObjects.Container;
  private controles!: {
    cima: Phaser.Input.Keyboard.Key;
    baixo: Phaser.Input.Keyboard.Key;
    esquerda: Phaser.Input.Keyboard.Key;
    direita: Phaser.Input.Keyboard.Key;
  };
  private velocidade: number = 300;
  private animais: Map<string, Phaser.GameObjects.Container> = new Map();
  private animalSelecionado: AnimalAlfabeto | null = null;

  constructor() {
    super({ key: 'AmazoniaScene' });
  }

  create() {
    // Mundo 1500x800
    this.physics.world.setBounds(0, 0, 1500, 800);

    // Criar fundo da floresta
    this.criarFloresta();

    // Criar cerca ao redor
    this.criarCerca();

    // Criar animais
    this.criarAnimais();

    // Criar jogador
    this.criarJogador();

    // Configurar câmera
    this.configurarCamera();

    // Configurar controles
    this.configurarControles();

    // Criar HUD
    this.criarHUD();
  }

  private criarFloresta() {
    const bg = this.add.graphics();

    // Base verde (grama)
    bg.fillStyle(0x2d5016, 1);
    bg.fillRect(0, 0, 1500, 800);

    // Árvores grandes (fundo)
    for (let i = 0; i < 30; i++) {
      const x = Math.random() * 1500;
      const y = Math.random() * 800;
      const tamanho = 60 + Math.random() * 40;

      // Tronco
      bg.fillStyle(0x4a2511, 1);
      bg.fillRect(x - 10, y - 30, 20, 60);

      // Copa
      bg.fillStyle(0x0f5132, 0.8);
      bg.fillCircle(x, y - 50, tamanho);

      // Sombra
      bg.fillStyle(0x1e4620, 0.5);
      bg.fillCircle(x - 10, y - 40, tamanho * 0.6);
    }

    // Arbustos
    for (let i = 0; i < 50; i++) {
      const x = Math.random() * 1500;
      const y = Math.random() * 800;
      const raio = 10 + Math.random() * 20;

      bg.fillStyle(0x15803d, 0.7);
      bg.fillCircle(x, y, raio);
    }

    // Flores coloridas
    for (let i = 0; i < 40; i++) {
      const x = Math.random() * 1500;
      const y = Math.random() * 800;
      const cores = [0xff6b9d, 0xfbbf24, 0xa855f7, 0x3b82f6];
      const cor = cores[Math.floor(Math.random() * cores.length)];

      bg.fillStyle(cor, 0.8);
      bg.fillCircle(x, y, 5);
    }

    // Rio pequeno (diagonal)
    bg.lineStyle(40, 0x3b82f6, 0.7);
    bg.lineBetween(0, 600, 400, 800);

    // Reflexo do rio
    bg.lineStyle(15, 0x60a5fa, 0.5);
    bg.lineBetween(0, 595, 400, 795);

    bg.setDepth(-100);
  }

  private criarCerca() {
    const cerca = this.add.graphics();

    // Cerca de madeira ao redor
    cerca.lineStyle(15, 0x92400e, 1);
    cerca.strokeRect(50, 50, 1400, 700);

    // Postes da cerca
    cerca.fillStyle(0x92400e, 1);
    for (let x = 50; x <= 1450; x += 100) {
      cerca.fillRect(x - 5, 45, 10, 20);
      cerca.fillRect(x - 5, 735, 10, 20);
    }
    for (let y = 50; y <= 750; y += 100) {
      cerca.fillRect(45, y - 5, 20, 10);
      cerca.fillRect(1435, y - 5, 20, 10);
    }

    cerca.setDepth(-50);

    // Placa de entrada
    const placa = this.add.container(750, 30);

    const fundoPlaca = this.add.rectangle(0, 0, 400, 60, 0x92400e);
    placa.add(fundoPlaca);

    const textoPlaca = this.add.text(0, 0, '🌳 AMAZÔNIA DA ALFABETIZAÇÃO 🦜', {
      fontSize: '20px',
      color: '#fbbf24',
      fontStyle: 'bold'
    }).setOrigin(0.5);
    placa.add(textoPlaca);

    placa.setDepth(100);
  }

  private criarAnimais() {
    todosAnimais.forEach(animal => {
      const container = this.criarAnimal(animal);
      this.animais.set(animal.letra, container);
    });
  }

  private criarAnimal(animal: AnimalAlfabeto): Phaser.GameObjects.Container {
    const container = this.add.container(animal.coordenadas.x, animal.coordenadas.y);

    // Sombra
    const sombra = this.add.ellipse(0, 30, 40, 15, 0x000000, 0.3);
    container.add(sombra);

    // Emoji do animal (grande)
    const emoji = this.add.text(0, 0, animal.emoji, {
      fontSize: '48px'
    }).setOrigin(0.5);
    container.add(emoji);

    // Badge com a letra
    const badge = this.add.circle(20, -20, 20, parseInt(animal.cor.replace('#', '0x')));
    badge.setStrokeStyle(3, 0xffffff);
    container.add(badge);

    const letra = this.add.text(20, -20, animal.letra, {
      fontSize: '24px',
      color: '#fff',
      fontStyle: 'bold'
    }).setOrigin(0.5);
    container.add(letra);

    // Nome (aparece ao passar mouse)
    const nome = this.add.text(0, 40, animal.nome.toUpperCase(), {
      fontSize: '14px',
      color: '#fff',
      backgroundColor: '#000',
      padding: { x: 6, y: 3 }
    }).setOrigin(0.5);
    nome.setVisible(false);
    container.add(nome);

    // Badge de encontrado
    const checkmark = this.add.text(-20, -20, '✓', {
      fontSize: '20px',
      color: '#10b981',
      backgroundColor: '#000',
      padding: { x: 3, y: 2 }
    });
    checkmark.setVisible(animal.encontrado);
    container.add(checkmark);

    // Interatividade
    container.setSize(60, 60);
    container.setInteractive();

    container.on('pointerover', () => {
      nome.setVisible(true);
      this.tweens.add({
        targets: emoji,
        scaleX: 1.3,
        scaleY: 1.3,
        duration: 200,
        ease: 'Back.easeOut'
      });
    });

    container.on('pointerout', () => {
      nome.setVisible(false);
      this.tweens.add({
        targets: emoji,
        scaleX: 1,
        scaleY: 1,
        duration: 200
      });
    });

    container.on('pointerdown', () => {
      this.interagirComAnimal(animal);
    });

    // Animação de pulsar quando não encontrado
    if (!animal.encontrado) {
      this.tweens.add({
        targets: badge,
        scaleX: 1.3,
        scaleY: 1.3,
        duration: 800,
        yoyo: true,
        repeat: -1,
        ease: 'Sine.easeInOut'
      });
    }

    // Movimento baseado no habitat
    if (animal.habitat === 'ar') {
      // Animais voadores sobem e descem
      this.tweens.add({
        targets: container,
        y: animal.coordenadas.y - 20,
        duration: 2000,
        yoyo: true,
        repeat: -1,
        ease: 'Sine.easeInOut'
      });
    } else if (animal.habitat === 'água') {
      // Animais aquáticos balançam
      this.tweens.add({
        targets: emoji,
        rotation: -0.1,
        duration: 1500,
        yoyo: true,
        repeat: -1,
        ease: 'Sine.easeInOut'
      });
    }

    container.setDepth(50);
    return container;
  }

  private interagirComAnimal(animal: AnimalAlfabeto) {
    this.animalSelecionado = animal;

    // Marcar como encontrado
    if (!animal.encontrado) {
      marcarAnimalEncontrado(animal.letra);

      // Atualizar visual
      const container = this.animais.get(animal.letra);
      if (container) {
        const checkmark = container.getAt(5) as Phaser.GameObjects.Text;
        checkmark.setVisible(true);

        // Flash de sucesso
        this.cameras.main.flash(300, 100, 255, 100);
      }
    }

    // Emitir evento para o React mostrar as questões
    this.events.emit('animalClicado', animal);

    // Som
    console.log(`🐾 ${animal.som}`);
  }

  private criarJogador() {
    const container = this.add.container(750, 400);

    // Sombra
    const sombra = this.add.ellipse(0, 25, 30, 10, 0x000000, 0.4);
    container.add(sombra);

    // Corpo
    const corpo = this.add.circle(0, 0, 20, 0x3b82f6);
    container.add(corpo);

    // Cabeça
    const cabeca = this.add.circle(0, -25, 12, 0xfbbf24);
    container.add(cabeca);

    // Olhos
    const olhoE = this.add.circle(-5, -28, 3, 0x000000);
    const olhoD = this.add.circle(5, -28, 3, 0x000000);
    container.add(olhoE);
    container.add(olhoD);

    // Mochila
    const mochila = this.add.rectangle(-18, 0, 12, 30, 0xef4444);
    mochila.setDepth(-1);
    container.add(mochila);

    // Adicionar física
    this.physics.add.existing(container);
    const body = container.body as Phaser.Physics.Arcade.Body;
    body.setCollideWorldBounds(true);
    body.setSize(40, 50);

    this.jogador = container;
    this.jogador.setDepth(100);
  }

  private configurarCamera() {
    const camera = this.cameras.main;
    camera.startFollow(this.jogador, true, 0.1, 0.1);
    camera.setBounds(0, 0, 1500, 800);
    camera.setZoom(1.3);
  }

  private configurarControles() {
    this.controles = {
      cima: this.input.keyboard!.addKey('UP'),
      baixo: this.input.keyboard!.addKey('DOWN'),
      esquerda: this.input.keyboard!.addKey('LEFT'),
      direita: this.input.keyboard!.addKey('RIGHT')
    };
  }

  private criarHUD() {
    // Título
    const titulo = this.add.text(20, 20, '🌳 AMAZÔNIA DA ALFABETIZAÇÃO', {
      fontSize: '24px',
      color: '#10b981',
      backgroundColor: '#000',
      padding: { x: 10, y: 5 }
    });
    titulo.setScrollFactor(0);
    titulo.setDepth(200);

    // Instruções
    const instrucoes = this.add.text(20, 60, '🎮 ↑↓←→: Mover | CLIQUE no animal: Responder questões', {
      fontSize: '14px',
      color: '#fff',
      backgroundColor: '#000',
      padding: { x: 8, y: 4 }
    });
    instrucoes.setScrollFactor(0);
    instrucoes.setDepth(200);

    // Progresso
    const progressoText = this.add.text(20, 95, '', {
      fontSize: '16px',
      color: '#fbbf24',
      backgroundColor: '#000',
      padding: { x: 8, y: 4 }
    });
    progressoText.setScrollFactor(0);
    progressoText.setDepth(200);

    // Atualizar progresso
    this.events.on('update', () => {
      const encontrados = todosAnimais.filter(a => a.encontrado).length;
      const total = todosAnimais.length;
      progressoText.setText(`📊 Progresso: ${encontrados}/${total} letras (${((encontrados/total)*100).toFixed(0)}%)`);
    });
  }

  update() {
    this.atualizarMovimento();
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

    // Normalizar velocidade diagonal
    if (velocidadeX !== 0 && velocidadeY !== 0) {
      velocidadeX *= 0.7071;
      velocidadeY *= 0.7071;
    }

    const body = this.jogador.body as Phaser.Physics.Arcade.Body;
    body.setVelocity(velocidadeX, velocidadeY);
  }
}
