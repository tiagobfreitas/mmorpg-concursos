// Sistema de desbloqueio de itens por acertos

export interface UnlockRequirement {
  itemId: string;
  correctAnswersRequired: number;
  message: string;
}

export const unlockRequirements: UnlockRequirement[] = [
  // CABELOS - Desbloqueio progressivo
  { itemId: 'hair-short-brown', correctAnswersRequired: 5, message: '5 acertos' },
  { itemId: 'hair-short-blonde', correctAnswersRequired: 10, message: '10 acertos' },
  { itemId: 'hair-ponytail', correctAnswersRequired: 15, message: '15 acertos' },
  { itemId: 'hair-long-black', correctAnswersRequired: 20, message: '20 acertos' },
  { itemId: 'hair-afro', correctAnswersRequired: 25, message: '25 acertos' },
  { itemId: 'hair-long-red', correctAnswersRequired: 35, message: '35 acertos' },
  { itemId: 'hair-spiky-blue', correctAnswersRequired: 50, message: '50 acertos' },
  { itemId: 'hair-mohawk', correctAnswersRequired: 60, message: '60 acertos' },
  { itemId: 'hair-bald', correctAnswersRequired: 10, message: '10 acertos' },

  // OLHOS
  { itemId: 'eyes-blue', correctAnswersRequired: 15, message: '15 acertos' },
  { itemId: 'eyes-green', correctAnswersRequired: 15, message: '15 acertos' },
  { itemId: 'eyes-red', correctAnswersRequired: 40, message: '40 acertos' },
  { itemId: 'eyes-ninja', correctAnswersRequired: 100, message: '100 acertos' },

  // ROUPAS BÁSICAS
  { itemId: 'clothes-polo', correctAnswersRequired: 8, message: '8 acertos' },
  { itemId: 'clothes-hoodie-black', correctAnswersRequired: 20, message: '20 acertos' },
  { itemId: 'clothes-hoodie-blue', correctAnswersRequired: 20, message: '20 acertos' },
  { itemId: 'clothes-hoodie-red', correctAnswersRequired: 20, message: '20 acertos' },

  // UNIFORMES DE CONCURSOS - Conquistados ao estudar o concurso
  { itemId: 'clothes-pmerj', correctAnswersRequired: 50, message: '50 acertos em PM-ERJ' },
  { itemId: 'clothes-cbmerj', correctAnswersRequired: 50, message: '50 acertos em CBM-ERJ' },
  { itemId: 'clothes-inss', correctAnswersRequired: 50, message: '50 acertos em INSS' },

  // TRAJES NINJA
  { itemId: 'clothes-ninja-basic', correctAnswersRequired: 30, message: '30 acertos' },
  { itemId: 'clothes-ninja-black', correctAnswersRequired: 60, message: '60 acertos' },
  { itemId: 'clothes-ninja-red', correctAnswersRequired: 100, message: '100 acertos' },
  { itemId: 'clothes-ninja-ice', correctAnswersRequired: 100, message: '100 acertos' },
  { itemId: 'clothes-ninja-lightning', correctAnswersRequired: 150, message: '150 acertos' },

  // ROUPAS ESPECIAIS
  { itemId: 'clothes-terno', correctAnswersRequired: 45, message: '45 acertos' },
  { itemId: 'clothes-kimono', correctAnswersRequired: 55, message: '55 acertos' },
  { itemId: 'clothes-superhero', correctAnswersRequired: 120, message: '120 acertos' },
  { itemId: 'clothes-samurai', correctAnswersRequired: 200, message: '200 acertos' },

  // ACESSÓRIOS
  { itemId: 'acc-glasses', correctAnswersRequired: 5, message: '5 acertos' },
  { itemId: 'acc-cap', correctAnswersRequired: 8, message: '8 acertos' },
  { itemId: 'acc-sunglasses', correctAnswersRequired: 12, message: '12 acertos' },
  { itemId: 'acc-headband-red', correctAnswersRequired: 15, message: '15 acertos' },
  { itemId: 'acc-headband-blue', correctAnswersRequired: 15, message: '15 acertos' },
  { itemId: 'acc-earphones', correctAnswersRequired: 18, message: '18 acertos' },
  { itemId: 'acc-mask-ninja', correctAnswersRequired: 20, message: '20 acertos' },
  { itemId: 'acc-backpack', correctAnswersRequired: 25, message: '25 acertos' },
  { itemId: 'acc-headband-black', correctAnswersRequired: 40, message: '40 acertos' },
  { itemId: 'acc-medal-silver', correctAnswersRequired: 50, message: '50 acertos' },
  { itemId: 'acc-watch', correctAnswersRequired: 60, message: '60 acertos' },
  { itemId: 'acc-medal-gold', correctAnswersRequired: 80, message: '80 acertos' },
  { itemId: 'acc-crown', correctAnswersRequired: 150, message: '150 acertos' },

  // POSES
  { itemId: 'pose-thinking', correctAnswersRequired: 10, message: '10 acertos' },
  { itemId: 'pose-reading', correctAnswersRequired: 15, message: '15 acertos' },
  { itemId: 'pose-victory', correctAnswersRequired: 20, message: '20 acertos' },
  { itemId: 'pose-strong', correctAnswersRequired: 30, message: '30 acertos' },
  { itemId: 'pose-meditation', correctAnswersRequired: 50, message: '50 acertos' },
  { itemId: 'pose-ninja-attack', correctAnswersRequired: 70, message: '70 acertos' },
  { itemId: 'pose-flying-kick', correctAnswersRequired: 100, message: '100 acertos' },

  // ESPECIAIS - Itens Raros
  { itemId: 'special-aura-stars', correctAnswersRequired: 80, message: '80 acertos' },
  { itemId: 'special-aura-fire', correctAnswersRequired: 120, message: '120 acertos' },
  { itemId: 'special-aura-lightning', correctAnswersRequired: 120, message: '120 acertos' },
  { itemId: 'special-wings', correctAnswersRequired: 200, message: '200 acertos' },
  { itemId: 'special-wings-dark', correctAnswersRequired: 200, message: '200 acertos' },
];

