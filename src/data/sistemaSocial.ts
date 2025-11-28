/**
 * 👥 SISTEMA SOCIAL - REUNIÕES, GUILDS E MULTIPLAYER
 * 
 * Sistema completo de interação social entre alunos
 */

export interface Aluno {
  id: string;
  nome: string;
  avatar: string;
  nivel: number;
  xp: number;
  especialidade: string;
  casaId: string;
  online: boolean;
  coordenadas: { x: number; y: number };
}

export interface ReuniaoEstudo {
  id: string;
  anfitriao: Aluno;
  participantes: Aluno[];
  casaId: string;
  capacidadeMaxima: number;
  tema: string;
  dataInicio: Date;
  duracao: number; // minutos
  status: 'aguardando' | 'em_andamento' | 'finalizada';
  metas: {
    questoesResolvidas: number;
    xpGanho: number;
    tempoEstudado: number;
  };
}

export interface Convite {
  id: string;
  de: Aluno;
  para: Aluno;
  reuniaoId: string;
  mensagem: string;
  status: 'pendente' | 'aceito' | 'recusado';
  dataEnvio: Date;
}

export interface Guild {
  id: string;
  nome: string;
  sigla: string;
  descricao: string;
  emblema: string;
  criador: Aluno;
  lider: Aluno;
  membros: Aluno[];
  capacidadeMaxima: number;
  nivel: number;
  xpTotal: number;
  concursosVencidos: number;
  ranking: number;
  chat: MensagemGuild[];
  regras: string[];
  requisitos: {
    nivelMinimo: number;
    aprovacaoObrigatoria: boolean;
  };
  dataCriacao: Date;
  cor: string;
}

export interface MensagemGuild {
  id: string;
  autor: Aluno;
  texto: string;
  data: Date;
  tipo: 'normal' | 'sistema' | 'conquista';
}

export interface SolicitacaoGuild {
  id: string;
  aluno: Aluno;
  guildId: string;
  mensagem: string;
  status: 'pendente' | 'aprovado' | 'recusado';
  dataEnvio: Date;
}

// ========================================
// ALUNOS DISPONÍVEIS (NPCS e PLAYERS)
// ========================================
export const alunosDisponiveis: Aluno[] = [
  {
    id: 'player',
    nome: 'Você',
    avatar: '🥷',
    nivel: 5,
    xp: 1250,
    especialidade: 'Generalista',
    casaId: 'minha-casa',
    online: true,
    coordenadas: { x: 500, y: 1200 }
  },
  {
    id: 'joao',
    nome: 'João Silva',
    avatar: '👨‍💼',
    nivel: 12,
    xp: 3500,
    especialidade: 'Matemática',
    casaId: 'casa-joao',
    online: true,
    coordenadas: { x: 450, y: 1250 }
  },
  {
    id: 'maria',
    nome: 'Maria Santos',
    avatar: '👩‍🎓',
    nivel: 8,
    xp: 2100,
    especialidade: 'Português',
    casaId: 'casa-maria',
    online: true,
    coordenadas: { x: 550, y: 1250 }
  },
  {
    id: 'pedro',
    nome: 'Pedro Oliveira',
    avatar: '🎖️',
    nivel: 25,
    xp: 15000,
    especialidade: 'PM-RJ',
    casaId: 'mansao-pedro',
    online: true,
    coordenadas: { x: 400, y: 1150 }
  },
  {
    id: 'ana',
    nome: 'Ana Costa',
    avatar: '⚖️',
    nivel: 6,
    xp: 1600,
    especialidade: 'Direito',
    casaId: 'apartamento-ana',
    online: true,
    coordenadas: { x: 600, y: 1300 }
  },
  {
    id: 'carlos',
    nome: 'Carlos Ferreira',
    avatar: '🚒',
    nivel: 10,
    xp: 2800,
    especialidade: 'Bombeiros',
    casaId: 'casa-carlos',
    online: false,
    coordenadas: { x: 700, y: 1250 }
  },
  {
    id: 'juliana',
    nome: 'Juliana Lima',
    avatar: '📚',
    nivel: 15,
    xp: 4500,
    especialidade: 'História',
    casaId: 'casa-juliana',
    online: true,
    coordenadas: { x: 650, y: 1300 }
  },
  {
    id: 'rafael',
    nome: 'Rafael Souza',
    avatar: '🗺️',
    nivel: 9,
    xp: 2300,
    especialidade: 'Geografia',
    casaId: 'casa-rafael',
    online: true,
    coordenadas: { x: 550, y: 1350 }
  },
  {
    id: 'fernanda',
    nome: 'Fernanda Alves',
    avatar: '💊',
    nivel: 11,
    xp: 3100,
    especialidade: 'Saúde Pública',
    casaId: 'casa-fernanda',
    online: false,
    coordenadas: { x: 750, y: 1300 }
  },
  {
    id: 'bruno',
    nome: 'Bruno Mendes',
    avatar: '📋',
    nivel: 14,
    xp: 4000,
    especialidade: 'INSS',
    casaId: 'casa-bruno',
    online: true,
    coordenadas: { x: 500, y: 1350 }
  }
];

