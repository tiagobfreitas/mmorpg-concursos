/**
 * 🛰️ SISTEMA DE COORDENADAS DO MAPA SATÉLITE
 * 
 * Todas as funcionalidades do sistema com coordenadas precisas
 */

export type CategoriaLocal = 
  | 'educacao' 
  | 'concurso' 
  | 'social' 
  | 'comercio' 
  | 'residencial' 
  | 'servico' 
  | 'lazer'
  | 'transporte';

export interface LocalMapa {
  id: string;
  nome: string;
  categoria: CategoriaLocal;
  coordenadas: { x: number; y: number };
  icone: string;
  cor: string;
  descricao: string;
  funcionalidades: string[];
  nivel_minimo: number;
  bloqueado: boolean;
  dono?: string; // Para casas de amigos
  tipo_imovel?: 'casa' | 'apartamento' | 'mansao' | 'comercial';
  capacidade?: number; // Quantas pessoas podem visitar ao mesmo tempo
}

/**
 * MAPA PRINCIPAL - 2000x2000 pixels
 * Região: Rio de Janeiro e arredores
 * Vista de satélite
 */
export const todosLocaisMapa: LocalMapa[] = [
  // ========================================
  // 🎓 CATEGORIA: EDUCAÇÃO
  // ========================================
  {
    id: 'biblioteca-nacional',
    nome: 'Biblioteca Nacional',
    categoria: 'educacao',
    coordenadas: { x: 1000, y: 950 },
    icone: '📚',
    cor: '#3b82f6',
    descricao: 'Maior acervo literário do país. Estude português, literatura e redação.',
    funcionalidades: [
      'Português Básico (50 questões)',
      'Português Avançado (50 questões)',
      'Literatura Brasileira (50 questões)',
      'Redação - Treino',
      'Biblioteca de livros digitais',
      'Sala de estudos (multiplayer)'
    ],
    nivel_minimo: 1,
    bloqueado: false
  },
  {
    id: 'museu-historia',
    nome: 'Museu de História do Brasil',
    categoria: 'educacao',
    coordenadas: { x: 1050, y: 920 },
    icone: '🏛️',
    cor: '#3b82f6',
    descricao: 'Aprenda toda a história do Brasil de forma interativa.',
    funcionalidades: [
      'Brasil Colônia (50 questões)',
      'Brasil Império (50 questões)',
      'Brasil República (50 questões)',
      'História Contemporânea (50 questões)',
      'História do Rio de Janeiro (50 questões)',
      'História Mundial (50 questões)',
      'Tour virtual 3D'
    ],
    nivel_minimo: 1,
    bloqueado: false
  },
  {
    id: 'instituto-geografia',
    nome: 'Instituto Geográfico Brasileiro',
    categoria: 'educacao',
    coordenadas: { x: 1100, y: 900 },
    icone: '🗺️',
    cor: '#3b82f6',
    descricao: 'Geografia física, política e econômica do Brasil e do mundo.',
    funcionalidades: [
      'Geografia do Brasil (50 questões)',
      'Geografia Mundial (50 questões)',
      'Geopolítica (50 questões)',
      'Cartografia (50 questões)',
      'Meio Ambiente (50 questões)',
      'Mapa interativo 3D'
    ],
    nivel_minimo: 1,
    bloqueado: false
  },
  {
    id: 'academia-matematica',
    nome: 'Academia de Matemática',
    categoria: 'educacao',
    coordenadas: { x: 950, y: 880 },
    icone: '➗',
    cor: '#3b82f6',
    descricao: 'Do básico ao avançado. Raciocínio lógico e matemática para concursos.',
    funcionalidades: [
      'Matemática Básica (50 questões)',
      'Matemática Intermediária (50 questões)',
      'Matemática Avançada (50 questões)',
      'Raciocínio Lógico (50 questões)',
      'Estatística (50 questões)',
      'Matemática Financeira (50 questões)',
      'Calculadora interativa',
      'Desafios diários'
    ],
    nivel_minimo: 1,
    bloqueado: false
  },
  {
    id: 'escola-alfabetizacao',
    nome: 'Escola de Alfabetização',
    categoria: 'educacao',
    coordenadas: { x: 850, y: 1100 },
    icone: '✏️',
    cor: '#3b82f6',
    descricao: 'Alfabetização de crianças e adultos. Aprenda a ler e escrever.',
    funcionalidades: [
      'Alfabetização Infantil (50 questões)',
      'Alfabetização Adultos (50 questões)',
      'Vogais e Consoantes',
      'Sílabas e Palavras',
      'Frases e Textos',
      'Jogos educativos'
    ],
    nivel_minimo: 1,
    bloqueado: false
  },

  // ========================================
  // 👮 CATEGORIA: CONCURSOS
  // ========================================
  {
    id: 'academia-pm-rj',
    nome: 'Academia de Polícia Militar - RJ',
    categoria: 'concurso',
    coordenadas: { x: 800, y: 950 },
    icone: '👮',
    cor: '#f59e0b',
    descricao: 'Prepare-se para o concurso da PM-RJ. Treinamento completo.',
    funcionalidades: [
      'PM-RJ Soldado - Português (50 questões)',
      'PM-RJ Soldado - Matemática (50 questões)',
      'PM-RJ Soldado - Conhecimentos Gerais (50 questões)',
      'PM-RJ Cabo (50 questões)',
      'PM-RJ Sargento (50 questões)',
      'Legislação Policial (50 questões)',
      'Simulado completo',
      'Ranking de alunos',
      'Sala de guerra (multiplayer)'
    ],
    nivel_minimo: 1,
    bloqueado: false
  },
  {
    id: 'quartel-bombeiros',
    nome: 'Quartel do Corpo de Bombeiros - RJ',
    categoria: 'concurso',
    coordenadas: { x: 750, y: 1000 },
    icone: '🚒',
    cor: '#ef4444',
    descricao: 'Concurso CBM-RJ. Salvamento, primeiros socorros e mais.',
    funcionalidades: [
      'CBM-RJ Soldado - Português (50 questões)',
      'CBM-RJ Soldado - Matemática (50 questões)',
      'CBM-RJ Cabo (50 questões)',
      'Primeiros Socorros (50 questões)',
      'Prevenção de Incêndios (50 questões)',
      'Legislação Bombeiros (50 questões)',
      'Simulado completo',
      'Treinamento físico virtual'
    ],
    nivel_minimo: 1,
    bloqueado: false
  },
  {
    id: 'instituto-inss',
    nome: 'Instituto INSS',
    categoria: 'concurso',
    coordenadas: { x: 1200, y: 1000 },
    icone: '📋',
    cor: '#f59e0b',
    descricao: 'Concurso INSS - Técnico e Analista do Seguro Social.',
    funcionalidades: [
      'INSS Técnico - Português (50 questões)',
      'INSS Técnico - Raciocínio Lógico (50 questões)',
      'INSS Técnico - Informática (50 questões)',
      'INSS Analista (50 questões)',
      'Direito Previdenciário (50 questões)',
      'Direito Constitucional (50 questões)',
      'Simulados semanais',
      'Atendimento ao público (simulação)'
    ],
    nivel_minimo: 2,
    bloqueado: false
  },
  {
    id: 'policia-federal',
    nome: 'Academia da Polícia Federal',
    categoria: 'concurso',
    coordenadas: { x: 700, y: 850 },
    icone: '🚓',
    cor: '#1e40af',
    descricao: 'Concurso PF - Um dos mais disputados do Brasil.',
    funcionalidades: [
      'PF Agente - Português (50 questões)',
      'PF Agente - Raciocínio Lógico (50 questões)',
      'PF Agente - Informática (50 questões)',
      'PF Agente - Atualidades (50 questões)',
      'Direito Penal (50 questões)',
      'Direito Constitucional (50 questões)',
      'Legislação Especial (50 questões)',
      'Investigação Criminal (simulação)'
    ],
    nivel_minimo: 5,
    bloqueado: true
  },
  {
    id: 'receita-federal',
    nome: 'Receita Federal do Brasil',
    categoria: 'concurso',
    coordenadas: { x: 1300, y: 950 },
    icone: '💰',
    cor: '#10b981',
    descricao: 'Concurso Auditor Fiscal - Alta remuneração.',
    funcionalidades: [
      'Auditor - Português (50 questões)',
      'Auditor - Raciocínio Lógico (50 questões)',
      'Auditor - Contabilidade (50 questões)',
      'Auditor - Direito Tributário (50 questões)',
      'Auditor - Economia (50 questões)',
      'Simulados mensais'
    ],
    nivel_minimo: 8,
    bloqueado: true
  },

  // ========================================
  // 🏪 CATEGORIA: COMÉRCIO
  // ========================================
  {
    id: 'farmacia-central',
    nome: 'Farmácia Central',
    categoria: 'comercio',
    coordenadas: { x: 1100, y: 1050 },
    icone: '💊',
    cor: '#06b6d4',
    descricao: 'Compre itens, poções de XP e mais. Aprenda sobre medicamentos.',
    funcionalidades: [
      'Loja de itens (poções, boosts)',
      'Farmacologia (50 questões)',
      'Primeiros Socorros (50 questões)',
      'Sistema de saúde brasileiro',
      'Troca de moedas por itens',
      'Missões diárias'
    ],
    nivel_minimo: 1,
    bloqueado: false
  },
  {
    id: 'mecanica-carros',
    nome: 'Mecânica de Carros',
    categoria: 'comercio',
    coordenadas: { x: 650, y: 1100 },
    icone: '🚗',
    cor: '#6366f1',
    descricao: 'Customize seu avatar, compre veículos. Aprenda mecânica.',
    funcionalidades: [
      'Loja de veículos virtuais',
      'Customização de personagem',
      'Mecânica Automotiva (50 questões)',
      'Eletrônica Automotiva (50 questões)',
      'Corrida multiplayer',
      'Garagem pessoal'
    ],
    nivel_minimo: 1,
    bloqueado: false
  },
  {
    id: 'loja-roupas',
    nome: 'Loja de Roupas "Estilo Ninja"',
    categoria: 'comercio',
    coordenadas: { x: 950, y: 1150 },
    icone: '👔',
    cor: '#ec4899',
    descricao: 'Vista seu personagem com estilo. Uniformes de concursos.',
    funcionalidades: [
      'Loja de roupas e acessórios',
      'Uniformes (PM, Bombeiros, PF, etc)',
      'Roupas casuais',
      'Acessórios (mochilas, óculos)',
      'Provador virtual',
      'Desfiles de moda (evento)'
    ],
    nivel_minimo: 1,
    bloqueado: false
  },
  {
    id: 'supermercado',
    nome: 'Supermercado "Saber+"',
    categoria: 'comercio',
    coordenadas: { x: 1250, y: 1100 },
    icone: '🛒',
    cor: '#10b981',
    descricao: 'Compre itens do dia a dia. Aprenda matemática financeira.',
    funcionalidades: [
      'Loja de consumíveis',
      'Matemática Financeira (50 questões)',
      'Economia Doméstica',
      'Sistema de descontos',
      'Cashback em moedas',
      'Lista de compras colaborativa'
    ],
    nivel_minimo: 1,
    bloqueado: false
  },

  // ========================================
  // 🏠 CATEGORIA: RESIDENCIAL (Casas de Amigos)
  // ========================================
  {
    id: 'minha-casa',
    nome: 'Minha Casa',
    categoria: 'residencial',
    coordenadas: { x: 500, y: 1200 },
    icone: '🏠',
    cor: '#fbbf24',
    descricao: 'Sua casa pessoal. Decore, receba amigos e estude em paz.',
    funcionalidades: [
      'Decoração customizável',
      'Sala de estudos privada',
      'Biblioteca pessoal',
      'Quadro de conquistas',
      'Receber até 10 amigos',
      'Sistema de som (música ambiente)',
      'Pet virtual'
    ],
    nivel_minimo: 1,
    bloqueado: false,
    tipo_imovel: 'casa',
    capacidade: 10
  },
  {
    id: 'casa-joao',
    nome: 'Casa do João',
    categoria: 'residencial',
    coordenadas: { x: 450, y: 1250 },
    icone: '🏡',
    cor: '#8b5cf6',
    descricao: 'João Silva - Nível 12 - Especialista em Matemática',
    funcionalidades: [
      'Visitar amigo',
      'Estudar juntos',
      'Ver conquistas',
      'Jogar mini-games',
      'Chat privado',
      'Trocar dicas de estudo'
    ],
    nivel_minimo: 1,
    bloqueado: false,
    dono: 'João Silva',
    tipo_imovel: 'casa',
    capacidade: 8
  },
  {
    id: 'casa-maria',
    nome: 'Casa da Maria',
    categoria: 'residencial',
    coordenadas: { x: 550, y: 1250 },
    icone: '🏡',
    cor: '#ec4899',
    descricao: 'Maria Santos - Nível 8 - Especialista em Português',
    funcionalidades: [
      'Visitar amigo',
      'Estudar juntos',
      'Grupo de estudos',
      'Competições amigáveis',
      'Sistema de mentoria'
    ],
    nivel_minimo: 1,
    bloqueado: false,
    dono: 'Maria Santos',
    tipo_imovel: 'casa',
    capacidade: 6
  },
  {
    id: 'mansao-pedro',
    nome: 'Mansão do Pedro',
    categoria: 'residencial',
    coordenadas: { x: 400, y: 1150 },
    icone: '🏰',
    cor: '#f59e0b',
    descricao: 'Pedro Oliveira - Nível 25 - TOP 1 do Ranking',
    funcionalidades: [
      'Visitar TOP player',
      'Sala de troféus',
      'Arena de duelos',
      'Biblioteca premium',
      'Cinema (aulas gravadas)',
      'Piscina virtual',
      'Receber até 20 amigos'
    ],
    nivel_minimo: 5,
    bloqueado: false,
    dono: 'Pedro Oliveira',
    tipo_imovel: 'mansao',
    capacidade: 20
  },
  {
    id: 'apartamento-ana',
    nome: 'Apartamento da Ana',
    categoria: 'residencial',
    coordenadas: { x: 600, y: 1300 },
    icone: '🏢',
    cor: '#06b6d4',
    descricao: 'Ana Costa - Nível 6 - Estudante de Direito',
    funcionalidades: [
      'Visitar amigo',
      'Estudar Direito juntos',
      'Biblioteca jurídica',
      'Simulados em grupo'
    ],
    nivel_minimo: 1,
    bloqueado: false,
    dono: 'Ana Costa',
    tipo_imovel: 'apartamento',
    capacidade: 4
  },

  // ========================================
  // 🎮 CATEGORIA: LAZER
  // ========================================
  {
    id: 'praca-central',
    nome: 'Praça Central',
    categoria: 'lazer',
    coordenadas: { x: 1000, y: 1100 },
    icone: '🌳',
    cor: '#10b981',
    descricao: 'Ponto de encontro. Converse com outros jogadores.',
    funcionalidades: [
      'Chat global',
      'Encontrar amigos',
      'Eventos especiais',
      'Feira de trocas',
      'Músicos NPC',
      'Descanso (regenera energia)'
    ],
    nivel_minimo: 1,
    bloqueado: false,
    capacidade: 100
  },
  {
    id: 'cinema',
    nome: 'Cinema Educativo',
    categoria: 'lazer',
    coordenadas: { x: 1150, y: 1150 },
    icone: '🎬',
    cor: '#ef4444',
    descricao: 'Assista aulas em vídeo, documentários e palestras.',
    funcionalidades: [
      'Videoaulas gravadas',
      'Documentários educativos',
      'Palestras de professores',
      'Cinema com amigos (até 50)',
      'Sistema de notas',
      'Comentários em tempo real'
    ],
    nivel_minimo: 1,
    bloqueado: false,
    capacidade: 50
  },
  {
    id: 'parque',
    nome: 'Parque dos Estudantes',
    categoria: 'lazer',
    coordenadas: { x: 800, y: 1200 },
    icone: '🎡',
    cor: '#f59e0b',
    descricao: 'Mini-games educativos, relaxamento e diversão.',
    funcionalidades: [
      'Quiz rápido (1 minuto)',
      'Duelos de conhecimento',
      'Corrida de obstáculos',
      'Caça ao tesouro educativo',
      'Pesca relaxante',
      'Caminhada (ganhar XP passivo)'
    ],
    nivel_minimo: 1,
    bloqueado: false,
    capacidade: 30
  },
  {
    id: 'estadio',
    nome: 'Estádio "Conhecimento FC"',
    categoria: 'lazer',
    coordenadas: { x: 1350, y: 1200 },
    icone: '⚽',
    cor: '#10b981',
    descricao: 'Campeonatos de conhecimento. Torneios e competições.',
    funcionalidades: [
      'Torneios semanais',
      'Campeonato brasileiro de quiz',
      'Duelos 1v1',
      'Partidas em equipe (5v5)',
      'Arquibancada (assistir)',
      'Transmissão ao vivo',
      'Troféus e medalhas'
    ],
    nivel_minimo: 3,
    bloqueado: false,
    capacidade: 100
  },

  // ========================================
  // 🔧 CATEGORIA: SERVIÇOS
  // ========================================
  {
    id: 'banco',
    nome: 'Banco do Concurseiro',
    categoria: 'servico',
    coordenadas: { x: 1250, y: 950 },
    icone: '🏦',
    cor: '#1e40af',
    descricao: 'Gerencie suas moedas, faça investimentos e aprenda finanças.',
    funcionalidades: [
      'Conta bancária virtual',
      'Investimentos (renda fixa/variável)',
      'Empréstimos (com juros baixos)',
      'Matemática Financeira (50 questões)',
      'Economia Brasileira (50 questões)',
      'Simulador de investimentos',
      'Extrato e histórico'
    ],
    nivel_minimo: 2,
    bloqueado: false
  },
  {
    id: 'correios',
    nome: 'Correios',
    categoria: 'servico',
    coordenadas: { x: 900, y: 1050 },
    icone: '📮',
    cor: '#eab308',
    descricao: 'Sistema de mensagens, envio de presentes entre jogadores.',
    funcionalidades: [
      'Caixa de mensagens',
      'Enviar presentes',
      'Receber recompensas',
      'Notificações',
      'Correio dos concursos (editais)',
      'Certificados digitais'
    ],
    nivel_minimo: 1,
    bloqueado: false
  },
  {
    id: 'prefeitura',
    nome: 'Prefeitura',
    categoria: 'servico',
    coordenadas: { x: 1050, y: 850 },
    icone: '🏛️',
    cor: '#6366f1',
    descricao: 'Administração da cidade. Editais, eventos e ranking.',
    funcionalidades: [
      'Editais de concursos',
      'Calendário de eventos',
      'Ranking geral',
      'Ranking por matéria',
      'Trocar moedas por certificados',
      'Administração Pública (50 questões)',
      'Direito Administrativo (50 questões)'
    ],
    nivel_minimo: 1,
    bloqueado: false
  },
  {
    id: 'hospital',
    nome: 'Hospital Central',
    categoria: 'servico',
    coordenadas: { x: 850, y: 900 },
    icone: '🏥',
    cor: '#ef4444',
    descricao: 'Recupere energia, aprenda saúde pública e biomedicina.',
    funcionalidades: [
      'Recuperar energia (grátis)',
      'Saúde Pública (50 questões)',
      'Biomedicina Básica (50 questões)',
      'Enfermagem (50 questões)',
      'Sistema SUS (50 questões)',
      'Primeiros Socorros VR',
      'Mini-game: Cirurgião Simulator'
    ],
    nivel_minimo: 1,
    bloqueado: false
  },

  // ========================================
  // 🚌 CATEGORIA: TRANSPORTE
  // ========================================
  {
    id: 'rodoviaria',
    nome: 'Rodoviária Central',
    categoria: 'transporte',
    coordenadas: { x: 500, y: 900 },
    icone: '🚌',
    cor: '#6366f1',
    descricao: 'Viaje para outras cidades do Brasil rapidamente.',
    funcionalidades: [
      'Fast travel para capitais',
      'Ônibus interestadual',
      'Mapa de rotas',
      'Geografia prática',
      'Comprar passagens (com desconto)',
      'Chat durante viagem'
    ],
    nivel_minimo: 2,
    bloqueado: false
  },
  {
    id: 'aeroporto',
    nome: 'Aeroporto Internacional',
    categoria: 'transporte',
    coordenadas: { x: 1400, y: 800 },
    icone: '✈️',
    cor: '#0ea5e9',
    descricao: 'Viagem instantânea para qualquer estado. Viagens internacionais futuras.',
    funcionalidades: [
      'Teleporte para qualquer estado',
      'Voos nacionais',
      'Voos internacionais (em breve)',
      'Check-in virtual',
      'Loja duty-free',
      'Geografia Mundial (50 questões)'
    ],
    nivel_minimo: 5,
    bloqueado: false
  },
  {
    id: 'metro',
    nome: 'Estação de Metrô',
    categoria: 'transporte',
    coordenadas: { x: 1000, y: 1000 },
    icone: '🚇',
    cor: '#f59e0b',
    descricao: 'Transporte rápido dentro da cidade (mapa atual).',
    funcionalidades: [
      'Fast travel no mapa atual',
      '10 estações conectadas',
      'Grátis (sem custo)',
      'Mapa do metrô',
      'Geografia urbana',
      'Estudar durante viagem (bônus XP)'
    ],
    nivel_minimo: 1,
    bloqueado: false
  },

  // ========================================
  // 👥 CATEGORIA: SOCIAL
  // ========================================
  {
    id: 'guild-hall',
    nome: 'Salão das Guildas',
    categoria: 'social',
    coordenadas: { x: 700, y: 1150 },
    icone: '🏰',
    cor: '#8b5cf6',
    descricao: 'Crie ou entre em guildas (grupos de estudo). Competições entre guildas.',
    funcionalidades: [
      'Criar guilda (até 50 membros)',
      'Entrar em guilda',
      'Chat da guilda',
      'Missões em grupo',
      'Guerra entre guildas',
      'Ranking de guildas',
      'Sala de reuniões',
      'Quadro de avisos'
    ],
    nivel_minimo: 3,
    bloqueado: false,
    capacidade: 200
  },
  {
    id: 'anfiteatro',
    nome: 'Anfiteatro',
    categoria: 'social',
    coordenadas: { x: 950, y: 1000 },
    icone: '🎭',
    cor: '#ec4899',
    descricao: 'Palestras ao vivo, aulas especiais e eventos da comunidade.',
    funcionalidades: [
      'Aulas ao vivo',
      'Palestras de experts',
      'Eventos especiais',
      'Sistema de perguntas',
      'Gravação de aulas',
      'Transmissão para até 500 pessoas',
      'Palco para professores'
    ],
    nivel_minimo: 1,
    bloqueado: false,
    capacidade: 500
  },
  {
    id: 'cafe',
    nome: 'Café dos Concurseiros',
    categoria: 'social',
    coordenadas: { x: 1100, y: 1000 },
    icone: '☕',
    cor: '#92400e',
    descricao: 'Relaxe, converse e faça networking com outros estudantes.',
    funcionalidades: [
      'Chat casual',
      'Mesas compartilhadas (4 pessoas)',
      'Café virtual (aumenta energia)',
      'Quadro de avisos',
      'Matchmaking (encontrar parceiro de estudos)',
      'Mini-quiz divertido',
      'Sistema de amizade'
    ],
    nivel_minimo: 1,
    bloqueado: false,
    capacidade: 40
  }
];

