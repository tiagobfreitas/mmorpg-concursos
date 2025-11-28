/**
 * 🚪 PORTA MÁGICA COM ANEL DE OURO
 * 
 * Sistema de transição cinematográfica entre áreas do jogo
 * Cada porta tem um anel de ouro que o aluno segura para abrir
 */

import Phaser from 'phaser';

export interface PortaConfig {
  id: string;
  x: number;
  y: number;
  destino: {
    cena: string;
    dados?: any;
  };
  titulo: string;
  descricao: string;
  bloqueada?: boolean;
  requisitoXP?: number;
}

export class PortaMagica extends Phaser.GameObjects.Container {
  private config: PortaConfig;
  private porta!: Phaser.GameObjects.Image;
  private anelOuro!: Phaser.GameObjects.Image;
  private brilho!: Phaser.GameObjects.Particles.ParticleEmitter;
  private texto!: Phaser.GameObjects.Text;
  private estaAberta: boolean = false;
  private jogadorProximo: boolean = false;
  private emAnimacao: boolean = false;

  constructor(scene: Phaser.Scene, config: PortaConfig) {
    super(scene, config.x, config.y);
    this.config = config;

    // Adicionar ao cena
    scene.add.existing(this);
    scene.physics.add.existing(this);

    this.criarPorta();
    this.criarEfeitos();
    this.criarTextoInteracao();
  }

  private criarPorta() {
    // Moldura da porta (madeira escura)
    const moldura = this.scene.add.rectangle(0, 0, 120, 200, 0x3e2723);
    moldura.setStrokeStyle(4, 0x1a0f0a);
    this.add(moldura);

    // Porta principal (madeira)
    this.porta = this.scene.add.rectangle(0, 0, 100, 180, 0x5d4037);
    this.porta.setStrokeStyle(2, 0x3e2723);
    this.add(this.porta);

    // Detalhes da porta (tábuas)
    for (let i = 0; i < 4; i++) {
      const tabua = this.scene.add.rectangle(0, -60 + i * 40, 90, 2, 0x4e342e);
      this.add(tabua);
    }

    // ANEL DE OURO (principal feature!)
    this.anelOuro = this.scene.add.circle(0, 20, 15, 0xffd700);
    this.anelOuro.setStrokeStyle(3, 0xffed4e);
    this.add(this.anelOuro);

    // Argola do anel
    const argolaExterna = this.scene.add.circle(0, 20, 12, 0x000000, 0);
    argolaExterna.setStrokeStyle(4, 0xffd700);
    this.add(argolaExterna);

    const argolaInterna = this.scene.add.circle(0, 20, 8, 0x000000, 0);
    argolaInterna.setStrokeStyle(2, 0xffed4e);
    this.add(argolaInterna);

    // Placa com nome acima da porta
    const placa = this.scene.add.rectangle(0, -130, 150, 40, 0x1e293b, 0.9);
    placa.setStrokeStyle(2, 0xffd700);
    this.add(placa);

    const titulo = this.scene.add.text(0, -130, this.config.titulo, {
      fontSize: '16px',
      color: '#ffd700',
      fontStyle: 'bold'
    }).setOrigin(0.5);
    this.add(titulo);

    // Cadeado se bloqueada
    if (this.config.bloqueada) {
      const cadeado = this.scene.add.text(0, -60, '🔒', {
        fontSize: '32px'
      }).setOrigin(0.5);
      this.add(cadeado);
    }
  }

  private criarEfeitos() {
    // Partículas douradas ao redor do anel (DESABILITADO por enquanto)
    // const particles = this.scene.add.particles(0, 20, 'particle', {
    //   speed: { min: 10, max: 30 },
    //   scale: { start: 0.3, end: 0 },
    //   blendMode: 'ADD',
    //   lifespan: 1000,
    //   frequency: 100,
    //   tint: 0xffd700,
    //   emitting: false
    // });
    // this.add(particles);
    // this.brilho = particles.emitters.getByIndex(0) as Phaser.GameObjects.Particles.ParticleEmitter;

    // Pulsar o anel de ouro constantemente
    this.scene.tweens.add({
      targets: this.anelOuro,
      scaleX: 1.2,
      scaleY: 1.2,
      alpha: 0.7,
      duration: 1000,
      yoyo: true,
      repeat: -1,
      ease: 'Sine.easeInOut'
    });
  }

