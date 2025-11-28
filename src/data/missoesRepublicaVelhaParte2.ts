/**
 * 🎩 MISSÕES DA REPÚBLICA VELHA - PARTE 2
 * 
 * Continuação das missões 1889-1930
 */

import { MissaoImersiva } from './missoesImersivas';

// ========================================
// MISSÃO 8: REVOLTA DA CHIBATA
// ========================================

export const missao8RevoltaChibata: MissaoImersiva = {
  id: 'imersiva-08-chibata',
  numero: 8,
  titulo: '⚓ Vista a Camisa de João Cândido!',
  epocaHistorica: '1910 - Revolta da Chibata',
  personagemPrincipal: 'João Cândido Felisberto',
  avatarTransformacao: {
    nome: 'João Cândido (Almirante Negro)',
    emoji: '⚓',
    descricao: 'Marinheiro que liderou revolta contra castigos físicos',
    roupa: 'Uniforme de marinheiro',
    acessorios: ['Chibata quebrada', 'Bandeira da revolta']
  },
  introducao: `
    🎭 MARECHAL HERMES DA FONSECA CHAMA VOCÊ:
    
    "Vista a camisa de João Cândido, o Almirante Negro!
    
    Você é marinheiro negro sofrendo chibatadas!
    Lidere a revolta, tome navios de guerra e exija DIGNIDADE!
    
    Fim da escravidão? Não na Marinha!"
    
    🔄 TRANSFORMAÇÃO ATIVADA!
    Você agora é JOÃO CÂNDIDO! ⚓
  `,
  contextoHistorico: `
    📖 CONTEXTO:
    Ano: 1910
    Local: Baía de Guanabara, RJ
    Situação: Marinheiros (maioria negra) sofrem chibatadas
    Problema: Castigos físicos continuam após abolição
    Punição: 250 chibatadas por pequenas faltas
  `,
  npcQueOrdena: 'Hermes da Fonseca',
  tarefas: [
    {
      id: 'tarefa-1-sofrer-chibata',
      ordem: 1,
      descricao: '😢 Testemunhe as Chibatadas',
      tipo: 'conversar',
      objetivo: 'Ver companheiro Marcelino ser chicoteado',
      local: 'Encouraçado Minas Gerais',
      npcsEnvolvidos: ['Marcelino Rodrigues', 'Oficiais brancos'],
      itensNecessarios: [],
      itensRecebidos: ['Revolta profunda'],
      dialogos: [
        { personagem: 'Oficial', fala: '250 chibatadas por insubordinação!' },
        { personagem: 'Marcelino', fala: '(gritando de dor) AAAHHH!' },
        { personagem: 'Você (João Cândido)', fala: '(sussurrando) Isso precisa acabar!' },
        { personagem: 'Marinheiro', fala: 'A escravidão acabou mas não para nós...' }
      ],
      concluida: false
    },
    {
      id: 'tarefa-2-planejar-revolta',
      ordem: 2,
      descricao: '🤫 Planeje a Revolta em Segredo',
      tipo: 'conversar',
      objetivo: 'Organizar rebelião com outros marinheiros',
      local: 'Porão do navio',
      npcsEnvolvidos: ['André Avelino', 'Francisco Dias Martins'],
      itensNecessarios: [],
      itensRecebidos: ['Plano de revolta'],
      dialogos: [
        { personagem: 'Você (João Cândido)', fala: 'Vamos tomar os navios!' },
        { personagem: 'André Avelino', fala: 'E se dermos errado? Seremos fuzilados!' },
        { personagem: 'Você (João Cândido)', fala: 'É melhor morrer de pé que viver de joelhos!' },
        { personagem: 'Francisco', fala: 'Conto com você, João!' }
      ],
      concluida: false
    },
    {
      id: 'tarefa-3-tomar-navios',
      ordem: 3,
      descricao: '⚔️ Tome os Navios de Guerra!',
      tipo: 'lutar',
      objetivo: 'Controlar encouraçados da Marinha',
      local: 'Baía de Guanabara (22/11/1910)',
      npcsEnvolvidos: ['Marinheiros rebeldes', 'Oficiais'],
      itensNecessarios: ['Armas'],
      itensRecebidos: ['Controle de 4 navios'],
      dialogos: [
        { personagem: 'Você (João Cândido)', fala: 'AGORA! Todos aos postos!' },
        { personagem: 'Oficial', fala: 'O que?! Motim!' },
        { personagem: 'Marinheiros', fala: 'Rendam-se ou morram!' },
        { personagem: 'Narrador', fala: 'João Cândido mata o comandante que o chicoteou.' },
        { personagem: 'Narrador', fala: '4 navios tomados! Canhões apontados para o Rio!' }
      ],
      concluida: false
    },
    {
      id: 'tarefa-4-ultimato',
      ordem: 4,
      descricao: '📜 Envie Ultimato ao Presidente',
      tipo: 'escrever',
      objetivo: 'Exigir fim dos castigos físicos',
      local: 'Encouraçado São Paulo',
      npcsEnvolvidos: ['Presidente Hermes da Fonseca'],
      itensNecessarios: ['Papel', 'Tinta'],
      itensRecebidos: ['Telegrama enviado'],
      dialogos: [
        { personagem: 'Você (João Cândido)', fala: '(ditando) Queremos fim das chibatadas!' },
        { personagem: 'Você (João Cândido)', fala: 'Se não aceitarem, bombardearemos o Rio!' },
        { personagem: 'Rui Barbosa', fala: '(no Senado) A razão está com os marinheiros!' }
      ],
      concluida: false
    },
    {
      id: 'tarefa-5-vitoria',
      ordem: 5,
      descricao: '✅ Governo Aceita as Exigências!',
      tipo: 'conversar',
      objetivo: 'Receber anistia e fim dos castigos',
      local: 'Palácio do Catete',
      npcsEnvolvidos: ['Hermes da Fonseca', 'Congresso'],
      itensNecessarios: [],
      itensRecebidos: ['Lei abolindo chibata'],
      dialogos: [
        { personagem: 'Hermes da Fonseca', fala: '(pressionado) Está bem! Acabam os castigos!' },
        { personagem: 'Congresso', fala: 'Aprovamos a anistia aos revoltosos!' },
        { personagem: 'Você (João Cândido)', fala: 'Vitória! Devolvemos os navios!' }
      ],
      concluida: false
    },
    {
      id: 'tarefa-6-traicao',
      ordem: 6,
      descricao: '😢 Sofra a Traição do Governo',
      tipo: 'conversar',
      objetivo: 'Ser preso apesar da anistia',
      local: 'Prisão da Ilha das Cobras',
      npcsEnvolvidos: ['Oficiais vingativos'],
      itensNecessarios: [],
      itensRecebidos: ['Prisão', 'Tortura'],
      dialogos: [
        { personagem: 'Narrador', fala: 'Dias depois, governo prende os líderes!' },
        { personagem: 'Oficial', fala: 'Vocês vão pagar!' },
        { personagem: 'Narrador', fala: 'João Cândido torturado. 16 marinheiros mortos na cela.' },
        { personagem: 'Narrador', fala: 'João sobrevive. Fica louco. Absolvido em 1912.' },
        { personagem: 'Narrador', fala: 'Morre pobre em 1969. Almirante Negro virou herói nacional!' }
      ],
      concluida: false
    }
  ],
  conclusao: `
    ⚓ REVOLTA DA CHIBATA
    
    ✅ Vitória: Chibata abolida
    ❌ Traição: Líderes presos e torturados
    
    João Cândido, o Almirante Negro:
    "Eu não sou almirante, não.
    Fui marinheiro. Marinheiro que se revoltou."
    
    Hoje é herói e patrono da Marinha!
  `,
  aprendizado: [
    'Racismo na Marinha',
    'Revolta da Chibata',
    'João Cândido, Almirante Negro',
    'Fim dos castigos físicos',
    'Traição do governo'
  ],
  recompensaXP: 2200,
  recompensaMoedas: 1100,
  conquistaEspecial: '🏆 Almirante Negro',
  concluida: false,
  desbloqueada: false
};