/**
 * Categorias e suas cores no mapa
 */
export const categoriasCores: Record<CategoriaLocal, { nome: string; cor: string; icone: string }> = {
  educacao: { nome: 'Educação', cor: '#3b82f6', icone: '🎓' },
  concurso: { nome: 'Concursos', cor: '#f59e0b', icone: '👮' },
  social: { nome: 'Social', cor: '#8b5cf6', icone: '👥' },
  comercio: { nome: 'Comércio', cor: '#10b981', icone: '🏪' },
  residencial: { nome: 'Residencial', cor: '#ec4899', icone: '🏠' },
  servico: { nome: 'Serviços', cor: '#6366f1', icone: '🔧' },
  lazer: { nome: 'Lazer', cor: '#f59e0b', icone: '🎮' },
  transporte: { nome: 'Transporte', cor: '#0ea5e9', icone: '🚌' }
};

/**
 * Estatísticas do mapa
 */
export const estatisticasMapa = {
  totalLocais: todosLocaisMapa.length,
  porCategoria: {
    educacao: todosLocaisMapa.filter(l => l.categoria === 'educacao').length,
    concurso: todosLocaisMapa.filter(l => l.categoria === 'concurso').length,
    social: todosLocaisMapa.filter(l => l.categoria === 'social').length,
    comercio: todosLocaisMapa.filter(l => l.categoria === 'comercio').length,
    residencial: todosLocaisMapa.filter(l => l.categoria === 'residencial').length,
    servico: todosLocaisMapa.filter(l => l.categoria === 'servico').length,
    lazer: todosLocaisMapa.filter(l => l.categoria === 'lazer').length,
    transporte: todosLocaisMapa.filter(l => l.categoria === 'transporte').length
  },
  locaisBloqueados: todosLocaisMapa.filter(l => l.bloqueado).length,
  locaisDesbloqueados: todosLocaisMapa.filter(l => !l.bloqueado).length,
  casasAmigos: todosLocaisMapa.filter(l => l.dono).length
};