  private criarTextoInteracao() {
    this.texto = this.scene.add.text(0, 120, '', {
      fontSize: '18px',
      color: '#fff',
      backgroundColor: '#6366f1',
      padding: { x: 15, y: 8 },
      align: 'center'
    }).setOrigin(0.5).setVisible(false);
    this.add(this.texto);
  }

  /**
   * Chamado quando jogador se aproxima
   */
  public mostrarOpcaoInteracao() {
    if (this.emAnimacao || this.estaAberta) return;

    this.jogadorProximo = true;

    if (this.config.bloqueada) {
      this.texto.setText(`🔒 Bloqueado\nRequer ${this.config.requisitoXP} XP`);
      this.texto.setBackgroundColor('#ef4444');
    } else {
      this.texto.setText('💫 Pressione ENTER ou ESPAÇO\n' + this.config.descricao);
      this.texto.setBackgroundColor('#6366f1');
      
      // Intensificar brilho (desabilitado por enquanto)
      // this.brilho.start();
    }

    this.texto.setVisible(true);

    // Animar o texto
    this.scene.tweens.add({
      targets: this.texto,
      y: 100,
      duration: 300,
      ease: 'Back.easeOut'
    });
  }

  /**
   * Chamado quando jogador se afasta
   */
  public esconderOpcaoInteracao() {
    this.jogadorProximo = false;
    
    this.scene.tweens.add({
      targets: this.texto,
      y: 120,
      alpha: 0,
      duration: 200,
      onComplete: () => {
        this.texto.setVisible(false);
        this.texto.setAlpha(1);
      }
    });

    // this.brilho.stop();
  }

  /**
   * ANIMAÇÃO COMPLETA DE ABERTURA DA PORTA
   */
  public async abrirPorta(jogador: Phaser.GameObjects.Sprite): Promise<void> {
    if (this.config.bloqueada || this.emAnimacao) return;

    this.emAnimacao = true;
    this.texto.setVisible(false);
    // this.brilho.stop();

    // 1. JOGADOR CAMINHA ATÉ A PORTA
    await this.animarJogadorAproximando(jogador);

    // 2. JOGADOR SEGURA O ANEL
    await this.animarSegurarAnel(jogador);

    // 3. PORTA ABRE
    await this.animarPortaAbrindo();

    // 4. LUZ MISTERIOSA APARECE
    await this.animarLuzInterior();

    // 5. JOGADOR ENTRA
    await this.animarJogadorEntrando(jogador);

    // 6. TRANSIÇÃO DE CENA
    await this.transicaoCena();

    this.emAnimacao = false;
    this.estaAberta = true;
  }

  private animarJogadorAproximando(jogador: Phaser.GameObjects.Sprite): Promise<void> {
    return new Promise((resolve) => {
      // Calcular posição em frente à porta
      const posicaoFinal = {
        x: this.x,
        y: this.y + 100
      };

      this.scene.tweens.add({
        targets: jogador,
        x: posicaoFinal.x,
        y: posicaoFinal.y,
        duration: 500,
        ease: 'Power2',
        onComplete: () => {
          resolve();
        }
      });
    });
  }

  private animarSegurarAnel(jogador: Phaser.GameObjects.Sprite): Promise<void> {
    return new Promise((resolve) => {
      // Jogador levanta o braço (simular com escala)
      this.scene.tweens.add({
        targets: jogador,
        scaleY: 1.1,
        y: jogador.y - 10,
        duration: 300,
        yoyo: true,
        onStart: () => {
          // Efeito de brilho intenso no anel
          this.scene.tweens.add({
            targets: this.anelOuro,
            scale: 2,
            alpha: 0,
            duration: 500,
            ease: 'Power2'
          });

          // Partículas douradas explodem (desabilitado)
          // this.brilho.explode(30, this.anelOuro.x + this.x, this.anelOuro.y + this.y);

          // Som de sino mágico
          // this.scene.sound.play('bell-magic');
        },
        onComplete: () => {
          resolve();
        }
      });
    });
  }

