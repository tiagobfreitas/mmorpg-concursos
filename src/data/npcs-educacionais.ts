/**
 * 🤖 BANCO DE DADOS DE NPCs EDUCACIONAIS
 * Personagens, diálogos e interações
 */

export interface NPC {
  id: string;
  name: string;
  title: string;
  sprite: string;
  position: { x: number; y: number };
  materia: string;
  personalidade: string;
  dialogs: Dialog[];
  quests: string[];
  loja?: LojaItem[];
  dicas: string[];
}

export interface Dialog {
  id: string;
  trigger: 'initial' | 'quest' | 'complete' | 'random';
  text: string;
  choices?: Choice[];
}

export interface Choice {
  text: string;
  action: 'accept-quest' | 'decline-quest' | 'shop' | 'continue' | 'close';
  nextDialog?: string;
}

export interface LojaItem {
  id: string;
  name: string;
  description: string;
  price: number;
  type: 'consumivel' | 'permanente' | 'cosmetic';
  effect?: string;
}

// ========================================
// PROFESSORA DE PORTUGUÊS
// ========================================

export const draSofia: NPC = {
  id: 'dra-sofia',
  name: 'Dra. Sofia',
  title: 'Professora de Português',
  sprite: 'npc-professora',
  position: { x: 500, y: 400 },
  materia: 'Português',
  personalidade: 'Elegante, culta e apaixonada pela língua portuguesa. Sempre usa citações de grandes escritores.',
  dialogs: [
    {
      id: 'initial',
      trigger: 'initial',
      text: 'Olá, jovem concurseiro! Sou a Dra. Sofia, professora de Português. "A língua é a pátria da alma" - Fernando Pessoa.',
      choices: [
        { text: 'Quero estudar Português!', action: 'continue', nextDialog: 'estudo' },
        { text: 'Até logo!', action: 'close' }
      ]
    },
    {
      id: 'estudo',
      trigger: 'quest',
      text: 'Excelente escolha! Vejo que você tem interesse em dominar nossa bela língua. Tenho missões especiais para você!',
      choices: [
        { text: 'Ver missões disponíveis', action: 'accept-quest' },
        { text: 'Talvez depois', action: 'close' }
      ]
    },
    {
      id: 'complete',
      trigger: 'complete',
      text: 'Parabéns! Você demonstrou excelência no domínio da língua portuguesa. Continue assim!',
      choices: [
        { text: 'Obrigado!', action: 'close' }
      ]
    }
  ],
  quests: ['portugues-crase-master', 'portugues-concordancia'],
  dicas: [
    '💡 Dica da Dra. Sofia: Leia bastante! A leitura é fundamental para fixar as regras.',
    '💡 Para crase: substitua "a" por "ao". Se fizer sentido, use à!',
    '💡 Concordância: o verbo concorda com o sujeito em número e pessoa.',
    '💡 Lembre-se: vírgula não separa sujeito de verbo!'
  ]
};

// ========================================
// PROFESSOR DE MATEMÁTICA
// ========================================

export const profPitagoras: NPC = {
  id: 'prof-matematica',
  name: 'Prof. Pitágoras',
  title: 'Mestre da Matemática',
  sprite: 'npc-pitagoras',
  position: { x: 700, y: 300 },
  materia: 'Matemática',
  personalidade: 'Entusiasta dos números, sempre encontra padrões em tudo. Fala em termos matemáticos.',
  dialogs: [
    {
      id: 'initial',
      trigger: 'initial',
      text: 'Saudações, estudante! Eu sou Pitágoras! A² + B² = C²... ops, desculpe, sempre me empolgo com matemática!',
      choices: [
        { text: 'Ensine-me matemática!', action: 'continue', nextDialog: 'ensino' },
        { text: 'Até mais!', action: 'close' }
      ]
    },
    {
      id: 'ensino',
      trigger: 'quest',
      text: 'Fantástico! A matemática é a linguagem do universo. Tenho desafios que vão testar seu raciocínio!',
      choices: [
        { text: 'Aceito o desafio!', action: 'accept-quest' },
        { text: 'Preciso me preparar', action: 'close' }
      ]
    }
  ],
  quests: ['matematica-raciocinio-logico', 'matematica-porcentagem'],
  dicas: [
    '🔢 Números são padrões. Encontre o padrão, resolva o problema!',
    '🔢 Porcentagem: divida por 100 e multiplique!',
    '🔢 Sequências: observe a diferença entre os termos.',
    '🔢 Pratique muito! Matemática é 10% teoria, 90% prática.'
  ]
};

// ========================================
// ALBERT EINSTEIN (FÍSICA)
// ========================================

