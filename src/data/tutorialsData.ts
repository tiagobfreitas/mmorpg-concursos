// Dados dos tutoriais interativos

export interface TutorialStep {
  id: string;
  title: string;
  description: string;
  targetElement?: string; // Seletor CSS do elemento a destacar
  position: 'top' | 'bottom' | 'left' | 'right' | 'center';
  action?: string; // Ação que o usuário deve fazer
  image?: string; // Emoji ou ícone
  videoUrl?: string; // URL de vídeo (opcional)
}

export interface Tutorial {
  id: string;
  title: string;
  description: string;
  icon: string;
  category: 'inicio' | 'estudo' | 'gamificacao' | 'social';
  estimatedTime: string; // Ex: "2 min"
  steps: TutorialStep[];
  completed?: boolean;
}

export const tutorialsData: Tutorial[] = [
  // TUTORIAIS DE INÍCIO
  {
    id: 'bem-vindo',
    title: 'Bem-vindo ao Concurseiro Ninja',
    description: 'Aprenda o básico da plataforma em poucos minutos',
    icon: '👋',
    category: 'inicio',
    estimatedTime: '3 min',
    steps: [
      {
        id: 'step-1',
        title: 'Bem-vindo, Ninja! 🥷',
        description: 'Esta é sua plataforma de estudos para concursos públicos do Rio de Janeiro. Vamos fazer um tour rápido!',
        position: 'center',
        image: '🎯'
      },
      {
        id: 'step-2',
        title: 'Suas Moedas 💰',
        description: 'No canto superior direito você vê suas moedas. Ganhe moedas respondendo questões corretamente!',
        targetElement: '.coin-display',
        position: 'bottom',
        image: '🪙'
      },
      {
        id: 'step-3',
        title: 'Escolha seu Concurso',
        description: 'Role para baixo e escolha entre PM-ERJ, CBM-ERJ ou INSS. Cada um tem seu próprio edital e questões!',
        position: 'center',
        image: '📋'
      },
      {
        id: 'step-4',
        title: 'Personalize seu Avatar',
        description: 'Clique no card "Meu Avatar" para personalizar seu ninja! Desbloqueie roupas e acessórios estudando.',
        targetElement: '[data-tutorial="avatar-card"]',
        position: 'top',
        image: '🥷'
      },
      {
        id: 'step-5',
        title: 'Explore a Comunidade',
        description: 'No card "Comunidade" você pode conversar com outros estudantes, ver o ranking TOP 100 e fazer amigos!',
        targetElement: '[data-tutorial="comunidade-card"]',
        position: 'top',
        image: '💬'
      },
      {
        id: 'step-6',
        title: 'Pronto para Começar! 🚀',
        description: 'Agora você está pronto! Escolha um concurso abaixo e comece a estudar. Boa sorte, Ninja!',
        position: 'center',
        image: '✨'
      }
    ]
  },

  // TUTORIAIS DE ESTUDO
  {
    id: 'como-responder-questoes',
    title: 'Como Responder Questões',
    description: 'Aprenda a usar o sistema de questões e ganhar moedas',
    icon: '📝',
    category: 'estudo',
    estimatedTime: '2 min',
    steps: [
      {
        id: 'step-1',
        title: 'Sistema de Questões 📝',
        description: 'Vamos aprender como funciona o sistema de questões múltipla escolha!',
        position: 'center',
        image: '🎯'
      },
      {
        id: 'step-2',
        title: 'Escolha uma Matéria',
        description: 'Primeiro, escolha um concurso e clique em "Acessar Grade de Matérias". Depois escolha a matéria que quer estudar.',
        position: 'center',
        image: '📚'
      },
      {
        id: 'step-3',
        title: 'Leia a Questão com Atenção',
        description: 'Cada questão tem um enunciado e 5 alternativas (A, B, C, D, E). Leia tudo com calma!',
        position: 'center',
        image: '👀'
      },
      {
        id: 'step-4',
        title: 'Clique na Resposta',
        description: 'Clique na alternativa que você acha correta. Não se preocupe, você pode errar!',
        position: 'center',
        image: '👆'
      },
      {
        id: 'step-5',
        title: 'Feedback Sonoro 🔊',
        description: 'Se acertar: "Plim plim plim" + verde + moedas!\nSe errar: "PAM" + vermelho + a resposta correta aparece em verde.',
        position: 'center',
        image: '🎵'
      },
      {
        id: 'step-6',
        title: 'Ganhe Moedas! 💰',
        description: 'Cada acerto te dá moedas que você pode usar na loja para comprar roupas e acessórios pro seu avatar!',
        position: 'center',
        image: '🪙'
      },
      {
        id: 'step-7',
        title: 'Próxima Questão ➡️',
        description: 'Após responder, clique em "Próxima Questão" para continuar estudando. Quanto mais você estuda, mais aprende!',
        position: 'center',
        image: '🚀'
      }
    ]
  },

  {
    id: 'navegacao-editais',
    title: 'Navegando pelos Editais',
    description: 'Entenda como acessar editais e matérias',
    icon: '📋',
    category: 'estudo',
    estimatedTime: '2 min',
    steps: [
      {
        id: 'step-1',
        title: 'Editais dos Concursos 📋',
        description: 'Cada concurso (PM-ERJ, CBM-ERJ, INSS) tem seu próprio edital com todas as matérias.',
        position: 'center',
        image: '📄'
      },
      {
        id: 'step-2',
        title: 'Clique no Slider',
        description: 'Na tela inicial, role até os sliders dos concursos e clique em qualquer um deles.',
        position: 'center',
        image: '👆'
      },
      {
        id: 'step-3',
        title: 'Visualize o Edital',
        description: 'Você verá todas as informações do concurso: vagas, salário, requisitos e muito mais!',
        position: 'center',
        image: '📊'
      },
      {
        id: 'step-4',
        title: 'Acessar Grade de Matérias',
        description: 'Clique no botão "Acessar Grade de Matérias" para ver todas as disciplinas do edital.',
        position: 'center',
        image: '📚'
      },
      {
        id: 'step-5',
        title: 'Grade de Matérias',
        description: 'Aqui você vê: Português, Matemática, Raciocínio Lógico, etc. Cada uma tem vídeos explicativos no topo!',
        position: 'center',
        image: '🎥'
      },
      {
        id: 'step-6',
        title: 'Escolha uma Matéria',
        description: 'Clique em qualquer matéria para começar a responder questões sobre ela!',
        position: 'center',
        image: '✅'
      }
    ]
  },

  {
    id: 'videos-aulas',
    title: 'Assistindo Vídeo-Aulas',
    description: 'Aprenda a usar os vídeos de cada matéria',
    icon: '🎥',
    category: 'estudo',
    estimatedTime: '1 min',
    steps: [
      {
        id: 'step-1',
        title: 'Vídeos no Topo 🎥',
        description: 'Na grade de matérias, role até o topo para ver os vídeos explicativos!',
        position: 'center',
        image: '📹'
      },
      {
        id: 'step-2',
        title: 'Play nos Vídeos',
        description: 'Clique no botão play para assistir. Os vídeos explicam os conceitos principais da matéria.',
        position: 'center',
        image: '▶️'
      },
      {
        id: 'step-3',
        title: 'Assista Antes de Responder',
        description: 'Recomendamos assistir os vídeos antes de começar as questões. Isso aumenta suas chances de acerto!',
        position: 'center',
        image: '💡'
      }
    ]
  },

  // TUTORIAIS DE GAMIFICAÇÃO
  {
    id: 'personalizar-avatar',
    title: 'Personalizando seu Avatar',
    description: 'Customize seu ninja com roupas e acessórios',
    icon: '🥷',
    category: 'gamificacao',
    estimatedTime: '3 min',
    steps: [
      {
        id: 'step-1',
        title: 'Seu Avatar Ninja 🥷',
        description: 'Personalize seu ninja com + de 80 itens! Quanto mais você estuda, mais itens desbloqueia.',
        position: 'center',
        image: '🎨'
      },
      {
        id: 'step-2',
        title: 'Acessar Personalização',
        description: 'Na tela inicial, clique no card "Meu Avatar" para começar a personalizar.',
        position: 'center',
        image: '👆'
      },
      {
        id: 'step-3',
        title: 'Categorias de Itens',
        description: 'Escolha entre: Peles, Cabelos, Olhos, Roupas, Acessórios, Poses e Especiais.',
        position: 'center',
        image: '🎭'
      },
      {
        id: 'step-4',
        title: 'Itens Desbloqueados vs Bloqueados',
        description: 'Itens com cadeado 🔒 precisam de mais acertos. Itens sem cadeado você já pode usar!',
        position: 'center',
        image: '🔓'
      },
      {
        id: 'step-5',
        title: 'Clique para Equipar',
        description: 'Clique em qualquer item desbloqueado para equipá-lo no seu avatar. A prévia aparece em tempo real!',
        position: 'center',
        image: '✨'
      },
      {
        id: 'step-6',
        title: 'Salvar Mudanças',
        description: 'Quando terminar, clique em "Salvar Avatar" para confirmar. Seu avatar será visto por todos na comunidade!',
        position: 'center',
        image: '💾'
      },
      {
        id: 'step-7',
        title: 'Desbloqueie Mais!',
        description: 'Para desbloquear mais itens, continue respondendo questões corretamente. Quanto mais acertos, mais itens!',
        position: 'center',
        image: '🏆'
      }
    ]
  },

  {
    id: 'loja-moedas',
    title: 'Usando a Loja de Moedas',
    description: 'Compre roupas e acessórios com suas moedas',
    icon: '🛍️',
    category: 'gamificacao',
    estimatedTime: '2 min',
    steps: [
      {
        id: 'step-1',
        title: 'Loja de Roupas 🛍️',
        description: 'Use suas moedas para comprar roupas e acessórios exclusivos para seu avatar!',
        position: 'center',
        image: '💰'
      },
      {
        id: 'step-2',
        title: 'Acessar a Loja',
        description: 'Na tela inicial, clique no card "Loja de Roupas" (amarelo com emoji 🛍️).',
        position: 'center',
        image: '👆'
      },
      {
        id: 'step-3',
        title: 'Veja seus Saldos',
        description: 'No topo da loja você vê suas moedas e a quantidade de acertos necessária para alguns itens.',
        position: 'center',
        image: '🪙'
      },
      {
        id: 'step-4',
        title: 'Navegue pelas Categorias',
        description: 'Use as abas para ver diferentes categorias: Roupas, Cabelos, Acessórios, etc.',
        position: 'center',
        image: '📑'
      },
      {
        id: 'step-5',
        title: 'Compre Itens',
        description: 'Clique em "Comprar" nos itens que tiver moedas suficientes. Itens comprados ficam desbloqueados!',
        position: 'center',
        image: '✅'
      },
      {
        id: 'step-6',
        title: 'Ganhe Mais Moedas',
        description: 'Responda questões corretamente para ganhar mais moedas e comprar itens raros!',
        position: 'center',
        image: '🎯'
      }
    ]
  },

  {
    id: 'conquistas',
    title: 'Sistema de Conquistas',
    description: 'Desbloqueie badges e troféus estudando',
    icon: '🏆',
    category: 'gamificacao',
    estimatedTime: '2 min',
    steps: [
      {
        id: 'step-1',
        title: 'Conquistas 🏆',
        description: 'Ganhe badges, troféus e títulos especiais conforme você progride nos estudos!',
        position: 'center',
        image: '🎖️'
      },
      {
        id: 'step-2',
        title: 'Acessar Conquistas',
        description: 'Clique no ícone de perfil ou vá em "Conquistas" no menu para ver todas disponíveis.',
        position: 'center',
        image: '👆'
      },
      {
        id: 'step-3',
        title: 'Tipos de Conquistas',
        description: 'Existem conquistas por: Acertos consecutivos, Total de questões, Estudar X dias seguidos, e muito mais!',
        position: 'center',
        image: '⭐'
      },
      {
        id: 'step-4',
        title: 'Progresso em Tempo Real',
        description: 'Veja o progresso de cada conquista. Ex: "50/100 questões respondidas"',
        position: 'center',
        image: '📊'
      },
      {
        id: 'step-5',
        title: 'Desbloqueie Todas!',
        description: 'Quanto mais você estuda, mais conquistas desbloqueia. Mostre para todos na comunidade!',
        position: 'center',
        image: '🌟'
      }
    ]
  },

  // TUTORIAIS SOCIAIS
  {
    id: 'comunidade-chat',
    title: 'Usando a Comunidade',
    description: 'Chat, ranking e busca de usuários',
    icon: '💬',
    category: 'social',
    estimatedTime: '3 min',
    steps: [
      {
        id: 'step-1',
        title: 'Comunidade Ninja 💬',
        description: 'Conecte-se com outros estudantes, veja o ranking TOP 100 e faça amigos!',
        position: 'center',
        image: '👥'
      },
      {
        id: 'step-2',
        title: 'Acessar Comunidade',
        description: 'Na tela inicial, clique no card "Comunidade" (azul/vermelho com emoji 💬).',
        position: 'center',
        image: '👆'
      },
      {
        id: 'step-3',
        title: '3 Abas Principais',
        description: 'A comunidade tem 3 seções: Chat (mensagens privadas), TOP 100 (ranking), e Buscar (encontrar usuários).',
        position: 'center',
        image: '📑'
      },
      {
        id: 'step-4',
        title: 'Aba CHAT 💬',
        description: 'Aqui você vê suas conversas. Clique em qualquer usuário para abrir o chat privado 1-on-1!',
        position: 'center',
        image: '📨'
      },
      {
        id: 'step-5',
        title: 'Enviar Mensagens',
        description: 'Digite sua mensagem e aperte Enter ou clique no botão enviar. Simples assim!',
        position: 'center',
        image: '✉️'
      },
      {
        id: 'step-6',
        title: 'Aba TOP 100 🏆',
        description: 'Veja o ranking dos 100 melhores estudantes! Cada card mostra: avatar, precisão, moedas e foco.',
        position: 'center',
        image: '🥇'
      },
      {
        id: 'step-7',
        title: 'Aba BUSCAR 🔍',
        description: 'Busque usuários por hashtag (#), nome ou ID. Exemplo: digite "#NinjaEstudante" para encontrar alguém!',
        position: 'center',
        image: '🔎'
      },
      {
        id: 'step-8',
        title: 'Ver Avatar dos Usuários',
        description: 'Cada usuário tem um avatar visual único! Veja os avatares de todos nos resultados de busca e ranking.',
        position: 'center',
        image: '🥷'
      },
      {
        id: 'step-9',
        title: 'Iniciar Conversas',
        description: 'Clique em "Iniciar Conversa" ou "Enviar Mensagem" em qualquer usuário para começar a conversar!',
        position: 'center',
        image: '💌'
      }
    ]
  },

  {
    id: 'ranking-top100',
    title: 'Entendendo o Ranking',
    description: 'Como funciona o TOP 100 e como subir',
    icon: '🥇',
    category: 'social',
    estimatedTime: '2 min',
    steps: [
      {
        id: 'step-1',
        title: 'Ranking TOP 100 🏆',
        description: 'O ranking mostra os 100 melhores estudantes da plataforma baseado na precisão e acertos!',
        position: 'center',
        image: '🥇'
      },
      {
        id: 'step-2',
        title: 'Como o Ranking Funciona',
        description: 'Ordem: 1º Precisão (% de acertos), 2º Total de acertos. Quanto maior, melhor sua posição!',
        position: 'center',
        image: '📊'
      },
      {
        id: 'step-3',
        title: 'Posições Especiais',
        description: '#1 = Coroa dourada 👑\n#2 = Medalha prata 🥈\n#3 = Medalha bronze 🥉\n#4-100 = Número do rank',
        position: 'center',
        image: '🏅'
      },
      {
        id: 'step-4',
        title: 'Como Subir no Ranking',
        description: 'Responda mais questões corretamente! Quanto maior sua precisão e total de acertos, mais você sobe!',
        position: 'center',
        image: '📈'
      },
      {
        id: 'step-5',
        title: 'Seu Objetivo',
        description: 'Meta: Entrar no TOP 100! Continue estudando e respondendo questões para aparecer no ranking!',
        position: 'center',
        image: '🎯'
      }
    ]
  },

  {
    id: 'hashtags-busca',
    title: 'Sistema de Hashtags #',
    description: 'Entenda como usar as hashtags para encontrar pessoas',
    icon: '#️⃣',
    category: 'social',
    estimatedTime: '1 min',
    steps: [
      {
        id: 'step-1',
        title: 'Hashtags # 🏷️',
        description: 'Cada usuário tem uma hashtag única (vulgo) que funciona como um "@ do Instagram"!',
        position: 'center',
        image: '#️⃣'
      },
      {
        id: 'step-2',
        title: 'Formato da Hashtag',
        description: 'Sempre começa com # seguido do apelido. Exemplos: #NinjaEstudante, #GuardianDoRio, #FireFighter2025',
        position: 'center',
        image: '🔖'
      },
      {
        id: 'step-3',
        title: 'Buscar por Hashtag',
        description: 'Vá em Comunidade > Buscar > Digite a hashtag completa (ex: #NinjaEstudante) para encontrar o usuário!',
        position: 'center',
        image: '🔍'
      },
      {
        id: 'step-4',
        title: 'Ver Perfil Completo',
        description: 'Ao buscar, você vê: Avatar visual, bio, precisão, moedas, concurso foco e botão para conversar!',
        position: 'center',
        image: '👤'
      },
      {
        id: 'step-5',
        title: 'Compartilhe sua Hashtag',
        description: 'Compartilhe sua hashtag com amigos para eles te encontrarem facilmente na plataforma!',
        position: 'center',
        image: '📢'
      }
    ]
  }
];

// Progresso dos tutoriais
export interface TutorialProgress {
  tutorialId: string;
  completed: boolean;
  currentStep: number;
  completedAt?: Date;
}

// Função para obter tutoriais por categoria
export function getTutorialsByCategory(category: string): Tutorial[] {
  return tutorialsData.filter(t => t.category === category);
}

// Função para obter tutorial por ID
export function getTutorialById(id: string): Tutorial | undefined {
  return tutorialsData.find(t => t.id === id);
}

// Estatísticas de tutoriais
export function getTutorialStats(progress: TutorialProgress[]): {
  total: number;
  completed: number;
  percentage: number;
} {
  const total = tutorialsData.length;
  const completed = progress.filter(p => p.completed).length;
  const percentage = total > 0 ? Math.round((completed / total) * 100) : 0;
  
  return { total, completed, percentage };
}
