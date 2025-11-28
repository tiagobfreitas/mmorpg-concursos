/**
 * 📚 BANCO DE DADOS DE QUESTS EDUCACIONAIS
 * Sistema completo de missões por matéria
 */

export interface QuestObjective {
  id: string;
  description: string;
  type: 'answer' | 'study' | 'practice' | 'interact';
  target: number;
  current: number;
}

export interface QuestReward {
  xp: number;
  coins: number;
  items?: string[];
  title?: string;
}

export interface Quest {
  id: string;
  name: string;
  npcId: string;
  npcName: string;
  materia: string;
  dificuldade: 'Fácil' | 'Médio' | 'Difícil';
  description: string;
  objectives: QuestObjective[];
  rewards: QuestReward;
  prerequisitos?: string[];
  timeLimit?: number; // em minutos
  questions?: Question[];
}

export interface Question {
  id: string;
  questao: string;
  opcoes: string[];
  correta: number;
  explicacao: string;
  dica?: string;
  materia: string;
  assunto: string;
}

// ========================================
// PORTUGUÊS
// ========================================

export const questsPortugues: Quest[] = [
  {
    id: 'portugues-crase-master',
    name: 'Mestre da Crase',
    npcId: 'dra-sofia',
    npcName: 'Dra. Sofia',
    materia: 'Português',
    dificuldade: 'Médio',
    description: 'A Dra. Sofia precisa de ajuda para ensinar crase aos novos concurseiros. Complete 10 questões sobre crase para se tornar um mestre!',
    objectives: [
      {
        id: 'acertar-questoes',
        description: 'Acertar 10 questões sobre crase',
        type: 'answer',
        target: 10,
        current: 0
      },
      {
        id: 'macete-ao',
        description: 'Aplicar o macete "troca por AO"',
        type: 'practice',
        target: 5,
        current: 0
      },
      {
        id: 'precisao',
        description: 'Não errar mais de 2 questões',
        type: 'answer',
        target: 1,
        current: 0
      }
    ],
    rewards: {
      xp: 500,
      coins: 250,
      items: ['livro-crase-sagrada'],
      title: 'Mestre da Crase'
    },
    questions: [
      {
        id: 'crase-1',
        questao: 'Em qual frase o uso da crase está CORRETO?',
        opcoes: [
          'Vou à casa de Maria.',
          'Vou à pé para o trabalho.',
          'Refiro-me à você.',
          'Cheguei à duas horas.'
        ],
        correta: 0,
        explicacao: 'Antes de "casa" (no sentido de lar) usa-se crase. "À pé" está errado (correto: a pé). "À você" está errado (pronome não aceita artigo). "À duas horas" deveria ser "às duas horas".',
        dica: 'Lembre-se: substitua "a" por "ao". Se fizer sentido, use crase!',
        materia: 'Português',
        assunto: 'Crase'
      },
      {
        id: 'crase-2',
        questao: 'Complete: Fui ___ escola e depois ___ casa.',
        opcoes: [
          'a - a',
          'à - à',
          'à - a',
          'a - à'
        ],
        correta: 1,
        explicacao: 'Ambos os casos exigem crase: "à escola" (lugar específico) e "à casa" (residência).',
        materia: 'Português',
        assunto: 'Crase'
      },
      {
        id: 'crase-3',
        questao: 'A crase é OBRIGATÓRIA em:',
        opcoes: [
          'Assisti a novela.',
          'Fui a Paris.',
          'Chegamos às 8h.',
          'Refiro-me a pessoas honestas.'
        ],
        correta: 2,
        explicacao: 'Antes de horas determinadas, usa-se crase. "Às 8h" está correto.',
        materia: 'Português',
        assunto: 'Crase'
      }
    ]
  },
  {
    id: 'portugues-concordancia',
    name: 'Concordância Verbal',
    npcId: 'dra-sofia',
    npcName: 'Dra. Sofia',
    materia: 'Português',
    dificuldade: 'Difícil',
    description: 'Domine as regras de concordância verbal, um dos temas mais cobrados em concursos!',
    objectives: [
      {
        id: 'questoes-concordancia',
        description: 'Acertar 15 questões de concordância',
        type: 'answer',
        target: 15,
        current: 0
      }
    ],
    rewards: {
      xp: 800,
      coins: 400,
      items: ['medalha-concordancia']
    },
    questions: [
      {
        id: 'conc-1',
        questao: 'Qual frase está CORRETA?',
        opcoes: [
          'Fazem dois anos que não o vejo.',
          'Faz dois anos que não o vejo.',
          'Fazem dois ano que não o vejo.',
          'Faz dois ano que não o vejo.'
        ],
        correta: 1,
        explicacao: 'Verbo "fazer" indicando tempo é IMPESSOAL, fica no singular: "Faz dois anos".',
        materia: 'Português',
        assunto: 'Concordância Verbal'
      }
    ]
  }
];

