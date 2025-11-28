/**
 * 🇧🇷 CENA DO MAPA DO BRASIL
 * 
 * Mapa visual do Brasil onde o jogador pode viajar entre estados
 * e visitar diferentes escolas e instituições educacionais
 */

import Phaser from 'phaser';
import { estadosBrasil, locaisEducacionais, Estado, LocalEducacional } from '../../data/mapaBrasil';

export class MapaBrasilScene extends Phaser.Scene {
  private jogador!: Phaser.GameObjects.Container;
  private controles!: {
    cima: Phaser.Input.Keyboard.Key;
    baixo: Phaser.Input.Keyboard.Key;
    esquerda: Phaser.Input.Keyboard.Key;
    direita: Phaser.Input.Keyboard.Key;
    enter: Phaser.Input.Keyboard.Key;
    espaco: Phaser.Input.Keyboard.Key;
  };
  private velocidade: number = 300;
  private camera!: Phaser.Cameras.Scene2D.Camera;
  private estadosGraficos: Map<string, Phaser.GameObjects.Graphics> = new Map();
  private locaisGraficos: Map<string, Phaser.GameObjects.Container> = new Map();
  private localMaisProximo: LocalEducacional | null = null;
  private textoInfo!: Phaser.GameObjects.Text;
  private miniMapa!: Phaser.GameObjects.Graphics;

  constructor() {
    super({ key: 'MapaBrasilScene' });
  }

  create() {
    // Configurar mundo (tamanho do mapa do Brasil)
    this.physics.world.setBounds(0, 0, 1000, 1800);

    // Criar fundo (oceano)
    this.criarFundo();

    // Desenhar mapa do Brasil
    this.desenharEstados();

    // Adicionar cidades
    this.adicionarCidades();

    // Adicionar escolas e instituições
    this.adicionarLocaisEducacionais();

    // Criar jogador
    this.criarJogador();

    // Configurar câmera
    this.configurarCamera();

    // Configurar controles
    this.configurarControles();

    // Criar HUD
    this.criarHUD();

    // Criar mini-mapa
    this.criarMiniMapa();

    // Adicionar legenda
    this.criarLegenda();
  }

  private criarFundo() {
    // Oceano Atlântico
    const oceano = this.add.rectangle(500, 900, 1000, 1800, 0x1e40af);
    oceano.setDepth(-100);
  }

  private desenharEstados() {
    estadosBrasil.forEach((estado) => {
      const graphics = this.add.graphics();
      
      // Desenhar polígono do estado
      graphics.fillStyle(parseInt(estado.cor.replace('#', '0x')), 0.7);
      graphics.lineStyle(2, 0xffffff, 0.8);
      
      graphics.beginPath();
      graphics.moveTo(estado.poligono[0].x, estado.poligono[0].y);
      
      estado.poligono.forEach((ponto, index) => {
        if (index > 0) {
          graphics.lineTo(ponto.x, ponto.y);
        }
      });
      
      graphics.closePath();
      graphics.fillPath();
      graphics.strokePath();

      // Nome do estado no centro
      const centroX = estado.poligono.reduce((sum, p) => sum + p.x, 0) / estado.poligono.length;
      const centroY = estado.poligono.reduce((sum, p) => sum + p.y, 0) / estado.poligono.length;
      
      const nomeEstado = this.add.text(centroX, centroY, estado.sigla, {
        fontSize: '20px',
        color: '#fff',
        fontStyle: 'bold',
        stroke: '#000',
        strokeThickness: 4
      }).setOrigin(0.5);

      // Interatividade
      graphics.setInteractive(
        new Phaser.Geom.Polygon(estado.poligono),
        Phaser.Geom.Polygon.Contains
      );

      graphics.on('pointerover', () => {
        this.mostrarInfoEstado(estado);
      });

      graphics.on('pointerout', () => {
        this.esconderInfoEstado();
      });

      this.estadosGraficos.set(estado.sigla, graphics);
    });
  }