// ========================================
// GUILDS PRÉ-EXISTENTES
// ========================================
export const guildsExistentes: Guild[] = [
  {
    id: 'guild-pm',
    nome: 'Futuros Policiais do RJ',
    sigla: 'FPRJ',
    descricao: 'Guild dedicada a estudantes que querem passar no concurso da PM-RJ. Estudos diários e simulados semanais.',
    emblema: '👮',
    criador: alunosDisponiveis.find(a => a.id === 'pedro')!,
    lider: alunosDisponiveis.find(a => a.id === 'pedro')!,
    membros: [
      alunosDisponiveis.find(a => a.id === 'pedro')!,
      alunosDisponiveis.find(a => a.id === 'joao')!,
      alunosDisponiveis.find(a => a.id === 'carlos')!,
      alunosDisponiveis.find(a => a.id === 'bruno')!
    ],
    capacidadeMaxima: 50,
    nivel: 8,
    xpTotal: 25000,
    concursosVencidos: 3,
    ranking: 1,
    chat: [],
    regras: [
      'Participar de pelo menos 3 simulados por semana',
      'Ajudar outros membros com dúvidas',
      'Respeitar todos os membros',
      'Compartilhar materiais de estudo'
    ],
    requisitos: {
      nivelMinimo: 5,
      aprovacaoObrigatoria: true
    },
    dataCriacao: new Date('2024-01-15'),
    cor: '#3b82f6'
  },
  {
    id: 'guild-bombeiros',
    nome: 'Guerreiros do CBM-RJ',
    sigla: 'GCBM',
    descricao: 'Estudantes focados no concurso de Bombeiros. Treinamento físico e mental.',
    emblema: '🚒',
    criador: alunosDisponiveis.find(a => a.id === 'carlos')!,
    lider: alunosDisponiveis.find(a => a.id === 'carlos')!,
    membros: [
      alunosDisponiveis.find(a => a.id === 'carlos')!,
      alunosDisponiveis.find(a => a.id === 'rafael')!
    ],
    capacidadeMaxima: 50,
    nivel: 5,
    xpTotal: 12000,
    concursosVencidos: 1,
    ranking: 3,
    chat: [],
    regras: [
      'Dedicação aos estudos',
      'Apoio mútuo',
      'Treino físico semanal'
    ],
    requisitos: {
      nivelMinimo: 3,
      aprovacaoObrigatoria: false
    },
    dataCriacao: new Date('2024-02-10'),
    cor: '#ef4444'
  },
  {
    id: 'guild-alfabetizacao',
    nome: 'Alfabetizadores Unidos',
    sigla: 'ALFA',
    descricao: 'Guild para quem está começando ou quer ensinar alfabetização. Todos são bem-vindos!',
    emblema: '✏️',
    criador: alunosDisponiveis.find(a => a.id === 'maria')!,
    lider: alunosDisponiveis.find(a => a.id === 'maria')!,
    membros: [
      alunosDisponiveis.find(a => a.id === 'maria')!,
      alunosDisponiveis.find(a => a.id === 'ana')!,
      alunosDisponiveis.find(a => a.id === 'juliana')!
    ],
    capacidadeMaxima: 100,
    nivel: 3,
    xpTotal: 8000,
    concursosVencidos: 0,
    ranking: 5,
    chat: [],
    regras: [
      'Respeito com iniciantes',
      'Paciência e empatia',
      'Compartilhar conhecimento'
    ],
    requisitos: {
      nivelMinimo: 1,
      aprovacaoObrigatoria: false
    },
    dataCriacao: new Date('2024-03-01'),
    cor: '#10b981'
  },
  {
    id: 'guild-elite',
    nome: 'Elite dos Concurseiros',
    sigla: 'ELITE',
    descricao: 'Guild exclusiva para os TOP players. Apenas os melhores!',
    emblema: '⭐',
    criador: alunosDisponiveis.find(a => a.id === 'pedro')!,
    lider: alunosDisponiveis.find(a => a.id === 'pedro')!,
    membros: [
      alunosDisponiveis.find(a => a.id === 'pedro')!,
      alunosDisponiveis.find(a => a.id === 'juliana')!,
      alunosDisponiveis.find(a => a.id === 'bruno')!
    ],
    capacidadeMaxima: 20,
    nivel: 15,
    xpTotal: 50000,
    concursosVencidos: 10,
    ranking: 1,
    chat: [],
    regras: [
      'Manter média de 80% nos simulados',
      'Estudar no mínimo 4 horas por dia',
      'Participar de todas as competições',
      'Respeitar a hierarquia'
    ],
    requisitos: {
      nivelMinimo: 10,
      aprovacaoObrigatoria: true
    },
    dataCriacao: new Date('2024-01-01'),
    cor: '#fbbf24'
  },
  {
    id: 'guild-inss',
    nome: 'Futuros Servidores INSS',
    sigla: 'FINSS',
    descricao: 'Focados em passar no concurso do INSS. Direito Previdenciário é nossa especialidade.',
    emblema: '📋',
    criador: alunosDisponiveis.find(a => a.id === 'bruno')!,
    lider: alunosDisponiveis.find(a => a.id === 'bruno')!,
    membros: [
      alunosDisponiveis.find(a => a.id === 'bruno')!,
      alunosDisponiveis.find(a => a.id === 'fernanda')!
    ],
    capacidadeMaxima: 50,
    nivel: 6,
    xpTotal: 15000,
    concursosVencidos: 2,
    ranking: 2,
    chat: [],
    regras: [
      'Foco em Direito Previdenciário',
      'Simulados semanais obrigatórios',
      'Compartilhar jurisprudências'
    ],
    requisitos: {
      nivelMinimo: 4,
      aprovacaoObrigatoria: true
    },
    dataCriacao: new Date('2024-02-01'),
    cor: '#8b5cf6'
  }
];

