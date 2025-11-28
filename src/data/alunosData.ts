/**
 * 🎓 BANCO DE DADOS DE ALUNOS
 * Sistema de IDs únicos com hashtag
 */

export interface AlunoPublico {
  id: string;
  studentId: string; // ID único com # (ex: #1, #2, #3)
  name: string;
  vulgo: string;
  bio?: string;
  bioInvestidores?: string;
  avatar: string; // emoji ou URL
  nivel: number;
  xp: number;
  totalQuestions: number;
  correctAnswers: number;
  accuracy: number; // percentual de acertos
  coins: number;
  streak: number;
  conquistas: string[];
  concursoFoco?: string;
  online: boolean;
  ultimoAcesso: Date;
  rank: number; // posição no ranking geral
  // Campos opcionais de perfil
  idade?: number;
  cidade?: string;
  estadoCivil?: string;
  hobby?: string;
}

// 🎯 LISTA DE TODOS OS ALUNOS DA PLATAFORMA
export const todosAlunos: AlunoPublico[] = [
  {
    id: '1',
    studentId: '#1',
    name: 'Tiago Nunes',
    vulgo: '#TiagoNinja',
    bio: 'Futuro policial militar! Determinado e focado na aprovação 💪🔵',
    bioInvestidores: 'Desenvolvo um app de segurança comunitária que conecta moradores e policiais em tempo real. Já tenho 50 beta testers e busco investimento para escalar a solução!',
    avatar: '🥷',
    nivel: 12,
    xp: 4850,
    totalQuestions: 450,
    correctAnswers: 360,
    accuracy: 80,
    coins: 1250,
    streak: 15,
    conquistas: ['primeira-questao', 'streak-7-dias', 'top-10', 'mestre-portugues'],
    concursoFoco: 'PM-ERJ',
    online: true,
    ultimoAcesso: new Date(),
    rank: 3,
    idade: 24,
    cidade: 'Rio de Janeiro - RJ',
    estadoCivil: 'solteiro',
    hobby: 'Artes marciais'
  },
  {
    id: '2',
    studentId: '#2',
    name: 'Ana Carolina Silva',
    vulgo: '#AnaEstudante',
    bio: 'Estudando para INSS! Mãe de 2, guerreira e não desisto nunca! 👩‍👧‍👦📚',
    bioInvestidores: 'Criei uma metodologia de estudos para mães concurseiras com 95% de aprovação. Busco investimento para transformar isso em um curso online e ajudar milhares de mulheres!',
    avatar: '👩‍🎓',
    nivel: 18,
    xp: 7200,
    totalQuestions: 680,
    correctAnswers: 578,
    accuracy: 85,
    coins: 2150,
    streak: 23,
    conquistas: ['primeira-questao', 'streak-21-dias', 'top-5', 'rainha-dos-estudos', 'mae-guerreira'],
    concursoFoco: 'INSS',
    online: true,
    ultimoAcesso: new Date(),
    rank: 1,
    idade: 32,
    cidade: 'Niterói - RJ',
    estadoCivil: 'casada',
    hobby: 'Ler romances'
  },
  {
    id: '3',
    studentId: '#3',
    name: 'Pedro Henrique Costa',
    vulgo: '#PedroTech',
    bio: 'Dev Full Stack virando Bombeiro! A vida é sobre mudanças 🚒💻',
    bioInvestidores: 'Aplicativo de gamificação para estudos com IA que já tem 1000 usuários ativos. Receita recorrente de R$5k/mês. Procuro investidores para expansão nacional e contratação de time!',
    avatar: '👨‍💻',
    nivel: 15,
    xp: 6100,
    totalQuestions: 520,
    correctAnswers: 416,
    accuracy: 80,
    coins: 1800,
    streak: 18,
    conquistas: ['primeira-questao', 'streak-14-dias', 'top-20', 'tech-ninja'],
    concursoFoco: 'CBM-ERJ',
    online: false,
    ultimoAcesso: new Date(Date.now() - 2 * 60 * 60 * 1000), // 2h atrás
    rank: 8,
    idade: 28,
    cidade: 'Rio de Janeiro - RJ',
    estadoCivil: 'solteiro',
    hobby: 'Programar'
  },
  {
    id: '4',
    studentId: '#4',
    name: 'Mariana Oliveira',
    vulgo: '#MariGuerrreira',
    bio: 'Alfabetização é o primeiro passo! Ensinando e aprendendo todos os dias 📖✨',
    bioInvestidores: 'Projeto social de alfabetização em comunidades carentes. Já alfabetizei 200 adultos gratuitamente. Busco patrocínio para expandir e atingir 1000 pessoas em 2025!',
    avatar: '👩‍🏫',
    nivel: 8,
    xp: 2400,
    totalQuestions: 180,
    correctAnswers: 153,
    accuracy: 85,
    coins: 650,
    streak: 12,
    conquistas: ['primeira-questao', 'professora-nota-10', 'amiga-das-letras'],
    concursoFoco: 'ALFABETIZACAO',
    online: true,
    ultimoAcesso: new Date(),
    rank: 45,
    idade: 45,
    cidade: 'Duque de Caxias - RJ',
    estadoCivil: 'casada',
    hobby: 'Voluntariado'
  },
  {
    id: '5',
    studentId: '#5',
    name: 'Rafael Santos',
    vulgo: '#RafaGamer',
    bio: 'Gamer e concurseiro! Quem disse que não dá pra fazer os dois? 🎮📚',
    bioInvestidores: 'Plataforma de e-sports educacional onde jovens competem resolvendo questões de concursos. MVP pronto, busco seed de R$100k para lançamento!',
    avatar: '🎮',
    nivel: 10,
    xp: 3800,
    totalQuestions: 320,
    correctAnswers: 256,
    accuracy: 80,
    coins: 980,
    streak: 9,
    conquistas: ['primeira-questao', 'gamer-estudioso', 'streak-7-dias'],
    concursoFoco: 'PM-ERJ',
    online: true,
    ultimoAcesso: new Date(),
    rank: 25,
    idade: 19,
    cidade: 'São Gonçalo - RJ',
    estadoCivil: 'solteiro',
    hobby: 'Jogos online'
  },
  {
    id: '6',
    studentId: '#6',
    name: 'Juliana Ferreira',
    vulgo: '#JuFitness',
    bio: 'Personal trainer estudando para PM! Corpo são, mente sã 💪🧠',
    bioInvestidores: 'App de treinamento físico específico para concursos militares. 300 alunos pagantes, ticket médio R$97/mês. Busco R$50k para marketing e expansão!',
    avatar: '💪',
    nivel: 14,
    xp: 5500,
    totalQuestions: 420,
    correctAnswers: 361,
    accuracy: 86,
    coins: 1450,
    streak: 20,
    conquistas: ['primeira-questao', 'streak-21-dias', 'top-15', 'corpo-e-mente'],
    concursoFoco: 'PM-ERJ',
    online: false,
    ultimoAcesso: new Date(Date.now() - 5 * 60 * 60 * 1000), // 5h atrás
    rank: 12,
    idade: 27,
    cidade: 'Rio de Janeiro - RJ',
    estadoCivil: 'solteira',
    hobby: 'Crossfit'
  },
  {
    id: '7',
    studentId: '#7',
    name: 'Carlos Eduardo Lima',
    vulgo: '#CarlinhosPapai',
    bio: 'Pai de 3, lutando pelo futuro da minha família! INSS 2025 🎯👨‍👧‍👦',
    bioInvestidores: 'Marketplace de produtos usados para concurseiros. Livros, apostilas e materiais com desconto. 500 usuários ativos. Busco R$30k para desenvolvimento de app!',
    avatar: '👨‍👧‍👦',
    nivel: 11,
    xp: 4200,
    totalQuestions: 380,
    correctAnswers: 304,
    accuracy: 80,
    coins: 1100,
    streak: 14,
    conquistas: ['primeira-questao', 'pai-guerreiro', 'streak-14-dias'],
    concursoFoco: 'INSS',
    online: true,
    ultimoAcesso: new Date(),
    rank: 18,
    idade: 38,
    cidade: 'Belford Roxo - RJ',
    estadoCivil: 'casado',
    hobby: 'Futebol com os filhos'
  },
  {
    id: '8',
    studentId: '#8',
    name: 'Beatriz Almeida',
    vulgo: '#BiaBombeira',
    bio: 'Enfermeira virando bombeira! Salvar vidas é minha missão 🚑❤️',
    bioInvestidores: 'Curso online de primeiros socorros para concurseiros de área da saúde. 150 alunos, faturamento de R$8k/mês. Busco investimento para certificação oficial!',
    avatar: '👩‍⚕️',
    nivel: 16,
    xp: 6500,
    totalQuestions: 550,
    correctAnswers: 468,
    accuracy: 85,
    coins: 1950,
    streak: 19,
    conquistas: ['primeira-questao', 'streak-14-dias', 'top-10', 'anjo-da-guarda'],
    concursoFoco: 'CBM-ERJ',
    online: true,
    ultimoAcesso: new Date(),
    rank: 7,
    idade: 29,
    cidade: 'Rio de Janeiro - RJ',
    estadoCivil: 'solteira',
    hobby: 'Yoga'
  },
  {
    id: '9',
    studentId: '#9',
    name: 'Lucas Rodrigues',
    vulgo: '#LucasMotivado',
    bio: 'De entregador a servidor público! O céu é o limite 🚀📦',
    bioInvestidores: 'Rede social exclusiva para concurseiros compartilharem cronogramas e técnicas de estudo. 2000 usuários em 3 meses. Busco R$80k para desenvolvimento mobile!',
    avatar: '🚀',
    nivel: 9,
    xp: 3200,
    totalQuestions: 280,
    correctAnswers: 218,
    accuracy: 78,
    coins: 850,
    streak: 11,
    conquistas: ['primeira-questao', 'superacao', 'streak-7-dias'],
    concursoFoco: 'INSS',
    online: false,
    ultimoAcesso: new Date(Date.now() - 1 * 60 * 60 * 1000), // 1h atrás
    rank: 32,
    idade: 25,
    cidade: 'Nova Iguaçu - RJ',
    estadoCivil: 'solteiro',
    hobby: 'Moto'
  },
  {
    id: '10',
    studentId: '#10',
    name: 'Fernanda Costa',
    vulgo: '#FeAdvogada',
    bio: 'Advogada estudando para área fiscal! Mudança de vida em 2025 💼⚖️',
    bioInvestidores: 'Consultoria jurídica online para pequenos empreendedores. Modelo de assinatura, 80 clientes ativos. Busco R$40k para contratar equipe e escalar!',
    avatar: '👩‍💼',
    nivel: 17,
    xp: 6800,
    totalQuestions: 600,
    correctAnswers: 522,
    accuracy: 87,
    coins: 2100,
    streak: 22,
    conquistas: ['primeira-questao', 'streak-21-dias', 'top-5', 'mestre-direito'],
    concursoFoco: 'INSS',
    online: true,
    ultimoAcesso: new Date(),
    rank: 4,
    idade: 31,
    cidade: 'Rio de Janeiro - RJ',
    estadoCivil: 'solteira',
    hobby: 'Leitura jurídica'
  }
];