export const einstein: NPC = {
  id: 'einstein',
  name: 'Albert Einstein',
  title: 'Gênio da Física',
  sprite: 'npc-einstein',
  position: { x: 300, y: 500 },
  materia: 'Física',
  personalidade: 'Curioso, divertido e profundo. Adora fazer perguntas filosóficas sobre o universo.',
  dialogs: [
    {
      id: 'initial',
      trigger: 'initial',
      text: 'E = mc²! Ah, desculpe... Me chamo Albert. Você sabia que tudo no universo é relativo?',
      choices: [
        { text: 'Ensine-me sobre física!', action: 'continue', nextDialog: 'fisica' },
        { text: 'Interessante...', action: 'close' }
      ]
    },
    {
      id: 'fisica',
      trigger: 'quest',
      text: 'A imaginação é mais importante que o conhecimento. Vamos explorar os mistérios da física juntos!',
      choices: [
        { text: 'Sim, vamos!', action: 'accept-quest' },
        { text: 'Talvez depois', action: 'close' }
      ]
    }
  ],
  quests: ['fisica-relatividade'],
  dicas: [
    '🔬 A física explica como o universo funciona!',
    '🔬 Entenda os conceitos antes de decorar fórmulas.',
    '🔬 Energia = Massa × Velocidade da luz²'
  ]
};

// ========================================
// SENSEI NINJA (TÉCNICAS DE ESTUDO)
// ========================================

export const senseiNinja: NPC = {
  id: 'sensei-ninja',
  name: 'Sensei Ninja',
  title: 'Mestre das Técnicas de Estudo',
  sprite: 'npc-sensei',
  position: { x: 600, y: 500 },
  materia: 'Técnicas de Estudo',
  personalidade: 'Sábio, calmo e estratégico. Ensina métodos de estudo como artes marciais.',
  dialogs: [
    {
      id: 'initial',
      trigger: 'initial',
      text: 'Bem-vindo, jovem aprendiz. Vejo potencial em você, mas potencial sem técnica é como espada sem fio.',
      choices: [
        { text: 'Ensine-me suas técnicas!', action: 'continue', nextDialog: 'tecnicas' },
        { text: 'Obrigado, mestre.', action: 'close' }
      ]
    },
    {
      id: 'tecnicas',
      trigger: 'quest',
      text: 'Paciência, disciplina e estratégia. Essas são as bases do estudo eficiente. Vou te ensinar!',
      choices: [
        { text: 'Estou pronto!', action: 'accept-quest' },
        { text: 'Preciso me preparar', action: 'close' }
      ]
    }
  ],
  quests: ['tecnicas-estudo'],
  dicas: [
    '🥷 Pomodoro: 25 min estudo + 5 min pausa',
    '🥷 Revise o conteúdo em 24h, 7 dias, 30 dias',
    '🥷 Mapas mentais ajudam a fixar conteúdo',
    '🥷 Estude um pouco todos os dias, não tudo de uma vez'
  ]
};

// ========================================
// MERCADOR
// ========================================

export const mercador: NPC = {
  id: 'mercador',
  name: 'Mercador Sábio',
  title: 'Comerciante de Itens Educacionais',
  sprite: 'npc-mercador',
  position: { x: 300, y: 350 },
  materia: 'Comércio',
  personalidade: 'Astuto e amigável. Sempre tem um item útil para vender.',
  dialogs: [
    {
      id: 'initial',
      trigger: 'initial',
      text: 'Olá, viajante! Bem-vindo à minha loja. Tenho os melhores itens para auxiliar seus estudos!',
      choices: [
        { text: 'Ver itens', action: 'shop' },
        { text: 'Só olhando', action: 'close' }
      ]
    }
  ],
  quests: [],
  loja: [
    {
      id: 'boost-xp-1h',
      name: 'Poção de Sabedoria',
      description: '+50% XP por 1 hora',
      price: 500,
      type: 'consumivel',
      effect: 'xp_boost_50_1h'
    },
    {
      id: 'boost-coins-1h',
      name: 'Talismã da Fortuna',
      description: '+100% moedas por 1 hora',
      price: 750,
      type: 'consumivel',
      effect: 'coins_boost_100_1h'
    },
    {
      id: 'flashcards-portugues',
      name: 'Flashcards de Português',
      description: 'Coleção completa de flashcards',
      price: 1000,
      type: 'permanente',
      effect: 'unlock_flashcards_portugues'
    },
    {
      id: 'mapa-mental-matematica',
      name: 'Mapa Mental de Matemática',
      description: 'Todos os conceitos em um mapa',
      price: 1200,
      type: 'permanente',
      effect: 'unlock_mapa_matematica'
    },
    {
      id: 'avatar-ninja-gold',
      name: 'Ninja Dourado',
      description: 'Avatar exclusivo',
      price: 2000,
      type: 'cosmetic',
      effect: 'avatar_ninja_gold'
    }
  ],
  dicas: [
    '💰 Volte sempre! Novos itens toda semana!',
    '💰 Itens permanentes são investimentos!',
    '💰 Use boosts durante estudos intensivos!'
  ]
};

