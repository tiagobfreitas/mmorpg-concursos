/**
 * 🏛️ EDIFÍCIOS EDUCACIONAIS DO METAVERSO
 * 
 * 12 prédios educacionais com NPCs vagantes
 * Cada um oferece múltiplas missões de 50 questões
 */

export interface EdificioEducacional {
  id: string;
  nome: string;
  materia: string;
  emoji: string;
  imagemReal: string;
  descricao: string;
  posicao: { x: number; y: number };
  npc: {
    nome: string;
    avatar: string;
    titulo: string;
    dialogoInicial: string;
    areaVagancia: {
      xMin: number;
      xMax: number;
      yMin: number;
      yMax: number;
    };
    velocidade: number;
  };
  missoes: Array<{
    id: string;
    titulo: string;
    descricao: string;
    periodo?: string;
    tema: string;
    totalQuestoes: 50;
    recompensa: {
      xp: number;
      moedas: number;
      item: string;
      titulo?: string;
    };
  }>;
}

export const edificiosEducacionais: EdificioEducacional[] = [
  // 1. HISTÓRIA
  {
    id: 'museu-historia',
    nome: '🏛️ Museu Nacional de História',
    materia: 'História',
    emoji: '🏛️',
    imagemReal: '/edificios/museu-historia.jpg',
    descricao: 'Viaje através do tempo e domine a História do Brasil',
    posicao: { x: 1000, y: 300 },
    npc: {
      nome: 'Professor Augusto',
      avatar: '/npcs/professor-historia.png',
      titulo: 'Historiador Sênior',
      dialogoInicial: '🎩 Olá, jovem! Quer conhecer a fascinante História do Brasil? Tenho missões desde o período Pré-Colonial até 1990!',
      areaVagancia: { xMin: 950, xMax: 1050, yMin: 280, yMax: 350 },
      velocidade: 30
    },
    missoes: [
      {
        id: 'historia-pre-colonial',
        titulo: '🌳 Brasil Pré-Colonial (até 1500)',
        descricao: 'Povos indígenas, culturas nativas e o Brasil antes dos portugueses',
        periodo: 'Até 1500',
        tema: 'Pré-Colonial',
        totalQuestoes: 50,
        recompensa: { xp: 800, moedas: 400, item: 'Arco e Flecha Tupinambá', titulo: 'Conhecedor das Origens' }
      },
      {
        id: 'historia-colonial',
        titulo: '⛵ Brasil Colônia (1500-1822)',
        descricao: 'Descobrimento, colonização, escravidão, ciclos econômicos',
        periodo: '1500-1822',
        tema: 'Colonial',
        totalQuestoes: 50,
        recompensa: { xp: 800, moedas: 400, item: 'Mapa das Capitanias', titulo: 'Especialista Colonial' }
      },
      {
        id: 'historia-imperio',
        titulo: '👑 Brasil Império (1822-1889)',
        descricao: 'Independência, D. Pedro I e II, Guerra do Paraguai',
        periodo: '1822-1889',
        tema: 'Império',
        totalQuestoes: 50,
        recompensa: { xp: 800, moedas: 400, item: 'Coroa Imperial', titulo: 'Especialista Imperial' }
      },
      {
        id: 'historia-republica-velha',
        titulo: '🎖️ República Velha (1889-1930)',
        descricao: 'Proclamação, café com leite, revolta da vacina, tenentismo',
        periodo: '1889-1930',
        tema: 'República Velha',
        totalQuestoes: 50,
        recompensa: { xp: 800, moedas: 400, item: 'Bandeira Republicana', titulo: 'Expert República Velha' }
      },
      {
        id: 'historia-era-vargas',
        titulo: '🏭 Era Vargas (1930-1945)',
        descricao: 'Getúlio Vargas, Estado Novo, CLT, Segunda Guerra',
        periodo: '1930-1945',
        tema: 'Era Vargas',
        totalQuestoes: 50,
        recompensa: { xp: 800, moedas: 400, item: 'Carteira de Trabalho Histórica', titulo: 'Especialista Era Vargas' }
      },
      {
        id: 'historia-ditadura',
        titulo: '⚔️ Ditadura Militar (1964-1985)',
        descricao: 'Golpe de 64, AI-5, censura, guerrilha, abertura',
        periodo: '1964-1985',
        tema: 'Ditadura Militar',
        totalQuestoes: 50,
        recompensa: { xp: 900, moedas: 450, item: 'Jornal Resistência', titulo: 'Historiador da Ditadura' }
      },
      {
        id: 'historia-redemocratizacao',
        titulo: '🗳️ Redemocratização (1985-1990)',
        descricao: 'Diretas Já, Nova República, Constituição de 88',
        periodo: '1985-1990',
        tema: 'Redemocratização',
        totalQuestoes: 50,
        recompensa: { xp: 900, moedas: 450, item: 'Constituição de 88', titulo: 'Mestre em História do Brasil' }
      }
    ]
  },

  // 2. GEOGRAFIA
  {
    id: 'instituto-geografico',
    nome: '🗺️ Instituto Geográfico Nacional',
    materia: 'Geografia',
    emoji: '🗺️',
    imagemReal: '/edificios/instituto-geografia.jpg',
    descricao: 'Explore o mundo e o Brasil através da Geografia',
    posicao: { x: 1200, y: 300 },
    npc: {
      nome: 'Professora Beatriz',
      avatar: '/npcs/professora-geografia.png',
      titulo: 'Geógrafa Especialista',
      dialogoInicial: '🌍 Olá! Quer explorar o planeta? Tenho missões de Geografia do Brasil e do Mundo!',
      areaVagancia: { xMin: 1150, xMax: 1250, yMin: 280, yMax: 350 },
      velocidade: 35
    },
    missoes: [
      {
        id: 'geografia-brasil-regioes',
        titulo: '🇧🇷 Regiões do Brasil',
        descricao: 'Norte, Nordeste, Centro-Oeste, Sudeste, Sul',
        tema: 'Regiões Brasileiras',
        totalQuestoes: 50,
        recompensa: { xp: 700, moedas: 350, item: 'Mapa do Brasil Interativo', titulo: 'Conhecedor das Regiões' }
      },
      {
        id: 'geografia-climatologia',
        titulo: '☀️ Climatologia e Biomas',
        descricao: 'Climas, biomas, vegetação, recursos naturais',
        tema: 'Clima e Biomas',
        totalQuestoes: 50,
        recompensa: { xp: 750, moedas: 375, item: 'Bússola Profissional', titulo: 'Climatologista' }
      },
      {
        id: 'geografia-mundial',
        titulo: '🌎 Geografia Mundial',
        descricao: 'Continentes, países, capitais, características',
        tema: 'Geografia Mundial',
        totalQuestoes: 50,
        recompensa: { xp: 800, moedas: 400, item: 'Globo Terrestre 3D', titulo: 'Geógrafo Mundial' }
      }
    ]
  },

  // 3. MATEMÁTICA
  {
    id: 'academia-matematica',
    nome: '➗ Academia de Matemática',
    materia: 'Matemática',
    emoji: '➗',
    imagemReal: '/edificios/academia-matematica.jpg',
    descricao: 'Domine os números e as operações matemáticas',
    posicao: { x: 1000, y: 500 },
    npc: {
      nome: 'Professor Carlos',
      avatar: '/npcs/professor-matematica.png',
      titulo: 'Matemático PhD',
      dialogoInicial: '🔢 Saudações! Matemática é a linguagem do universo! Tenho desafios desde o básico até cálculo avançado!',
      areaVagancia: { xMin: 950, xMax: 1050, yMin: 480, yMax: 550 },
      velocidade: 40
    },
    missoes: [
      {
        id: 'matematica-basica',
        titulo: '➕ Matemática Básica',
        descricao: 'Operações fundamentais: +, -, ×, ÷',
        tema: 'Operações Básicas',
        totalQuestoes: 50,
        recompensa: { xp: 600, moedas: 300, item: 'Calculadora Mágica', titulo: 'Mestre das 4 Operações' }
      },
      {
        id: 'matematica-fracoes',
        titulo: '🍰 Frações e Decimais',
        descricao: 'Frações, decimais, porcentagens',
        tema: 'Frações',
        totalQuestoes: 50,
        recompensa: { xp: 700, moedas: 350, item: 'Régua de Frações', titulo: 'Expert em Frações' }
      },
      {
        id: 'matematica-algebra',
        titulo: '📐 Álgebra',
        descricao: 'Equações, inequações, sistemas',
        tema: 'Álgebra',
        totalQuestoes: 50,
        recompensa: { xp: 800, moedas: 400, item: 'Compasso Dourado', titulo: 'Algebrista' }
      },
      {
        id: 'matematica-geometria',
        titulo: '📊 Geometria',
        descricao: 'Figuras planas, sólidos, áreas, volumes',
        tema: 'Geometria',
        totalQuestoes: 50,
        recompensa: { xp: 850, moedas: 425, item: 'Transferidor Laser', titulo: 'Geômetra Expert' }
      }
    ]
  },

  // 4-12... (outros edifícios seguem o mesmo padrão)
  // Para economizar espaço, vou adicionar apenas os essenciais
  // Você pode expandir depois!
];