/**
 * 🔍 BUSCAR ALUNO POR STUDENT ID
 */
export function buscarAlunoPorId(studentId: string): AlunoPublico | null {
  // Remove espaços e normaliza
  const idNormalizado = studentId.trim().toUpperCase();
  
  // Adiciona # se não tiver
  const idComHashtag = idNormalizado.startsWith('#') ? idNormalizado : `#${idNormalizado}`;
  
  const aluno = todosAlunos.find(a => a.studentId.toUpperCase() === idComHashtag);
  return aluno || null;
}

/**
 * ✅ VERIFICAR SE ID JÁ EXISTE
 */
export function idJaExiste(studentId: string): boolean {
  const idNormalizado = studentId.trim().toUpperCase();
  const idComHashtag = idNormalizado.startsWith('#') ? idNormalizado : `#${idNormalizado}`;
  
  return todosAlunos.some(a => a.studentId.toUpperCase() === idComHashtag);
}

/**
 * 🎯 GERAR PRÓXIMO ID DISPONÍVEL
 */
export function gerarProximoId(): string {
  const idsExistentes = todosAlunos.map(a => {
    const numero = parseInt(a.studentId.replace('#', ''));
    return numero;
  });
  
  const maiorId = Math.max(...idsExistentes);
  return `#${maiorId + 1}`;
}

/**
 * 🔍 BUSCAR ALUNOS (por nome, vulgo ou ID)
 */
export function buscarAlunos(termo: string): AlunoPublico[] {
  if (!termo || termo.trim() === '') {
    return todosAlunos;
  }

  const termoLower = termo.toLowerCase().trim();
  
  return todosAlunos.filter(aluno => {
    return (
      aluno.studentId.toLowerCase().includes(termoLower) ||
      aluno.name.toLowerCase().includes(termoLower) ||
      aluno.vulgo.toLowerCase().includes(termoLower)
    );
  });
}

/**
 * 📊 OBTER RANKING DOS ALUNOS
 */
export function obterRanking(limit: number = 10): AlunoPublico[] {
  return [...todosAlunos]
    .sort((a, b) => a.rank - b.rank)
    .slice(0, limit);
}