// ========================================
// TECH GURU (INFORMÁTICA)
// ========================================

export const techGuru: NPC = {
  id: 'tech-guru',
  name: 'Tech Guru',
  title: 'Especialista em Informática',
  sprite: 'npc-tech',
  position: { x: 800, y: 400 },
  materia: 'Informática',
  personalidade: 'Moderno, rápido e prático. Fala em termos técnicos mas explica de forma simples.',
  dialogs: [
    {
      id: 'initial',
      trigger: 'initial',
      text: 'Fala, mano! Sou o Tech Guru. Informática é minha praia! Ctrl+C, Ctrl+V na veia!',
      choices: [
        { text: 'Ensina informática?', action: 'continue', nextDialog: 'info' },
        { text: 'Valeu!', action: 'close' }
      ]
    },
    {
      id: 'info',
      trigger: 'quest',
      text: 'Claro! Vou te ensinar desde o básico até hacking ético. Tá preparado?',
      choices: [
        { text: 'Bora!', action: 'accept-quest' },
        { text: 'Depois eu volto', action: 'close' }
      ]
    }
  ],
  quests: ['informatica-windows'],
  dicas: [
    '⌨️ Atalhos são seus melhores amigos!',
    '⌨️ Windows + D = mostra área de trabalho',
    '⌨️ Ctrl + Z = desfazer (salva vidas!)',
    '⌨️ Pratique digitação rápida!'
  ]
};

// ========================================
// JUIZ SÁBIO (DIREITO)
// ========================================

export const juizSabio: NPC = {
  id: 'juiz-sabio',
  name: 'Juiz Sábio',
  title: 'Guardião da Constituição',
  sprite: 'npc-juiz',
  position: { x: 400, y: 600 },
  materia: 'Direito',
  personalidade: 'Sério, justo e meticuloso. Cita artigos e leis com precisão.',
  dialogs: [
    {
      id: 'initial',
      trigger: 'initial',
      text: 'Prezado cidadão, sou o Juiz Sábio. A Constituição Federal é a base de tudo. Conhecê-la é seu dever!',
      choices: [
        { text: 'Ensine-me Direito!', action: 'continue', nextDialog: 'direito' },
        { text: 'Até logo, Excelência', action: 'close' }
      ]
    },
    {
      id: 'direito',
      trigger: 'quest',
      text: 'A ignorância da lei não exime ninguém. Vamos estudar juntos a nossa Carta Magna!',
      choices: [
        { text: 'Aceito!', action: 'accept-quest' },
        { text: 'Preciso estudar antes', action: 'close' }
      ]
    }
  ],
  quests: ['direito-constitucional'],
  dicas: [
    '⚖️ Leia a CF/88 diretamente, não resumos!',
    '⚖️ Art. 5º tem 78 incisos - estude com calma',
    '⚖️ Entenda o PORQUÊ, não decore',
    '⚖️ Jurisprudência é importante!'
  ]
};

// ========================================
// BANCO COMPLETO DE NPCs
// ========================================

export const todosNPCs: NPC[] = [
  draSofia,
  profPitagoras,
  einstein,
  senseiNinja,
  mercador,
  techGuru,
  juizSabio
];

// Funções auxiliares
export function getNPCById(id: string): NPC | undefined {
  return todosNPCs.find(npc => npc.id === id);
}

export function getNPCsByMateria(materia: string): NPC[] {
  return todosNPCs.filter(npc => npc.materia === materia);
}

export function getDicaAleatoria(npcId: string): string {
  const npc = getNPCById(npcId);
  if (!npc || !npc.dicas.length) return 'Estude sempre!';
  
  const randomIndex = Math.floor(Math.random() * npc.dicas.length);
  return npc.dicas[randomIndex];
}

console.log('🤖 Banco de NPCs carregado:');
console.log(`   Total: ${todosNPCs.length} NPCs`);
console.log(`   Professores: ${todosNPCs.filter(n => n.title.includes('Professor') || n.title.includes('Mestre')).length}`);
console.log(`   Comerciantes: ${todosNPCs.filter(n => n.loja).length}`);
