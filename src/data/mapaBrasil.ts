/**
 * 🇧🇷 MAPA DO BRASIL - ESTRUTURA GEOGRÁFICA
 * 
 * Coordenadas proporcionais para criar mapa visual do Brasil
 * Escala: 1 pixel = ~10km
 */

export interface Estado {
  sigla: string;
  nome: string;
  regiao: 'Norte' | 'Nordeste' | 'Centro-Oeste' | 'Sudeste' | 'Sul';
  cor: string;
  poligono: { x: number; y: number }[]; // Polígono simplificado do estado
  capital: {
    nome: string;
    x: number;
    y: number;
  };
  cidades: {
    nome: string;
    x: number;
    y: number;
    tipo: 'capital' | 'grande' | 'media';
  }[];
}

/**
 * Mapa simplificado do Brasil
 * Coordenadas baseadas em proporção visual
 * Origem (0,0) = canto superior esquerdo
 */
export const estadosBrasil: Estado[] = [
  // ========== REGIÃO NORTE ==========
  {
    sigla: 'RR',
    nome: 'Roraima',
    regiao: 'Norte',
    cor: '#10b981', // Verde
    poligono: [
      { x: 250, y: 50 },
      { x: 350, y: 50 },
      { x: 350, y: 200 },
      { x: 250, y: 200 }
    ],
    capital: {
      nome: 'Boa Vista',
      x: 300,
      y: 120
    },
    cidades: [
      { nome: 'Boa Vista', x: 300, y: 120, tipo: 'capital' }
    ]
  },
  {
    sigla: 'AM',
    nome: 'Amazonas',
    regiao: 'Norte',
    cor: '#059669',
    poligono: [
      { x: 100, y: 150 },
      { x: 400, y: 150 },
      { x: 400, y: 450 },
      { x: 100, y: 450 }
    ],
    capital: {
      nome: 'Manaus',
      x: 250,
      y: 300
    },
    cidades: [
      { nome: 'Manaus', x: 250, y: 300, tipo: 'capital' },
      { nome: 'Parintins', x: 280, y: 280, tipo: 'media' }
    ]
  },
  {
    sigla: 'PA',
    nome: 'Pará',
    regiao: 'Norte',
    cor: '#047857',
    poligono: [
      { x: 400, y: 150 },
      { x: 650, y: 150 },
      { x: 650, y: 450 },
      { x: 400, y: 450 }
    ],
    capital: {
      nome: 'Belém',
      x: 600,
      y: 320
    },
    cidades: [
      { nome: 'Belém', x: 600, y: 320, tipo: 'capital' },
      { nome: 'Santarém', x: 480, y: 280, tipo: 'grande' }
    ]
  },
  {
    sigla: 'AP',
    nome: 'Amapá',
    regiao: 'Norte',
    cor: '#065f46',
    poligono: [
      { x: 600, y: 50 },
      { x: 700, y: 50 },
      { x: 700, y: 250 },
      { x: 600, y: 250 }
    ],
    capital: {
      nome: 'Macapá',
      x: 650,
      y: 150
    },
    cidades: [
      { nome: 'Macapá', x: 650, y: 150, tipo: 'capital' }
    ]
  },
  {
    sigla: 'RO',
    nome: 'Rondônia',
    regiao: 'Norte',
    cor: '#34d399',
    poligono: [
      { x: 100, y: 450 },
      { x: 300, y: 450 },
      { x: 300, y: 600 },
      { x: 100, y: 600 }
    ],
    capital: {
      nome: 'Porto Velho',
      x: 200,
      y: 520
    },
    cidades: [
      { nome: 'Porto Velho', x: 200, y: 520, tipo: 'capital' }
    ]
  },
  {
    sigla: 'AC',
    nome: 'Acre',
    regiao: 'Norte',
    cor: '#6ee7b7',
    poligono: [
      { x: 50, y: 450 },
      { x: 100, y: 450 },
      { x: 100, y: 600 },
      { x: 50, y: 600 }
    ],
    capital: {
      nome: 'Rio Branco',
      x: 75,
      y: 520
    },
    cidades: [
      { nome: 'Rio Branco', x: 75, y: 520, tipo: 'capital' }
    ]
  },
  {
    sigla: 'TO',
    nome: 'Tocantins',
    regiao: 'Norte',
    cor: '#10b981',
    poligono: [
      { x: 500, y: 450 },
      { x: 650, y: 450 },
      { x: 650, y: 700 },
      { x: 500, y: 700 }
    ],
    capital: {
      nome: 'Palmas',
      x: 575,
      y: 580
    },
    cidades: [
      { nome: 'Palmas', x: 575, y: 580, tipo: 'capital' }
    ]
  },

  // ========== REGIÃO NORDESTE ==========
  {
    sigla: 'MA',
    nome: 'Maranhão',
    regiao: 'Nordeste',
    cor: '#f59e0b', // Laranja
    poligono: [
      { x: 550, y: 250 },
      { x: 700, y: 250 },
      { x: 700, y: 450 },
      { x: 550, y: 450 }
    ],
    capital: {
      nome: 'São Luís',
      x: 680,
      y: 280
    },
    cidades: [
      { nome: 'São Luís', x: 680, y: 280, tipo: 'capital' },
      { nome: 'Imperatriz', x: 600, y: 380, tipo: 'grande' }
    ]
  },
  {
    sigla: 'PI',
    nome: 'Piauí',
    regiao: 'Nordeste',
    cor: '#d97706',
    poligono: [
      { x: 650, y: 450 },
      { x: 750, y: 450 },
      { x: 750, y: 650 },
      { x: 650, y: 650 }
    ],
    capital: {
      nome: 'Teresina',
      x: 700,
      y: 520
    },
    cidades: [
      { nome: 'Teresina', x: 700, y: 520, tipo: 'capital' }
    ]
  },
  {
    sigla: 'CE',
    nome: 'Ceará',
    regiao: 'Nordeste',
    cor: '#f59e0b',
    poligono: [
      { x: 750, y: 400 },
      { x: 900, y: 400 },
      { x: 900, y: 550 },
      { x: 750, y: 550 }
    ],
    capital: {
      nome: 'Fortaleza',
      x: 850,
      y: 450
    },
    cidades: [
      { nome: 'Fortaleza', x: 850, y: 450, tipo: 'capital' },
      { nome: 'Juazeiro do Norte', x: 820, y: 520, tipo: 'media' }
    ]
  },
  {
    sigla: 'RN',
    nome: 'Rio Grande do Norte',
    regiao: 'Nordeste',
    cor: '#fb923c',
    poligono: [
      { x: 850, y: 520 },
      { x: 950, y: 520 },
      { x: 950, y: 600 },
      { x: 850, y: 600 }
    ],
    capital: {
      nome: 'Natal',
      x: 920,
      y: 550
    },
    cidades: [
      { nome: 'Natal', x: 920, y: 550, tipo: 'capital' }
    ]
  },
  {
    sigla: 'PB',
    nome: 'Paraíba',
    regiao: 'Nordeste',
    cor: '#ea580c',
    poligono: [
      { x: 850, y: 600 },
      { x: 950, y: 600 },
      { x: 950, y: 670 },
      { x: 850, y: 670 }
    ],
    capital: {
      nome: 'João Pessoa',
      x: 920,
      y: 630
    },
    cidades: [
      { nome: 'João Pessoa', x: 920, y: 630, tipo: 'capital' }
    ]
  },
  {
    sigla: 'PE',
    nome: 'Pernambuco',
    regiao: 'Nordeste',
    cor: '#f97316',
    poligono: [
      { x: 800, y: 650 },
      { x: 950, y: 650 },
      { x: 950, y: 750 },
      { x: 800, y: 750 }
    ],
    capital: {
      nome: 'Recife',
      x: 900,
      y: 700
    },
    cidades: [
      { nome: 'Recife', x: 900, y: 700, tipo: 'capital' },
      { nome: 'Caruaru', x: 850, y: 720, tipo: 'media' }
    ]
  },
  {
    sigla: 'AL',
    nome: 'Alagoas',
    regiao: 'Nordeste',
    cor: '#fdba74',
    poligono: [
      { x: 850, y: 750 },
      { x: 950, y: 750 },
      { x: 950, y: 830 },
      { x: 850, y: 830 }
    ],
    capital: {
      nome: 'Maceió',
      x: 920,
      y: 790
    },
    cidades: [
      { nome: 'Maceió', x: 920, y: 790, tipo: 'capital' }
    ]
  },
  {
    sigla: 'SE',
    nome: 'Sergipe',
    regiao: 'Nordeste',
    cor: '#fed7aa',
    poligono: [
      { x: 800, y: 750 },
      { x: 850, y: 750 },
      { x: 850, y: 850 },
      { x: 800, y: 850 }
    ],
    capital: {
      nome: 'Aracaju',
      x: 825,
      y: 800
    },
    cidades: [
      { nome: 'Aracaju', x: 825, y: 800, tipo: 'capital' }
    ]
  },
  {
    sigla: 'BA',
    nome: 'Bahia',
    regiao: 'Nordeste',
    cor: '#fb923c',
    poligono: [
      { x: 650, y: 700 },
      { x: 850, y: 700 },
      { x: 850, y: 1000 },
      { x: 650, y: 1000 }
    ],
    capital: {
      nome: 'Salvador',
      x: 800,
      y: 850
    },
    cidades: [
      { nome: 'Salvador', x: 800, y: 850, tipo: 'capital' },
      { nome: 'Feira de Santana', x: 780, y: 880, tipo: 'grande' },
      { nome: 'Vitória da Conquista', x: 720, y: 950, tipo: 'media' }
    ]
  },

  // ========== REGIÃO CENTRO-OESTE ==========
  {
    sigla: 'MT',
    nome: 'Mato Grosso',
    regiao: 'Centro-Oeste',
    cor: '#eab308', // Amarelo
    poligono: [
      { x: 300, y: 600 },
      { x: 500, y: 600 },
      { x: 500, y: 900 },
      { x: 300, y: 900 }
    ],
    capital: {
      nome: 'Cuiabá',
      x: 400,
      y: 750
    },
    cidades: [
      { nome: 'Cuiabá', x: 400, y: 750, tipo: 'capital' }
    ]
  },
  {
    sigla: 'MS',
    nome: 'Mato Grosso do Sul',
    regiao: 'Centro-Oeste',
    cor: '#ca8a04',
    poligono: [
      { x: 350, y: 900 },
      { x: 550, y: 900 },
      { x: 550, y: 1150 },
      { x: 350, y: 1150 }
    ],
    capital: {
      nome: 'Campo Grande',
      x: 450,
      y: 1020
    },
    cidades: [
      { nome: 'Campo Grande', x: 450, y: 1020, tipo: 'capital' },
      { nome: 'Dourados', x: 480, y: 1080, tipo: 'media' }
    ]
  },
  {
    sigla: 'GO',
    nome: 'Goiás',
    regiao: 'Centro-Oeste',
    cor: '#facc15',
    poligono: [
      { x: 500, y: 700 },
      { x: 650, y: 700 },
      { x: 650, y: 950 },
      { x: 500, y: 950 }
    ],
    capital: {
      nome: 'Goiânia',
      x: 575,
      y: 840
    },
    cidades: [
      { nome: 'Goiânia', x: 575, y: 840, tipo: 'capital' },
      { nome: 'Anápolis', x: 590, y: 820, tipo: 'grande' }
    ]
  },
  {
    sigla: 'DF',
    nome: 'Distrito Federal',
    regiao: 'Centro-Oeste',
    cor: '#fde047',
    poligono: [
      { x: 580, y: 780 },
      { x: 620, y: 780 },
      { x: 620, y: 820 },
      { x: 580, y: 820 }
    ],
    capital: {
      nome: 'Brasília',
      x: 600,
      y: 800
    },
    cidades: [
      { nome: 'Brasília', x: 600, y: 800, tipo: 'capital' }
    ]
  },

  // ========== REGIÃO SUDESTE ==========
  {
    sigla: 'MG',
    nome: 'Minas Gerais',
    regiao: 'Sudeste',
    cor: '#3b82f6', // Azul
    poligono: [
      { x: 650, y: 900 },
      { x: 850, y: 900 },
      { x: 850, y: 1100 },
      { x: 650, y: 1100 }
    ],
    capital: {
      nome: 'Belo Horizonte',
      x: 750,
      y: 1000
    },
    cidades: [
      { nome: 'Belo Horizonte', x: 750, y: 1000, tipo: 'capital' },
      { nome: 'Uberlândia', x: 680, y: 950, tipo: 'grande' },
      { nome: 'Juiz de Fora', x: 820, y: 1050, tipo: 'grande' }
    ]
  },
  {
    sigla: 'ES',
    nome: 'Espírito Santo',
    regiao: 'Sudeste',
    cor: '#2563eb',
    poligono: [
      { x: 850, y: 1000 },
      { x: 920, y: 1000 },
      { x: 920, y: 1150 },
      { x: 850, y: 1150 }
    ],
    capital: {
      nome: 'Vitória',
      x: 890,
      y: 1080
    },
    cidades: [
      { nome: 'Vitória', x: 890, y: 1080, tipo: 'capital' }
    ]
  },
  {
    sigla: 'RJ',
    nome: 'Rio de Janeiro',
    regiao: 'Sudeste',
    cor: '#60a5fa',
    poligono: [
      { x: 750, y: 1100 },
      { x: 880, y: 1100 },
      { x: 880, y: 1200 },
      { x: 750, y: 1200 }
    ],
    capital: {
      nome: 'Rio de Janeiro',
      x: 820,
      y: 1150
    },
    cidades: [
      { nome: 'Rio de Janeiro', x: 820, y: 1150, tipo: 'capital' },
      { nome: 'Niterói', x: 840, y: 1150, tipo: 'grande' },
      { nome: 'Campos dos Goytacazes', x: 860, y: 1080, tipo: 'media' }
    ]
  },
  {
    sigla: 'SP',
    nome: 'São Paulo',
    regiao: 'Sudeste',
    cor: '#1d4ed8',
    poligono: [
      { x: 550, y: 1050 },
      { x: 750, y: 1050 },
      { x: 750, y: 1250 },
      { x: 550, y: 1250 }
    ],
    capital: {
      nome: 'São Paulo',
      x: 680,
      y: 1170
    },
    cidades: [
      { nome: 'São Paulo', x: 680, y: 1170, tipo: 'capital' },
      { nome: 'Campinas', x: 700, y: 1150, tipo: 'grande' },
      { nome: 'Santos', x: 690, y: 1200, tipo: 'grande' },
      { nome: 'Ribeirão Preto', x: 710, y: 1080, tipo: 'grande' }
    ]
  },

  // ========== REGIÃO SUL ==========
  {
    sigla: 'PR',
    nome: 'Paraná',
    regiao: 'Sul',
    cor: '#ef4444', // Vermelho
    poligono: [
      { x: 500, y: 1150 },
      { x: 700, y: 1150 },
      { x: 700, y: 1350 },
      { x: 500, y: 1350 }
    ],
    capital: {
      nome: 'Curitiba',
      x: 600,
      y: 1240
    },
    cidades: [
      { nome: 'Curitiba', x: 600, y: 1240, tipo: 'capital' },
      { nome: 'Londrina', x: 650, y: 1200, tipo: 'grande' },
      { nome: 'Maringá', x: 630, y: 1180, tipo: 'grande' },
      { nome: 'Foz do Iguaçu', x: 500, y: 1300, tipo: 'media' }
    ]
  },
  {
    sigla: 'SC',
    nome: 'Santa Catarina',
    regiao: 'Sul',
    cor: '#dc2626',
    poligono: [
      { x: 550, y: 1350 },
      { x: 720, y: 1350 },
      { x: 720, y: 1470 },
      { x: 550, y: 1470 }
    ],
    capital: {
      nome: 'Florianópolis',
      x: 680,
      y: 1420
    },
    cidades: [
      { nome: 'Florianópolis', x: 680, y: 1420, tipo: 'capital' },
      { nome: 'Joinville', x: 660, y: 1380, tipo: 'grande' },
      { nome: 'Blumenau', x: 640, y: 1400, tipo: 'media' }
    ]
  },
  {
    sigla: 'RS',
    nome: 'Rio Grande do Sul',
    regiao: 'Sul',
    cor: '#b91c1c',
    poligono: [
      { x: 450, y: 1450 },
      { x: 680, y: 1450 },
      { x: 680, y: 1700 },
      { x: 450, y: 1700 }
    ],
    capital: {
      nome: 'Porto Alegre',
      x: 620,
      y: 1580
    },
    cidades: [
      { nome: 'Porto Alegre', x: 620, y: 1580, tipo: 'capital' },
      { nome: 'Caxias do Sul', x: 610, y: 1520, tipo: 'grande' },
      { nome: 'Pelotas', x: 600, y: 1650, tipo: 'media' }
    ]
  }
];