// ========================================
// FUNÇÕES AUXILIARES
// ========================================

export function criarReuniao(
  anfitriao: Aluno,
  casaId: string,
  tema: string,
  capacidade: number
): ReuniaoEstudo {
  return {
    id: `reuniao-${Date.now()}`,
    anfitriao,
    participantes: [anfitriao],
    casaId,
    capacidadeMaxima: capacidade,
    tema,
    dataInicio: new Date(),
    duracao: 120,
    status: 'aguardando',
    metas: {
      questoesResolvidas: 0,
      xpGanho: 0,
      tempoEstudado: 0
    }
  };
}

export function criarConvite(
  de: Aluno,
  para: Aluno,
  reuniaoId: string,
  mensagem: string
): Convite {
  return {
    id: `convite-${Date.now()}`,
    de,
    para,
    reuniaoId,
    mensagem,
    status: 'pendente',
    dataEnvio: new Date()
  };
}

export function criarGuild(
  criador: Aluno,
  nome: string,
  sigla: string,
  descricao: string,
  emblema: string,
  cor: string,
  requisitos: { nivelMinimo: number; aprovacaoObrigatoria: boolean }
): Guild {
  return {
    id: `guild-${Date.now()}`,
    nome,
    sigla,
    descricao,
    emblema,
    criador,
    lider: criador,
    membros: [criador],
    capacidadeMaxima: 50,
    nivel: 1,
    xpTotal: 0,
    concursosVencidos: 0,
    ranking: 999,
    chat: [],
    regras: [
      'Respeitar todos os membros',
      'Participar ativamente',
      'Ajudar outros membros'
    ],
    requisitos,
    dataCriacao: new Date(),
    cor
  };
}

export function calcularBonusGrupo(numeroParticipantes: number): number {
  // Bônus de XP por estudar em grupo
  const bonusPorPessoa = 0.1; // 10% por pessoa
  return 1 + (numeroParticipantes - 1) * bonusPorPessoa;
}

export function calcularBonusGuild(nivelGuild: number): number {
  // Bônus de XP baseado no nível da guild
  return 1 + (nivelGuild * 0.05); // 5% por nível da guild
}