// ========================================
// MATEMÁTICA
// ========================================

export const questsMatematica: Quest[] = [
  {
    id: 'matematica-raciocinio-logico',
    name: 'Desafio do Raciocínio Lógico',
    npcId: 'prof-matematica',
    npcName: 'Prof. Pitágoras',
    materia: 'Matemática',
    dificuldade: 'Médio',
    description: 'Teste suas habilidades de raciocínio lógico com problemas que caem direto em concursos!',
    objectives: [
      {
        id: 'resolver-logica',
        description: 'Resolver 12 problemas de lógica',
        type: 'answer',
        target: 12,
        current: 0
      },
      {
        id: 'tempo-limite',
        description: 'Completar em menos de 20 minutos',
        type: 'practice',
        target: 1,
        current: 0
      }
    ],
    rewards: {
      xp: 600,
      coins: 300,
      items: ['calculadora-dourada']
    },
    timeLimit: 20,
    questions: [
      {
        id: 'rl-1',
        questao: 'Se A > B e B > C, então:',
        opcoes: [
          'A < C',
          'A = C',
          'A > C',
          'Não é possível determinar'
        ],
        correta: 2,
        explicacao: 'Propriedade transitiva: se A é maior que B, e B é maior que C, então A é necessariamente maior que C.',
        materia: 'Matemática',
        assunto: 'Raciocínio Lógico'
      },
      {
        id: 'rl-2',
        questao: 'Qual número completa a sequência? 2, 4, 8, 16, __',
        opcoes: [
          '20',
          '24',
          '28',
          '32'
        ],
        correta: 3,
        explicacao: 'Sequência de potências de 2: 2¹, 2², 2³, 2⁴, 2⁵ = 32',
        dica: 'Cada número é o dobro do anterior!',
        materia: 'Matemática',
        assunto: 'Sequências'
      }
    ]
  },
  {
    id: 'matematica-porcentagem',
    name: 'Mestre das Porcentagens',
    npcId: 'prof-matematica',
    npcName: 'Prof. Pitágoras',
    materia: 'Matemática',
    dificuldade: 'Fácil',
    description: 'Aprenda a calcular porcentagens rapidamente, essencial para qualquer concurso!',
    objectives: [
      {
        id: 'calcular-porcentagens',
        description: 'Calcular 10 porcentagens corretamente',
        type: 'answer',
        target: 10,
        current: 0
      }
    ],
    rewards: {
      xp: 400,
      coins: 200,
      items: ['tabela-porcentagens']
    },
    questions: [
      {
        id: 'porc-1',
        questao: '20% de 500 é:',
        opcoes: ['50', '100', '150', '200'],
        correta: 1,
        explicacao: '20% de 500 = 0,20 × 500 = 100',
        dica: '20% = 20/100 = 0,20',
        materia: 'Matemática',
        assunto: 'Porcentagem'
      }
    ]
  }
];

// ========================================
// INFORMÁTICA
// ========================================