/**
 * Escolas e instituições educacionais espalhadas pelo Brasil
 */
export interface LocalEducacional {
  id: string;
  nome: string;
  tipo: 'escola' | 'universidade' | 'instituto' | 'academia' | 'biblioteca';
  cidade: string;
  estado: string;
  x: number;
  y: number;
  missoes: string[];
  nivel: number;
  bloqueado: boolean;
  icone: string;
}

export const locaisEducacionais: LocalEducacional[] = [
  // RIO DE JANEIRO (Foco principal)
  {
    id: 'escola-pm-rj',
    nome: 'Academia de Polícia Militar - RJ',
    tipo: 'academia',
    cidade: 'Rio de Janeiro',
    estado: 'RJ',
    x: 820,
    y: 1150,
    missoes: ['PM-RJ Soldado', 'PM-RJ Cabo', 'PM-RJ Sargento'],
    nivel: 1,
    bloqueado: false,
    icone: '👮'
  },
  {
    id: 'escola-bombeiros-rj',
    nome: 'Corpo de Bombeiros - RJ',
    tipo: 'academia',
    cidade: 'Rio de Janeiro',
    estado: 'RJ',
    x: 825,
    y: 1155,
    missoes: ['CBM-RJ Soldado', 'CBM-RJ Cabo'],
    nivel: 1,
    bloqueado: false,
    icone: '🚒'
  },
  {
    id: 'escola-inss-rj',
    nome: 'Instituto INSS - Rio',
    tipo: 'instituto',
    cidade: 'Rio de Janeiro',
    estado: 'RJ',
    x: 815,
    y: 1145,
    missoes: ['INSS Técnico', 'INSS Analista'],
    nivel: 2,
    bloqueado: false,
    icone: '📋'
  },
  {
    id: 'biblioteca-nacional',
    nome: 'Biblioteca Nacional',
    tipo: 'biblioteca',
    cidade: 'Rio de Janeiro',
    estado: 'RJ',
    x: 820,
    y: 1152,
    missoes: ['Português Básico', 'Português Avançado', 'Literatura'],
    nivel: 1,
    bloqueado: false,
    icone: '📚'
  },

  // SÃO PAULO
  {
    id: 'usp',
    nome: 'Universidade de São Paulo',
    tipo: 'universidade',
    cidade: 'São Paulo',
    estado: 'SP',
    x: 680,
    y: 1170,
    missoes: ['Matemática Avançada', 'Física Quântica', 'Química Orgânica'],
    nivel: 5,
    bloqueado: true,
    icone: '🎓'
  },
  {
    id: 'escola-sp',
    nome: 'Colégio Concurseiro SP',
    tipo: 'escola',
    cidade: 'São Paulo',
    estado: 'SP',
    x: 685,
    y: 1175,
    missoes: ['Alfabetização', 'Ensino Fundamental', 'Ensino Médio'],
    nivel: 1,
    bloqueado: false,
    icone: '🏫'
  },

  // BRASÍLIA
  {
    id: 'escola-brasilia',
    nome: 'Academia Nacional',
    tipo: 'academia',
    cidade: 'Brasília',
    estado: 'DF',
    x: 600,
    y: 800,
    missoes: ['Concursos Federais', 'Direito Constitucional'],
    nivel: 3,
    bloqueado: false,
    icone: '🏛️'
  },

  // MINAS GERAIS
  {
    id: 'ufmg',
    nome: 'Universidade Federal de MG',
    tipo: 'universidade',
    cidade: 'Belo Horizonte',
    estado: 'MG',
    x: 750,
    y: 1000,
    missoes: ['História do Brasil', 'Geografia', 'Ciências'],
    nivel: 2,
    bloqueado: false,
    icone: '🎓'
  },

  // NORDESTE
  {
    id: 'escola-fortaleza',
    nome: 'Instituto Nordeste',
    tipo: 'instituto',
    cidade: 'Fortaleza',
    estado: 'CE',
    x: 850,
    y: 450,
    missoes: ['Concurso PM-CE', 'Português', 'Matemática'],
    nivel: 1,
    bloqueado: false,
    icone: '📖'
  },
  {
    id: 'escola-salvador',
    nome: 'Colégio Bahia',
    tipo: 'escola',
    cidade: 'Salvador',
    estado: 'BA',
    x: 800,
    y: 850,
    missoes: ['Alfabetização', 'História da Bahia'],
    nivel: 1,
    bloqueado: false,
    icone: '🏫'
  },

  // SUL
  {
    id: 'escola-curitiba',
    nome: 'Academia Paranaense',
    tipo: 'academia',
    cidade: 'Curitiba',
    estado: 'PR',
    x: 600,
    y: 1240,
    missoes: ['PM-PR', 'Concursos Estaduais'],
    nivel: 2,
    bloqueado: false,
    icone: '👮'
  },
  {
    id: 'escola-porto-alegre',
    nome: 'Instituto Gaúcho',
    tipo: 'instituto',
    cidade: 'Porto Alegre',
    estado: 'RS',
    x: 620,
    y: 1580,
    missoes: ['Concursos RS', 'Português', 'Matemática'],
    nivel: 1,
    bloqueado: false,
    icone: '📚'
  },

  // NORTE
  {
    id: 'escola-manaus',
    nome: 'Academia Amazônia',
    tipo: 'academia',
    cidade: 'Manaus',
    estado: 'AM',
    x: 250,
    y: 300,
    missoes: ['Concursos AM', 'Meio Ambiente'],
    nivel: 1,
    bloqueado: false,
    icone: '🌳'
  },
  {
    id: 'escola-belem',
    nome: 'Instituto Pará',
    tipo: 'instituto',
    cidade: 'Belém',
    estado: 'PA',
    x: 600,
    y: 320,
    missoes: ['Concursos PA', 'Geografia Amazônica'],
    nivel: 1,
    bloqueado: false,
    icone: '📖'
  }
];
