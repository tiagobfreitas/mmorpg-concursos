/**
 * 🏪 COMÉRCIOS DO METAVERSO
 * 
 * 34 estabelecimentos comerciais
 * Cada um oferece 1 missão de 50 questões
 */

export interface Comercio {
  id: string;
  nome: string;
  categoria: 'automotivo' | 'saude' | 'comercio' | 'publico' | 'seguranca' | 'comunicacao' | 'tecnico' | 'educacao';
  emoji: string;
  imagemReal: string;
  descricao: string;
  posicao: { x: number; y: number };
  npc: {
    nome: string;
    avatar: string;
    dialogo: string;
  };
  missao: {
    titulo: string;
    descricao: string;
    totalQuestoes: 50;
    recompensa: {
      xp: number;
      moedas: number;
      item?: string;
      uniforme?: string;
    };
  };
}

export const comercios: Comercio[] = [
  // AUTOMOTIVO
  {
    id: 'mecanico-carros',
    nome: 'Oficina Mecânica Auto',
    categoria: 'automotivo',
    emoji: '🚗',
    imagemReal: '/comercios/mecanico-carros.jpg',
    descricao: 'Conserte carros e aprenda mecânica automotiva',
    posicao: { x: 200, y: 800 },
    npc: {
      nome: 'Seu João Mecânico',
      avatar: '/npcs/mecanico.png',
      dialogo: 'Quer aprender sobre motores? Responda 50 questões!'
    },
    missao: {
      titulo: 'Aprendiz de Mecânico',
      descricao: 'Complete 50 questões sobre mecânica automotiva',
      totalQuestoes: 50,
      recompensa: { xp: 500, moedas: 200, item: 'Chave Inglesa Dourada', uniforme: 'Macacão de Mecânico' }
    }
  },

  {
    id: 'mecanico-motos',
    nome: 'Oficina Mecânica Motos',
    categoria: 'automotivo',
    emoji: '🏍️',
    imagemReal: '/comercios/mecanico-motos.jpg',
    descricao: 'Especialista em motos',
    posicao: { x: 300, y: 800 },
    npc: {
      nome: 'Carlos Motoqueiro',
      avatar: '/npcs/motoqueiro.png',
      dialogo: 'Motos são minha paixão! Vamos estudar?'
    },
    missao: {
      titulo: 'Mestre das Motos',
      descricao: 'Complete 50 questões sobre moto-mecânica',
      totalQuestoes: 50,
      recompensa: { xp: 500, moedas: 200, item: 'Capacete Profissional', uniforme: 'Jaqueta de Couro' }
    }
  },

  // SAÚDE
  {
    id: 'farmacia',
    nome: 'Farmácia Popular',
    categoria: 'saude',
    emoji: '💊',
    imagemReal: '/comercios/farmacia.jpg',
    descricao: 'Aprenda sobre medicamentos e saúde',
    posicao: { x: 200, y: 400 },
    npc: {
      nome: 'Dra. Ana Farmacêutica',
      avatar: '/npcs/farmaceutica.png',
      dialogo: 'Saúde é conhecimento! Vamos estudar medicamentos?'
    },
    missao: {
      titulo: 'Farmacêutico Júnior',
      descricao: 'Complete 50 questões sobre farmacologia',
      totalQuestoes: 50,
      recompensa: { xp: 600, moedas: 250, item: 'Kit de Primeiros Socorros', uniforme: 'Jaleco Branco' }
    }
  },

  {
    id: 'hospital',
    nome: 'Hospital Central',
    categoria: 'saude',
    emoji: '🏥',
    imagemReal: '/comercios/hospital.jpg',
    descricao: 'Aprenda primeiros socorros e saúde',
    posicao: { x: 300, y: 400 },
    npc: {
      nome: 'Dr. Pedro Médico',
      avatar: '/npcs/medico.png',
      dialogo: 'Salvar vidas começa com conhecimento!'
    },
    missao: {
      titulo: 'Socorrista Expert',
      descricao: 'Complete 50 questões sobre saúde e primeiros socorros',
      totalQuestoes: 50,
      recompensa: { xp: 700, moedas: 300, item: 'Estetoscópio', uniforme: 'Scrubs Médico' }
    }
  },

  // SEGURANÇA
  {
    id: 'pm-rj',
    nome: 'Academia de Polícia Militar',
    categoria: 'seguranca',
    emoji: '👮',
    imagemReal: '/comercios/pm-rj.jpg',
    descricao: 'Prepare-se para o concurso da PM-RJ',
    posicao: { x: 500, y: 100 },
    npc: {
      nome: 'Sargento Silva',
      avatar: '/npcs/pm.png',
      dialogo: 'Quer ser PM? Mostre seu preparo!'
    },
    missao: {
      titulo: 'Cadete PM-RJ',
      descricao: 'Complete 50 questões do concurso PM-RJ',
      totalQuestoes: 50,
      recompensa: { xp: 1000, moedas: 500, item: 'Distintivo PM', uniforme: 'Farda PM-RJ' }
    }
  },

  {
    id: 'policia-federal',
    nome: 'Polícia Federal',
    categoria: 'seguranca',
    emoji: '🚓',
    imagemReal: '/comercios/pf.jpg',
    descricao: 'Prepare-se para o concurso da PF',
    posicao: { x: 600, y: 100 },
    npc: {
      nome: 'Agente Santos',
      avatar: '/npcs/pf.png',
      dialogo: 'PF é elite! Está preparado?'
    },
    missao: {
      titulo: 'Agente Federal',
      descricao: 'Complete 50 questões do concurso PF',
      totalQuestoes: 50,
      recompensa: { xp: 1200, moedas: 600, item: 'Distintivo PF', uniforme: 'Colete PF' }
    }
  },

  {
    id: 'policia-civil',
    nome: 'Polícia Civil',
    categoria: 'seguranca',
    emoji: '🔍',
    imagemReal: '/comercios/pc.jpg',
    descricao: 'Prepare-se para o concurso da PC',
    posicao: { x: 700, y: 100 },
    npc: {
      nome: 'Delegado Pereira',
      avatar: '/npcs/pc.png',
      dialogo: 'Investigação requer conhecimento!'
    },
    missao: {
      titulo: 'Investigador PC',
      descricao: 'Complete 50 questões do concurso PC',
      totalQuestoes: 50,
      recompensa: { xp: 1100, moedas: 550, item: 'Distintivo PC', uniforme: 'Terno Investigador' }
    }
  },

  {
    id: 'cbm-rj',
    nome: 'Corpo de Bombeiros',
    categoria: 'seguranca',
    emoji: '🚒',
    imagemReal: '/comercios/cbm.jpg',
    descricao: 'Prepare-se para o concurso CBM-RJ',
    posicao: { x: 800, y: 100 },
    npc: {
      nome: 'Capitão Oliveira',
      avatar: '/npcs/bombeiro.png',
      dialogo: 'Bombeiro salva vidas! Vamos estudar?'
    },
    missao: {
      titulo: 'Soldado Bombeiro',
      descricao: 'Complete 50 questões do concurso CBM-RJ',
      totalQuestoes: 50,
      recompensa: { xp: 1000, moedas: 500, item: 'Capacete de Bombeiro', uniforme: 'Farda CBM-RJ' }
    }
  },

  // PÚBLICO
  {
    id: 'inss',
    nome: 'INSS - Previdência Social',
    categoria: 'publico',
    emoji: '📋',
    imagemReal: '/comercios/inss.jpg',
    descricao: 'Aprenda sobre previdência social',
    posicao: { x: 500, y: 500 },
    npc: {
      nome: 'Maria Atendente',
      avatar: '/npcs/inss.png',
      dialogo: 'Previdência é direito de todos!'
    },
    missao: {
      titulo: 'Especialista INSS',
      descricao: 'Complete 50 questões sobre previdência social',
      totalQuestoes: 50,
      recompensa: { xp: 800, moedas: 400, item: 'Selo INSS', uniforme: 'Terno Social' }
    }
  },

  {
    id: 'prefeitura',
    nome: 'Prefeitura Municipal',
    categoria: 'publico',
    emoji: '🏛️',
    imagemReal: '/comercios/prefeitura.jpg',
    descricao: 'Administração pública e cidadania',
    posicao: { x: 600, y: 500 },
    npc: {
      nome: 'Prefeito Roberto',
      avatar: '/npcs/prefeito.png',
      dialogo: 'Servir o povo é uma honra!'
    },
    missao: {
      titulo: 'Servidor Público',
      descricao: 'Complete 50 questões de administração pública',
      totalQuestoes: 50,
      recompensa: { xp: 900, moedas: 450, item: 'Carimbo Oficial', uniforme: 'Terno Executivo' }
    }
  },

  // TÉCNICO
  {
    id: 'refrigeracao',
    nome: 'Refrigeração e Climatização',
    categoria: 'tecnico',
    emoji: '❄️',
    imagemReal: '/comercios/refrigeracao.jpg',
    descricao: 'Aprenda sobre ar condicionado e refrigeração',
    posicao: { x: 200, y: 1000 },
    npc: {
      nome: 'Técnico Marcos',
      avatar: '/npcs/tecnico.png',
      dialogo: 'Frio na medida certa! Vamos estudar?'
    },
    missao: {
      titulo: 'Técnico em Refrigeração',
      descricao: 'Complete 50 questões sobre climatização',
      totalQuestoes: 50,
      recompensa: { xp: 600, moedas: 300, item: 'Termômetro Digital', uniforme: 'Uniforme Técnico' }
    }
  },

  // COMÉRCIO
  {
    id: 'mercado',
    nome: 'Supermercado Central',
    categoria: 'comercio',
    emoji: '🏪',
    imagemReal: '/comercios/mercado.jpg',
    descricao: 'Matemática financeira e gestão',
    posicao: { x: 400, y: 600 },
    npc: {
      nome: 'Gerente Paula',
      avatar: '/npcs/gerente.png',
      dialogo: 'Negócios são números! Vamos calcular?'
    },
    missao: {
      titulo: 'Gerente de Loja',
      descricao: 'Complete 50 questões de matemática financeira',
      totalQuestoes: 50,
      recompensa: { xp: 500, moedas: 250, item: 'Calculadora Profissional', uniforme: 'Camisa de Gerente' }
    }
  },

  {
    id: 'jornal',
    nome: 'Jornal Cidade Ninja',
    categoria: 'comunicacao',
    emoji: '📰',
    imagemReal: '/comercios/jornal.jpg',
    descricao: 'Redação e jornalismo',
    posicao: { x: 700, y: 700 },
    npc: {
      nome: 'Jornalista Laura',
      avatar: '/npcs/jornalista.png',
      dialogo: 'Notícia boa é notícia bem escrita!'
    },
    missao: {
      titulo: 'Repórter Expert',
      descricao: 'Complete 50 questões de redação e jornalismo',
      totalQuestoes: 50,
      recompensa: { xp: 700, moedas: 350, item: 'Câmera Profissional', uniforme: 'Terno de Repórter' }
    }
  },

  // ... Adicione os outros 20 comércios seguindo o mesmo padrão!
];