export const questsInformatica: Quest[] = [
  {
    id: 'informatica-windows',
    name: 'Dominando o Windows',
    npcId: 'tech-guru',
    npcName: 'Tech Guru',
    materia: 'Informática',
    dificuldade: 'Fácil',
    description: 'Aprenda os atalhos e funcionalidades essenciais do Windows para concursos.',
    objectives: [
      {
        id: 'atalhos-windows',
        description: 'Memorizar 15 atalhos do Windows',
        type: 'study',
        target: 15,
        current: 0
      },
      {
        id: 'questoes-windows',
        description: 'Acertar 10 questões sobre Windows',
        type: 'answer',
        target: 10,
        current: 0
      }
    ],
    rewards: {
      xp: 500,
      coins: 250,
      items: ['mouse-dourado']
    },
    questions: [
      {
        id: 'win-1',
        questao: 'Qual atalho minimiza todas as janelas e mostra a área de trabalho?',
        opcoes: [
          'Windows + D',
          'Alt + Tab',
          'Ctrl + Esc',
          'Windows + M'
        ],
        correta: 0,
        explicacao: 'Windows + D minimiza todas as janelas e mostra o desktop.',
        materia: 'Informática',
        assunto: 'Windows'
      }
    ]
  }
];

// ========================================
// DIREITO
// ========================================

export const questsDireito: Quest[] = [
  {
    id: 'direito-constitucional',
    name: 'Constituição Federal Básica',
    npcId: 'juiz-sabio',
    npcName: 'Juiz Sábio',
    materia: 'Direito Constitucional',
    dificuldade: 'Médio',
    description: 'Entenda os princípios fundamentais da Constituição Federal de 1988.',
    objectives: [
      {
        id: 'artigos-cf',
        description: 'Estudar os 10 primeiros artigos da CF/88',
        type: 'study',
        target: 10,
        current: 0
      },
      {
        id: 'questoes-cf',
        description: 'Acertar 15 questões sobre CF/88',
        type: 'answer',
        target: 15,
        current: 0
      }
    ],
    rewards: {
      xp: 700,
      coins: 350,
      items: ['constituicao-sagrada']
    },
    questions: [
      {
        id: 'cf-1',
        questao: 'Segundo a CF/88, todo poder emana:',
        opcoes: [
          'Do Estado',
          'Do povo',
          'Do presidente',
          'Do congresso'
        ],
        correta: 1,
        explicacao: 'Art. 1º, parágrafo único: "Todo o poder emana do povo, que o exerce por meio de representantes eleitos ou diretamente".',
        materia: 'Direito Constitucional',
        assunto: 'Princípios Fundamentais'
      }
    ]
  }
];

// ========================================
// BANCO COMPLETO DE QUESTS
// ========================================

export const todasQuests: Quest[] = [
  ...questsPortugues,
  ...questsMatematica,
  ...questsInformatica,
  ...questsDireito
];

// Função para buscar quest por ID
export function getQuestById(id: string): Quest | undefined {
  return todasQuests.find(q => q.id === id);
}

// Função para buscar quests por matéria
export function getQuestsByMateria(materia: string): Quest[] {
  return todasQuests.filter(q => q.materia === materia);
}

// Função para buscar quests por dificuldade
export function getQuestsByDificuldade(dificuldade: string): Quest[] {
  return todasQuests.filter(q => q.dificuldade === dificuldade);
}

// Função para buscar quests por NPC
export function getQuestsByNPC(npcId: string): Quest[] {
  return todasQuests.filter(q => q.npcId === npcId);
}

// Estatísticas
export const questStats = {
  total: todasQuests.length,
  porMateria: {
    'Português': questsPortugues.length,
    'Matemática': questsMatematica.length,
    'Informática': questsInformatica.length,
    'Direito Constitucional': questsDireito.length
  },
  porDificuldade: {
    'Fácil': todasQuests.filter(q => q.dificuldade === 'Fácil').length,
    'Médio': todasQuests.filter(q => q.dificuldade === 'Médio').length,
    'Difícil': todasQuests.filter(q => q.dificuldade === 'Difícil').length
  }
};

console.log('📚 Banco de Quests carregado:');
console.log(`   Total: ${questStats.total} quests`);
console.log(`   Português: ${questStats.porMateria['Português']}`);
console.log(`   Matemática: ${questStats.porMateria['Matemática']}`);
console.log(`   Informática: ${questStats.porMateria['Informática']}`);
console.log(`   Direito: ${questStats.porMateria['Direito Constitucional']}`);