  private adicionarCidades() {
    estadosBrasil.forEach((estado) => {
      estado.cidades.forEach((cidade) => {
        // Ponto da cidade
        const tamanho = cidade.tipo === 'capital' ? 8 : cidade.tipo === 'grande' ? 6 : 4;
        const cor = cidade.tipo === 'capital' ? 0xfbbf24 : 0xffffff;
        
        const ponto = this.add.circle(cidade.x, cidade.y, tamanho, cor);
        ponto.setStrokeStyle(2, 0x000000);

        // Nome da cidade
        if (cidade.tipo === 'capital') {
          const nome = this.add.text(cidade.x, cidade.y - 15, cidade.nome, {
            fontSize: '12px',
            color: '#fbbf24',
            backgroundColor: '#000',
            padding: { x: 4, y: 2 }
          }).setOrigin(0.5);
        }
      });
    });
  }

  private adicionarLocaisEducacionais() {
    locaisEducacionais.forEach((local) => {
      const container = this.add.container(local.x, local.y);

      // Base do prédio
      const predioBase = this.add.rectangle(0, 0, 40, 50, local.bloqueado ? 0x7f1d1d : 0x1e40af);
      predioBase.setStrokeStyle(3, 0xfbbf24);
      container.add(predioBase);

      // Teto
      const teto = this.add.triangle(0, -25, -20, 0, 20, 0, 0, -15, local.bloqueado ? 0xef4444 : 0xfbbf24);
      container.add(teto);

      // Ícone
      const icone = this.add.text(0, -5, local.icone, {
        fontSize: '24px'
      }).setOrigin(0.5);
      container.add(icone);

      // Nome do local
      const nome = this.add.text(0, 35, local.nome, {
        fontSize: '10px',
        color: '#fff',
        backgroundColor: '#000',
        padding: { x: 4, y: 2 },
        wordWrap: { width: 120 }
      }).setOrigin(0.5);
      container.add(nome);

      // Cadeado se bloqueado
      if (local.bloqueado) {
        const cadeado = this.add.text(15, -20, '🔒', {
          fontSize: '16px'
        });
        container.add(cadeado);
      }

      // Animação de pulsar
      this.tweens.add({
        targets: container,
        scaleX: 1.1,
        scaleY: 1.1,
        duration: 1500,
        yoyo: true,
        repeat: -1,
        ease: 'Sine.easeInOut'
      });

      this.locaisGraficos.set(local.id, container);
    });
  }

  private criarJogador() {
    // Começar no Rio de Janeiro
    const container = this.add.container(820, 1150);
    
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

    // Atualizar posição do nome
    this.events.on('update', () => {
      nomeJogador.setPosition(this.jogador.x, this.jogador.y - 50);
    });
  }