  private animarPortaAbrindo(): Promise<void> {
    return new Promise((resolve) => {
      // Som de porta rangendo
      // this.scene.sound.play('door-creak');

      // Porta abre (escala em X diminui, simula abertura lateral)
      this.scene.tweens.add({
        targets: this.porta,
        scaleX: 0.1,
        x: -50,
        duration: 1500,
        ease: 'Power2.easeInOut'
      });

      // Moldura treme levemente
      this.scene.tweens.add({
        targets: this,
        angle: -2,
        duration: 100,
        yoyo: true,
        repeat: 5,
        onComplete: () => {
          this.setAngle(0);
          resolve();
        }
      });
    });
  }

  private animarLuzInterior(): Promise<void> {
    return new Promise((resolve) => {
      // Luz dourada vem de dentro
      const luz = this.scene.add.rectangle(0, 0, 100, 180, 0xffd700, 0);
      this.add(luz);

      this.scene.tweens.add({
        targets: luz,
        alpha: 0.6,
        scaleX: 1.5,
        duration: 800,
        ease: 'Sine.easeOut'
      });

      // Raios de luz
      for (let i = 0; i < 5; i++) {
        const raio = this.scene.add.rectangle(
          Phaser.Math.Between(-30, 30),
          0,
          10,
          200,
          0xffed4e,
          0.8
        );
        raio.setRotation(Phaser.Math.Between(-30, 30) * Math.PI / 180);
        this.add(raio);

        this.scene.tweens.add({
          targets: raio,
          alpha: 0,
          scaleY: 2,
          duration: 1000,
          delay: i * 100
        });
      }

      setTimeout(() => resolve(), 1000);
    });
  }

  private animarJogadorEntrando(jogador: Phaser.GameObjects.Sprite): Promise<void> {
    return new Promise((resolve) => {
      // Jogador caminha para frente e diminui (perspectiva)
      this.scene.tweens.add({
        targets: jogador,
        y: this.y,
        scaleX: 0.5,
        scaleY: 0.5,
        alpha: 0,
        duration: 800,
        ease: 'Power2.easeIn',
        onComplete: () => {
          resolve();
        }
      });
    });
  }

  private transicaoCena(): Promise<void> {
    return new Promise((resolve) => {
      // Fade para preto com efeito de portal
      const overlay = this.scene.add.rectangle(
        this.scene.cameras.main.centerX,
        this.scene.cameras.main.centerY,
        this.scene.cameras.main.width,
        this.scene.cameras.main.height,
        0x000000,
        0
      );
      overlay.setScrollFactor(0);
      overlay.setDepth(1000);

      this.scene.tweens.add({
        targets: overlay,
        alpha: 1,
        duration: 500,
        onComplete: () => {
          // Mudar de cena
          this.scene.scene.start(this.config.destino.cena, this.config.destino.dados);
          resolve();
        }
      });
    });
  }

  /**
   * Verifica se pode interagir
   */
  public podeInteragir(): boolean {
    return this.jogadorProximo && !this.config.bloqueada && !this.emAnimacao;
  }

  /**
   * Desbloquear porta
   */
  public desbloquear() {
    this.config.bloqueada = false;
    
    // Remover cadeado com animação
    const children = this.getAll();
    children.forEach((child: any) => {
      if (child.text === '🔒') {
        this.scene.tweens.add({
          targets: child,
          alpha: 0,
          scale: 2,
          duration: 500,
          onComplete: () => {
            child.destroy();
          }
        });
      }
    });

    // Efeito de desbloqueio (desabilitado por enquanto)
    // this.brilho.explode(50, this.x, this.y);
    // this.scene.sound.play('unlock');
  }
}