// Função para verificar se um item está desbloqueado
export const isItemUnlocked = (itemId: string, correctAnswers: number, userRole: 'aluno' | 'professor' | 'admin'): boolean => {
  // Professores e Admins têm tudo desbloqueado
  if (userRole === 'professor' || userRole === 'admin') {
    return true;
  }

  // Itens gratuitos sempre desbloqueados
  const freeItems = [
    'skin-light', 'skin-medium', 'skin-dark',
    'hair-short-black',
    'eyes-normal',
    'clothes-basic',
    'pose-default'
  ];

  if (freeItems.includes(itemId)) {
    return true;
  }

  // Verificar requisito de acertos
  const requirement = unlockRequirements.find(req => req.itemId === itemId);
  if (!requirement) {
    return false; // Item não tem requisito definido = bloqueado
  }

  return correctAnswers >= requirement.correctAnswersRequired;
};

// Função para pegar o requisito de um item
export const getItemRequirement = (itemId: string): UnlockRequirement | undefined => {
  return unlockRequirements.find(req => req.itemId === itemId);
};

// Função para calcular progresso do usuário
export const getUnlockProgress = (correctAnswers: number) => {
  const milestones = [
    { acertos: 5, rewards: 'Cabelos e óculos básicos' },
    { acertos: 10, rewards: 'Mais estilos de cabelo' },
    { acertos: 20, rewards: 'Moletoms e acessórios' },
    { acertos: 30, rewards: 'Traje Ninja Básico' },
    { acertos: 50, rewards: 'Uniformes de concursos' },
    { acertos: 80, rewards: 'Auras e medalhas' },
    { acertos: 100, rewards: 'Trajes Ninja Lendários' },
    { acertos: 150, rewards: 'Itens mais raros' },
    { acertos: 200, rewards: 'Tudo desbloqueado!' }
  ];

  const nextMilestone = milestones.find(m => correctAnswers < m.acertos);
  return {
    current: correctAnswers,
    next: nextMilestone,
    milestones
  };
};