  private configurarCamera() {
    this.camera = this.cameras.main;
    this.camera.startFollow(this.jogador, true, 0.1, 0.1);
    this.camera.setBounds(0, 0, 1000, 1800);
    this.camera.setZoom(1.5); // Zoom inicial

    // Controle de zoom com scroll
    this.input.on('wheel', (pointer: any, gameObjects: any, deltaX: number, deltaY: number) => {
      const zoom = this.camera.zoom;
      if (deltaY > 0) {
        this.camera.setZoom(Math.max(0.5, zoom - 0.1));
      } else {
        this.camera.setZoom(Math.min(2, zoom + 0.1));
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
    const titulo = this.add.text(20, 20, '🇧🇷 MAPA DO BRASIL - CONCURSEIRO NINJA', {
      fontSize: '24px',
      color: '#fbbf24',
      backgroundColor: '#000',
      padding: { x: 10, y: 5 }
    });
    titulo.setScrollFactor(0);
    titulo.setDepth(2000);

    // Stats do jogador
    const stats = this.add.text(20, 60, '⭐ XP: 1250  🪙 450  🎖️ Nível: 5', {
      fontSize: '16px',
      color: '#fff',
      backgroundColor: '#000',
      padding: { x: 8, y: 4 }
    });
    stats.setScrollFactor(0);
    stats.setDepth(2000);

    // Instruções
    const instrucoes = this.add.text(20, 100, '🎮 ↑↓←→: Viajar | ENTER: Entrar na escola | Scroll: Zoom', {
      fontSize: '14px',
      color: '#fff',
      backgroundColor: '#000',
      padding: { x: 8, y: 4 }
    });
    instrucoes.setScrollFactor(0);
    instrucoes.setDepth(2000);

    // Texto de informação (inicialmente invisível)
    this.textoInfo = this.add.text(400, 500, '', {
      fontSize: '18px',
      color: '#fff',
      backgroundColor: '#000',
      padding: { x: 12, y: 8 }
    }).setOrigin(0.5);
    this.textoInfo.setScrollFactor(0);
    this.textoInfo.setDepth(2000);
    this.textoInfo.setVisible(false);
  }

  private criarMiniMapa() {
    // Fundo do mini-mapa
    const miniMapaBg = this.add.rectangle(1180, 100, 200, 260, 0x000000, 0.8);
    miniMapaBg.setScrollFactor(0);
    miniMapaBg.setDepth(1999);
    miniMapaBg.setStrokeStyle(2, 0xfbbf24);

    // Título
    const titulo = this.add.text(1180, 30, '🗺️ MINI-MAPA', {
      fontSize: '14px',
      color: '#fbbf24',
      backgroundColor: '#000',
      padding: { x: 6, y: 3 }
    }).setOrigin(0.5);
    titulo.setScrollFactor(0);
    titulo.setDepth(2000);

    // Mini-mapa simplificado
    this.miniMapa = this.add.graphics();
    this.miniMapa.setScrollFactor(0);
    this.miniMapa.setDepth(2001);
  }

  private criarLegenda() {
    const legenda = this.add.container(1100, 600);
    legenda.setScrollFactor(0);
    legenda.setDepth(2000);

    const bg = this.add.rectangle(0, 0, 220, 180, 0x000000, 0.8);
    bg.setStrokeStyle(2, 0xfbbf24);
    legenda.add(bg);

    const titulo = this.add.text(0, -70, '📋 LEGENDA', {
      fontSize: '16px',
      color: '#fbbf24'
    }).setOrigin(0.5);
    legenda.add(titulo);

    const itens = [
      { emoji: '👮', texto: 'Academia Policial' },
      { emoji: '🚒', texto: 'Corpo de Bombeiros' },
      { emoji: '📋', texto: 'Instituto INSS' },
      { emoji: '🏫', texto: 'Escola' },
      { emoji: '🎓', texto: 'Universidade' },
      { emoji: '📚', texto: 'Biblioteca' },
      { emoji: '🔒', texto: 'Bloqueado' }
    ];

    itens.forEach((item, index) => {
      const y = -40 + (index * 22);
      const itemTexto = this.add.text(-90, y, `${item.emoji} ${item.texto}`, {
        fontSize: '12px',
        color: '#fff'
      });
      legenda.add(itemTexto);
    });
  }

  update() {
    this.atualizarMovimento();
    this.verificarProximidadeLocais();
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

    // Normalizar diagonal
    if (velocidadeX !== 0 && velocidadeY !== 0) {
      velocidadeX *= 0.7071;
      velocidadeY *= 0.7071;
    }

    const body = this.jogador.body as Phaser.Physics.Arcade.Body;
    body.setVelocity(velocidadeX, velocidadeY);
  }

  private verificarProximidadeLocais() {
    let localMaisProximo: LocalEducacional | null = null;
    let menorDistancia = Infinity;

    locaisEducacionais.forEach((local) => {
      const distancia = Phaser.Math.Distance.Between(
        this.jogador.x,
        this.jogador.y,
        local.x,
        local.y
      );

      if (distancia < 80 && distancia < menorDistancia) {
        menorDistancia = distancia;
        localMaisProximo = local;
      }
    });

    if (localMaisProximo !== this.localMaisProximo) {
      this.localMaisProximo = localMaisProximo;
      
      if (localMaisProximo) {
        this.mostrarInfoLocal(localMaisProximo);
      } else {
        this.esconderInfoLocal();
      }
    }

    // Verificar se pressionou ENTER/ESPAÇO
    if ((Phaser.Input.Keyboard.JustDown(this.controles.enter) || 
         Phaser.Input.Keyboard.JustDown(this.controles.espaco)) && 
        this.localMaisProximo && 
        !this.localMaisProximo.bloqueado) {
      this.entrarNoLocal(this.localMaisProximo);
    }
  }

  private mostrarInfoLocal(local: LocalEducacional) {
    const texto = local.bloqueado
      ? `🔒 ${local.nome}\n${local.cidade} - ${local.estado}\nBLOQUEADO (Nível ${local.nivel})`
      : `${local.icone} ${local.nome}\n${local.cidade} - ${local.estado}\n💫 Pressione ENTER para entrar\n📚 ${local.missoes.length} missões disponíveis`;
    
    this.textoInfo.setText(texto);
    this.textoInfo.setVisible(true);
    this.textoInfo.setBackgroundColor(local.bloqueado ? '#7f1d1d' : '#1e40af');

    // Destacar no mapa
    const container = this.locaisGraficos.get(local.id);
    if (container) {
      this.tweens.killTweensOf(container);
      this.tweens.add({
        targets: container,
        scaleX: 1.3,
        scaleY: 1.3,
        duration: 300,
        ease: 'Back.easeOut'
      });
    }
  }

  private esconderInfoLocal() {
    this.textoInfo.setVisible(false);

    if (this.localMaisProximo) {
      const container = this.locaisGraficos.get(this.localMaisProximo.id);
      if (container) {
        this.tweens.killTweensOf(container);
        this.tweens.add({
          targets: container,
          scaleX: 1,
          scaleY: 1,
          duration: 300,
          ease: 'Back.easeIn',
          onComplete: () => {
            // Retomar animação de pulsar
            this.tweens.add({
              targets: container,
              scaleX: 1.1,
              scaleY: 1.1,
              duration: 1500,
              yoyo: true,
              repeat: -1,
              ease: 'Sine.easeInOut'
            });
          }
        });
      }
    }
  }

  private mostrarInfoEstado(estado: Estado) {
    this.textoInfo.setText(`${estado.nome} (${estado.sigla})\nRegião ${estado.regiao}\nCapital: ${estado.capital.nome}`);
    this.textoInfo.setVisible(true);
    this.textoInfo.setBackgroundColor('#1e293b');
  }

  private esconderInfoEstado() {
    if (!this.localMaisProximo) {
      this.textoInfo.setVisible(false);
    }
  }

  private entrarNoLocal(local: LocalEducacional) {
    console.log('Entrando no local:', local.nome);
    
    // Animação de entrada
    this.cameras.main.flash(500, 255, 255, 255);
    
    // Aqui você pode trocar de cena ou abrir um modal com as missões
    // Por enquanto, apenas mostra mensagem
    const mensagem = this.add.text(640, 360, 
      `✨ BEM-VINDO!\n\n${local.icone} ${local.nome}\n\n📚 ${local.missoes.length} missões disponíveis:\n${local.missoes.map(m => '• ' + m).join('\n')}\n\n(Sistema de missões em desenvolvimento)`,
      {
        fontSize: '20px',
        color: '#fff',
        backgroundColor: '#000',
        padding: { x: 20, y: 15 },
        align: 'center'
      }
    ).setOrigin(0.5);
    mensagem.setScrollFactor(0);
    mensagem.setDepth(3000);

    // Remover mensagem após 3 segundos
    this.time.delayedCall(3000, () => {
      mensagem.destroy();
    });
  }

  private atualizarMiniMapa() {
    this.miniMapa.clear();

    // Desenhar Brasil simplificado no mini-mapa
    const escala = 0.15;
    const offsetX = 1080;
    const offsetY = 0;

    // Estados (simplificado)
    estadosBrasil.forEach((estado) => {
      this.miniMapa.fillStyle(parseInt(estado.cor.replace('#', '0x')), 0.5);
      this.miniMapa.beginPath();
      this.miniMapa.moveTo(
        estado.poligono[0].x * escala + offsetX,
        estado.poligono[0].y * escala + offsetY
      );
      estado.poligono.forEach((ponto) => {
        this.miniMapa.lineTo(ponto.x * escala + offsetX, ponto.y * escala + offsetY);
      });
      this.miniMapa.closePath();
      this.miniMapa.fillPath();
    });

    // Posição do jogador no mini-mapa
    this.miniMapa.fillStyle(0x10b981);
    this.miniMapa.fillCircle(
      this.jogador.x * escala + offsetX,
      this.jogador.y * escala + offsetY,
      4
    );

    // Locais educacionais no mini-mapa
    locaisEducacionais.forEach((local) => {
      const cor = local.bloqueado ? 0xef4444 : 0xfbbf24;
      this.miniMapa.fillStyle(cor);
      this.miniMapa.fillRect(
        local.x * escala + offsetX - 2,
        local.y * escala + offsetY - 2,
        4,
        4
      );
    });
  }
}