// ========================================
// MISSÃO 9: SEMANA DE ARTE MODERNA
// ========================================

export const missao9SemanaArteModerna: MissaoImersiva = {
  id: 'imersiva-09-semana-arte',
  numero: 9,
  titulo: '🎨 Vista a Camisa de Mário de Andrade!',
  epocaHistorica: '1922 - Semana de Arte Moderna',
  personagemPrincipal: 'Mário de Andrade',
  avatarTransformacao: {
    nome: 'Mário de Andrade',
    emoji: '🎨',
    descricao: 'Poeta modernista revolucionário',
    roupa: 'Terno elegante anos 20',
    acessorios: ['Livro Pauliceia Desvairada', 'Manifesto', 'Pena']
  },
  introducao: `
    🎭 VILLA-LOBOS CHAMA VOCÊ:
    
    "Vista a camisa de Mário de Andrade e REVOLUCIONE a arte brasileira!
    
    Você vai escandalizar a elite conservadora,
    quebrar com o academicismo e criar o MODERNISMO!
    
    Prepare-se para vaias, xingamentos e glória!"
    
    🔄 TRANSFORMAÇÃO ATIVADA!
    Você agora é MÁRIO DE ANDRADE! 🎨
  `,
  contextoHistorico: `
    📖 CONTEXTO:
    Ano: 1922 (Centenário da Independência)
    Local: Teatro Municipal de São Paulo
    Movimento: Modernismo
    Objetivo: Romper com arte europeia e criar identidade brasileira
    Elite: Conservadora, acostumada ao parnasianismo
  `,
  npcQueOrdena: 'Villa-Lobos',
  tarefas: [
    {
      id: 'tarefa-1-reunir-artistas',
      ordem: 1,
      descricao: '🤝 Reúna os Artistas Modernistas',
      tipo: 'conversar',
      objetivo: 'Convocar vanguarda artística',
      local: 'Café em São Paulo',
      npcsEnvolvidos: ['Oswald de Andrade', 'Tarsila do Amaral', 'Anita Malfatti'],
      itensNecessarios: [],
      itensRecebidos: ['Grupo modernista'],
      dialogos: [
        { personagem: 'Você (Mário)', fala: 'Vamos fazer uma SEMANA DE ARTE revolucionária!' },
        { personagem: 'Oswald de Andrade', fala: 'Adorei! Vamos chocar a burguesia!' },
        { personagem: 'Tarsila', fala: 'Precisamos de uma arte genuinamente brasileira!' },
        { personagem: 'Anita Malfatti', fala: 'Basta de copiar Europa!' }
      ],
      concluida: false
    },
    {
      id: 'tarefa-2-escrever-manifesto',
      ordem: 2,
      descricao: '📜 Escreva o Manifesto Modernista',
      tipo: 'escrever',
      objetivo: 'Criar princípios do movimento',
      local: 'Casa de Mário',
      npcsEnvolvidos: [],
      itensNecessarios: ['Papel', 'Pena', 'Inspiração'],
      itensRecebidos: ['Manifesto da Poesia Pau-Brasil'],
      dialogos: [
        { personagem: 'Você (Mário)', fala: '(escrevendo) "Tupi or not tupi, that is the question"' },
        { personagem: 'Você (Mário)', fala: 'Vamos valorizar o que é nosso!' }
      ],
      concluida: false
    },
    {
      id: 'tarefa-3-dia-1-semana',
      ordem: 3,
      descricao: '🎭 1º Dia da Semana (13/02/1922)',
      tipo: 'conversar',
      objetivo: 'Palestra sobre arte moderna',
      local: 'Teatro Municipal de SP',
      npcsEnvolvidos: ['Elite paulista', 'Graça Aranha'],
      itensNecessarios: [],
      itensRecebidos: ['Algumas vaias'],
      dialogos: [
        { personagem: 'Graça Aranha', fala: 'A arte acadêmica morreu!' },
        { personagem: 'Elite', fala: '(confusa) Do que ele está falando?' },
        { personagem: 'Você (Mário)', fala: 'É apenas o começo!' }
      ],
      concluida: false
    },
    {
      id: 'tarefa-4-villa-lobos',
      ordem: 4,
      descricao: '🎵 Villa-Lobos de Chinelo!',
      tipo: 'conversar',
      objetivo: 'Apresentação escandalosa de Villa-Lobos',
      local: 'Teatro Municipal (15/02)',
      npcsEnvolvidos: ['Villa-Lobos', 'Plateia escandalizada'],
      itensNecessarios: [],
      itensRecebidos: ['Escândalo total'],
      dialogos: [
        { personagem: 'Narrador', fala: 'Villa-Lobos entra de CHINELO (na verdade, sapato normal)!' },
        { personagem: 'Elite', fala: '(indignada) QUE ABSURDO! VAIA!' },
        { personagem: 'Villa-Lobos', fala: '(tocando) Esta é a música DO BRASIL!' },
        { personagem: 'Elite', fala: 'BUUUU! Isso não é música!' }
      ],
      concluida: false
    },
    {
      id: 'tarefa-5-recitar-poesia',
      ordem: 5,
      descricao: '📖 Recite "Pauliceia Desvairada"',
      tipo: 'conversar',
      objetivo: 'Sua poesia revolucionária',
      local: 'Teatro Municipal (17/02)',
      npcsEnvolvidos: ['Plateia hostil'],
      itensNecessarios: ['Livro Pauliceia Desvairada'],
      itensRecebidos: ['Vaias e aplausos'],
      dialogos: [
        { personagem: 'Você (Mário)', fala: '(recitando) "São Paulo! comoção de minha vida..."' },
        { personagem: 'Elite Conservadora', fala: 'Isso não é poesia! VAIA!' },
        { personagem: 'Jovens', fala: '(aplaudindo) BRAVO! Isso sim é NOVO!' },
        { personagem: 'Você (Mário)', fala: 'A reação já mostra que funcionou!' }
      ],
      concluida: false
    },
    {
      id: 'tarefa-6-impacto',
      ordem: 6,
      descricao: '🎨 Observe o Impacto',
      tipo: 'conversar',
      objetivo: 'Ver nascimento do modernismo',
      local: 'Café (semanas depois)',
      npcsEnvolvidos: ['Artistas', 'Jornalistas'],
      itensNecessarios: [],
      itensRecebidos: ['Modernismo brasileiro'],
      dialogos: [
        { personagem: 'Oswald', fala: 'Mário! Fomos capa de todos os jornais!' },
        { personagem: 'Você (Mário)', fala: 'Mudamos a arte brasileira para sempre!' },
        { personagem: 'Tarsila', fala: 'Agora vem o Movimento Antropofágico!' },
        { personagem: 'Narrador', fala: 'Semana de 22 marca início do Modernismo no Brasil!' }
      ],
      concluida: false
    }
  ],
  conclusao: `
    🎨 SEMANA DE ARTE MODERNA
    
    13 a 17 de Fevereiro de 1922
    
    ✅ Modernismo nasce no Brasil
    ✅ Rompimento com academicismo
    ✅ Valorização da cultura brasileira
    ✅ Identidade nacional na arte
    
    Participantes: Mário de Andrade, Oswald de Andrade,
    Tarsila do Amaral, Anita Malfatti, Villa-Lobos,
    Di Cavalcanti, Menotti del Picchia
    
    "Tupi or not tupi, that is the question!"
  `,
  aprendizado: [
    'Semana de Arte Moderna',
    'Modernismo brasileiro',
    'Mário e Oswald de Andrade',
    'Villa-Lobos',
    'Identidade cultural brasileira'
  ],
  recompensaXP: 2000,
  recompensaMoedas: 1000,
  conquistaEspecial: '🏆 Modernista de 1922',
  concluida: false,
  desbloqueada: false
};

