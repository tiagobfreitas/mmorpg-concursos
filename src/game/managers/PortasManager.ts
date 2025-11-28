/**
 * 🚪 GERENCIADOR DE PORTAS
 * 
 * Controla todas as portas do metaverso
 * Cada local tem sua porta específica
 */

import { PortaMagica, PortaConfig } from '../entities/PortaMagica';
import { edificiosEducacionais } from '../../data/edificiosEducacionais';
import { comercios } from '../../data/comercios';

export class PortasManager {
  private scene: Phaser.Scene;
  private portas: Map<string, PortaMagica> = new Map();
  private jogador!: Phaser.GameObjects.Sprite;
  private teclaE!: Phaser.Input.Keyboard.Key;
  private teclaEnter!: Phaser.Input.Keyboard.Key;
  private teclaEspaco!: Phaser.Input.Keyboard.Key;
  private portaMaisProxima: PortaMagica | null = null;

  constructor(scene: Phaser.Scene, jogador: Phaser.GameObjects.Sprite) {
    this.scene = scene;
    this.jogador = jogador;
    this.teclaE = this.scene.input.keyboard!.addKey('E');
    this.teclaEnter = this.scene.input.keyboard!.addKey('ENTER');
    this.teclaEspaco = this.scene.input.keyboard!.addKey('SPACE');

    this.criarTodasAsPortas();
    this.configurarDeteccao();
  }

  /**
   * Criar portas para TODOS os locais
   */
  private criarTodasAsPortas() {
    // PORTAS DOS EDIFÍCIOS EDUCACIONAIS (12)
    edificiosEducacionais.forEach((edificio, index) => {
      const porta = new PortaMagica(this.scene, {
        id: edificio.id,
        x: edificio.posicao.x,
        y: edificio.posicao.y,
        destino: {
          cena: 'EdificioEducacionalScene',
          dados: { edificioId: edificio.id }
        },
        titulo: edificio.nome,
        descricao: edificio.descricao,
        bloqueada: false,
        requisitoXP: 0
      });

      this.portas.set(edificio.id, porta);
    });

    // PORTAS DOS COMÉRCIOS (34)
    comercios.forEach((comercio, index) => {
      const porta = new PortaMagica(this.scene, {
        id: comercio.id,
        x: comercio.posicao.x,
        y: comercio.posicao.y,
        destino: {
          cena: 'ComercioScene',
          dados: { comercioId: comercio.id }
        },
        titulo: comercio.nome,
        descricao: comercio.descricao,
        bloqueada: comercio.missao.recompensa.xp > 500, // Bloquear missões avançadas
        requisitoXP: comercio.missao.recompensa.xp > 500 ? 1000 : 0
      });

      this.portas.set(comercio.id, porta);
    });

    // PORTAS ESPECIAIS
    this.criarPortasEspeciais();
  }

  /**
   * Portas especiais (casa, administração, etc)
   */
  private criarPortasEspeciais() {
    // PORTA DA CASA DO JOGADOR
    const portaCasa = new PortaMagica(this.scene, {
      id: 'minha-casa',
      x: 100,
      y: 100,
      destino: {
        cena: 'CasaScene',
        dados: {}
      },
      titulo: '🏠 Minha Casa',
      descricao: 'Seu espaço pessoal',
      bloqueada: false
    });
    this.portas.set('minha-casa', portaCasa);

    // PORTA DO PAINEL ADMIN (B2B)
    const portaAdmin = new PortaMagica(this.scene, {
      id: 'painel-admin',
      x: 2000,
      y: 100,
      destino: {
        cena: 'AdminScene',
        dados: {}
      },
      titulo: '⚙️ Painel Administrativo',
      descricao: 'Gestão B2B',
      bloqueada: true,
      requisitoXP: 10000
    });
    this.portas.set('painel-admin', portaAdmin);

    // PORTA DO RANKING
    const portaRanking = new PortaMagica(this.scene, {
      id: 'ranking',
      x: 300,
      y: 100,
      destino: {
        cena: 'RankingScene',
        dados: {}
      },
      titulo: '🏆 Hall da Fama',
      descricao: 'Ranking dos melhores',
      bloqueada: false
    });
    this.portas.set('ranking', portaRanking);

    // PORTA DO SIMULADO COMPLETO
    const portaSimulado = new PortaMagica(this.scene, {
      id: 'simulado-completo',
      x: 500,
      y: 100,
      destino: {
        cena: 'SimuladoScene',
        dados: {}
      },
      titulo: '📝 Simulado Completo',
      descricao: 'Teste seus conhecimentos',
      bloqueada: false
    });
    this.portas.set('simulado-completo', portaSimulado);

    // PORTA DA LOJA DE ITENS
    const portaLoja = new PortaMagica(this.scene, {
      id: 'loja',
      x: 700,
      y: 100,
      destino: {
        cena: 'LojaScene',
        dados: {}
      },
      titulo: '🛍️ Loja Ninja',
      descricao: 'Compre itens e roupas',
      bloqueada: false
    });
    this.portas.set('loja', portaLoja);
  }

  /**
   * Detectar proximidade com portas
   */
  private configurarDeteccao() {
    this.scene.events.on('update', () => {
      this.verificarProximidadePortas();
      this.verificarInteracao();
    });
  }

  private verificarProximidadePortas() {
    this.portas.forEach((porta, id) => {
      const distancia = Phaser.Math.Distance.Between(
        this.jogador.x,
        this.jogador.y,
        porta.x,
        porta.y
      );

      // Raio de detecção: 150 pixels
      if (distancia < 150) {
        porta.mostrarOpcaoInteracao();
        this.portaMaisProxima = porta;
      } else {
        porta.esconderOpcaoInteracao();
      }
    });
  }

  private verificarInteracao() {
    // Se apertou E
    if (Phaser.Input.Keyboard.JustDown(this.teclaE) || 
        Phaser.Input.Keyboard.JustDown(this.teclaEnter) || 
        Phaser.Input.Keyboard.JustDown(this.teclaEspaco)) {
      // Verificar qual porta está próxima
      if (this.portaMaisProxima && this.portaMaisProxima.podeInteragir()) {
        this.portaMaisProxima.abrirPorta(this.jogador);
      }
    }
  }

  /**
   * Desbloquear porta específica
   */
  public desbloquearPorta(portaId: string) {
    const porta = this.portas.get(portaId);
    if (porta) {
      porta.desbloquear();
    }
  }

  /**
   * Obter todas as portas
   */
  public getTodasPortas(): PortaMagica[] {
    return Array.from(this.portas.values());
  }

  /**
   * Obter porta específica
   */
  public getPorta(id: string): PortaMagica | undefined {
    return this.portas.get(id);
  }
}