// ========================================
// MISSÃO 10: COLUNA PRESTES
// ========================================

export const missao10ColunaPrestes: MissaoImersiva = {
  id: 'imersiva-10-coluna-prestes',
  numero: 10,
  titulo: '🚶 Vista a Camisa de Luís Carlos Prestes!',
  epocaHistorica: '1925-1927 - Coluna Prestes',
  personagemPrincipal: 'Luís Carlos Prestes',
  avatarTransformacao: {
    nome: 'Luís Carlos Prestes (Cavaleiro da Esperança)',
    emoji: '🚶',
    descricao: 'Jovem tenente líder da marcha revolucionária',
    roupa: 'Uniforme militar puído',
    acessorios: ['Mapa do Brasil', 'Rifle', 'Botas gastas']
  },
  introducao: `
    🎭 MIGUEL COSTA CHAMA VOCÊ:
    
    "Vista a camisa de Prestes e MARCHE 25 MIL KM pelo Brasil!
    
    Você liderará 1.500 homens em uma jornada épica!
    2 anos caminhando, lutando, espalhando a revolução!
    
    Será o Cavaleiro da Esperança!"
    
    🔄 TRANSFORMAÇÃO ATIVADA!
    Você agora é LUÍS CARLOS PRESTES! 🚶
  `,
  contextoHistorico: `
    📖 CONTEXTO:
    Ano: 1925-1927
    Movimento: Tenentismo
    Objetivo: Derrubar República Velha
    Coluna: 1.500 homens, 25 mil km percorridos
    Passaram por: 13 estados brasileiros
    Combates: Mais de 50 batalhas
  `,
  npcQueOrdena: 'Miguel Costa',
  tarefas: [
    {
      id: 'tarefa-1-unir-colunas',
      ordem: 1,
      descricao: '🤝 Una as Colunas Rebeldes',
      tipo: 'conversar',
      objetivo: 'Juntar revoltosos paulistas e gaúchos',
      local: 'Foz do Iguaçu, PR',
      npcsEnvolvidos: ['Miguel Costa', 'Tenentes rebeldes'],
      itensNecessarios: [],
      itensRecebidos: ['Coluna Prestes unificada'],
      dialogos: [
        { personagem: 'Miguel Costa', fala: 'Prestes! Vamos unir forças!' },
        { personagem: 'Você (Prestes)', fala: 'Juntos somos 1.500 homens!' },
        { personagem: 'Tenente', fala: 'Para onde vamos?' },
        { personagem: 'Você (Prestes)', fala: 'Vamos percorrer o Brasil inteiro!' }
      ],
      concluida: false
    },
    {
      id: 'tarefa-2-entrar-sertao',
      ordem: 2,
      descricao: '🌵 Entre no Sertão',
      tipo: 'navegar',
      objetivo: 'Marchar pelo interior do Brasil',
      local: 'Sertão (MT, GO, MA, PI, CE)',
      npcsEnvolvidos: ['Sertanejos', 'Coronéis'],
      itensNecessarios: ['Água', 'Provisões'],
      itensRecebidos: ['Apoio popular'],
      dialogos: [
        { personagem: 'Sertanejo', fala: 'Quem são vocês?' },
        { personagem: 'Você (Prestes)', fala: 'Somos a revolução! Lutamos contra os coronéis!' },
        { personagem: 'Sertanejo', fala: 'Que Deus os abençoe!' }
      ],
      concluida: false
    },
    {
      id: 'tarefa-3-batalhas',
      ordem: 3,
      descricao: '⚔️ Lute 50+ Batalhas',
      tipo: 'lutar',
      objetivo: 'Enfrentar tropas governistas',
      local: 'Todo o Brasil',
      npcsEnvolvidos: ['Exército', 'Polícias estaduais'],
      itensNecessarios: ['Armas', 'Munição'],
      itensRecebidos: ['Vitórias'],
      dialogos: [
        { personagem: 'Oficial do governo', fala: 'Vamos esmagar esses rebeldes!' },
        { personagem: 'Você (Prestes)', fala: 'Nunca nos renderemos!' },
        { personagem: 'Narrador', fala: 'Coluna nunca foi derrotada!' }
      ],
      concluida: false
    },
    {
      id: 'tarefa-4-espalhar-ideias',
      ordem: 4,
      descricao: '📣 Espalhe Ideias Revolucionárias',
      tipo: 'conversar',
      objetivo: 'Conscientizar o povo brasileiro',
      local: 'Vilas do interior',
      npcsEnvolvidos: ['Camponeses', 'Trabalhadores'],
      itensNecessarios: [],
      itensRecebidos: ['Sementes da revolução'],
      dialogos: [
        { personagem: 'Você (Prestes)', fala: 'O Brasil precisa de justiça social!' },
        { personagem: 'Camponês', fala: 'Você é nossa esperança!' },
        { personagem: 'Trabalhador', fala: 'Cavaleiro da Esperança!' }
      ],
      concluida: false
    },
    {
      id: 'tarefa-5-chegar-bolivia',
      ordem: 5,
      descricao: '🚶 Chegue à Bolívia',
      tipo: 'navegar',
      objetivo: 'Exílio após 2 anos de marcha',
      local: 'Fronteira Brasil-Bolívia',
      npcsEnvolvidos: ['Colunaistas sobreviventes'],
      itensNecessarios: [],
      itensRecebidos: ['Lenda viva'],
      dialogos: [
        { personagem: 'Você (Prestes)', fala: '(exausto) Marchamos 25 mil quilômetros...' },
        { personagem: 'Miguel Costa', fala: 'Nunca fomos derrotados!' },
        { personagem: 'Colunaista', fala: 'Você é um herói, Prestes!' }
      ],
      concluida: false
    },
    {
      id: 'tarefa-6-legado',
      ordem: 6,
      descricao: '🌟 Torne-se Lenda',
      tipo: 'conversar',
      objetivo: 'Ver o impacto da Coluna',
      local: 'Bolívia (1927)',
      npcsEnvolvidos: ['Jornalistas', 'Povo brasileiro'],
      itensNecessarios: [],
      itensRecebidos: ['Título: Cavaleiro da Esperança'],
      dialogos: [
        { personagem: 'Jornalista', fala: 'Prestes é o Cavaleiro da Esperança!' },
        { personagem: 'Narrador', fala: 'Coluna ajudou a desestabilizar República Velha.' },
        { personagem: 'Narrador', fala: 'Em 1930, Revolução derruba o sistema!' },
        { personagem: 'Você (Prestes)', fala: 'A luta continua...' }
      ],
      concluida: false
    }
  ],
  conclusao: `
    🚶 COLUNA PRESTES
    
    1925-1927: 2 anos de marcha
    
    📊 NÚMEROS ÉPICOS:
    ✅ 25.000 km percorridos
    ✅ 13 estados atravessados
    ✅ 50+ batalhas travadas
    ✅ 0 derrotas
    ✅ 1.500 → 600 homens (chegada)
    
    Prestes vira "Cavaleiro da Esperança"!
    
    1930: Revolução derruba República Velha!
  `,
  aprendizado: [
    'Tenentismo',
    'Coluna Prestes',
    'Luís Carlos Prestes',
    'Marcha épica pelo Brasil',
    'Fim da República Velha'
  ],
  recompensaXP: 3000,
  recompensaMoedas: 1500,
  conquistaEspecial: '🏆 Cavaleiro da Esperança',
  concluida: false,
  desbloqueada: false
};

export const missoesRepublicaVelhaParte2: MissaoImersiva[] = [
  missao8RevoltaChibata,
  missao9SemanaArteModerna,
  missao10ColunaPrestes
];
