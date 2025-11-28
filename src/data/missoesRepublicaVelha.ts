/**
 * 🎩 MISSÕES DA REPÚBLICA VELHA (1889-1930)
 * 
 * 20 missões imersivas cobrindo a República Velha
 */

import { MissaoImersiva } from './missoesImersivas';

// ========================================
// MISSÃO 5: VISTA A CAMISA DE DEODORO
// ========================================

export const missao5Deodoro: MissaoImersiva = {
  id: 'imersiva-05-deodoro',
  numero: 5,
  titulo: '🎖️ Vista a Camisa de Deodoro da Fonseca!',
  epocaHistorica: '1889 - Proclamação da República',
  personagemPrincipal: 'Marechal Deodoro da Fonseca',
  avatarTransformacao: {
    nome: 'Marechal Deodoro da Fonseca',
    emoji: '🎖️',
    descricao: 'Militar que proclamou a República',
    roupa: 'Uniforme de Marechal do Exército',
    acessorios: ['Espada militar', 'Faixa presidencial', 'Cavalo']
  },
  introducao: `
    🎭 D. PEDRO II CHAMA VOCÊ:
    
    "O Império está acabando... Vista a camisa de Deodoro e proclame a REPÚBLICA!
    
    Você liderará o golpe militar, destituirá a monarquia e 
    criará o novo sistema de governo!"
    
    🔄 TRANSFORMAÇÃO ATIVADA!
    Você agora é DEODORO DA FONSECA! 🎖️
  `,
  contextoHistorico: `
    📖 CONTEXTO:
    Ano: 1889
    Situação: Império enfraquecido
    Causas: Lei Áurea (elite rural insatisfeita), Questão Militar, Questão Religiosa
    Apoio: Militares positivistas, republicanos, fazendeiros
  `,
  npcQueOrdena: 'D. Pedro II',
  tarefas: [
    {
      id: 'tarefa-1-reunir-militares',
      ordem: 1,
      descricao: '🪖 Reúna os Militares Insatisfeitos',
      tipo: 'conversar',
      objetivo: 'Convencer oficiais a apoiar o golpe',
      local: 'Quartel-General, Rio de Janeiro',
      npcsEnvolvidos: ['Benjamin Constant', 'Floriano Peixoto', 'Quintino Bocaiúva'],
      itensNecessarios: [],
      itensRecebidos: ['Apoio militar'],
      dialogos: [
        { personagem: 'Benjamin Constant', fala: 'Marechal! O Império nos humilha! Chegou a hora!' },
        { personagem: 'Você (Deodoro)', fala: 'Sim! Vamos proclamar a REPÚBLICA!' },
        { personagem: 'Floriano Peixoto', fala: 'Conto com você, Marechal!' }
      ],
      concluida: false
    },
    {
      id: 'tarefa-2-marchar',
      ordem: 2,
      descricao: '🐴 Marche até o Quartel-General',
      tipo: 'navegar',
      objetivo: 'Liderar tropas até o centro do Rio',
      local: 'Praça da República',
      npcsEnvolvidos: ['Soldados'],
      itensNecessarios: ['Cavalo', 'Tropas'],
      itensRecebidos: [],
      dialogos: [
        { personagem: 'Você (Deodoro)', fala: 'Soldados! Marchemos para a história!' },
        { personagem: 'Soldados', fala: 'Sim, Marechal!' }
      ],
      concluida: false
    },
    {
      id: 'tarefa-3-depor-gabinete',
      ordem: 3,
      descricao: '⚔️ Deponha o Gabinete Imperial',
      tipo: 'conversar',
      objetivo: 'Destituir o Visconde de Ouro Preto',
      local: 'Campo de Santana',
      npcsEnvolvidos: ['Visconde de Ouro Preto'],
      itensNecessarios: [],
      itensRecebidos: ['Poder político'],
      dialogos: [
        { personagem: 'Visconde de Ouro Preto', fala: 'O que significa isso?!' },
        { personagem: 'Você (Deodoro)', fala: 'O governo está DEPOSTO!' },
        { personagem: 'Povo', fala: '(confuso) O que está acontecendo?' }
      ],
      concluida: false
    },
    {
      id: 'tarefa-4-proclamar',
      ordem: 4,
      descricao: '📣 PROCLAME A REPÚBLICA!',
      tipo: 'conversar',
      objetivo: 'Declarar o fim do Império',
      local: 'Praça da República (15/11/1889)',
      npcsEnvolvidos: ['Povo', 'José do Patrocínio'],
      itensNecessarios: [],
      itensRecebidos: ['República proclamada'],
      dialogos: [
        { personagem: 'Você (Deodoro)', fala: 'O povo está PROCLAMANDO a REPÚBLICA!' },
        { personagem: 'José do Patrocínio', fala: 'VIVA A REPÚBLICA!' },
        { personagem: 'Narrador', fala: 'O povo assistiu "bestializado" segundo cronistas.' }
      ],
      concluida: false
    },
    {
      id: 'tarefa-5-exilar-familia',
      ordem: 5,
      descricao: '🚢 Exile a Família Imperial',
      tipo: 'conversar',
      objetivo: 'Determinar exílio de D. Pedro II',
      local: 'Porto do Rio de Janeiro',
      npcsEnvolvidos: ['D. Pedro II', 'Família Imperial'],
      itensNecessarios: [],
      itensRecebidos: ['Decreto de exílio'],
      dialogos: [
        { personagem: 'D. Pedro II', fala: '(triste) Dediquei minha vida ao Brasil...' },
        { personagem: 'Você (Deodoro)', fala: 'Senhor, terá que partir para Portugal.' },
        { personagem: 'D. Pedro II', fala: 'Que Deus perdoe aqueles que julgam ter-me ofendido.' },
        { personagem: 'Narrador', fala: 'D. Pedro II morre 2 anos depois em Paris, saudoso do Brasil.' }
      ],
      concluida: false
    },
    {
      id: 'tarefa-6-governo-provisorio',
      ordem: 6,
      descricao: '🏛️ Forme o Governo Provisório',
      tipo: 'escrever',
      objetivo: 'Organizar a República',
      local: 'Palácio do Governo',
      npcsEnvolvados: ['Ministros'],
      itensNecessarios: [],
      itensRecebidos: ['Governo provisório'],
      dialogos: [
        { personagem: 'Benjamin Constant', fala: 'Precisamos de uma Constituição!' },
        { personagem: 'Você (Deodoro)', fala: 'Convocarei uma Constituinte!' }
      ],
      concluida: false
    }
  ],
  conclusao: `
    🎉 REPÚBLICA PROCLAMADA!
    
    15 de Novembro de 1889 - O Brasil deixa de ser Império!
    
    ✅ Golpe militar realizado
    ✅ Gabinete imperial deposto
    ✅ República proclamada
    ✅ Família imperial exilada
    ✅ Governo provisório formado
    
    O Brasil agora é uma REPÚBLICA!
  `,
  aprendizado: [
    'Como foi o golpe de 15 de novembro',
    'Causas da queda do Império',
    'Papel dos militares',
    'Proclamação sem participação popular',
    'Exílio da família imperial'
  ],
  recompensaXP: 2000,
  recompensaMoedas: 1000,
  conquistaEspecial: '🏆 Proclamador da República',
  concluida: false,
  desbloqueada: false
};

// ========================================
// MISSÃO 6: CANUDOS
// ========================================

export const missao6Canudos: MissaoImersiva = {
  id: 'imersiva-06-canudos',
  numero: 6,
  titulo: '⛪ Vista a Camisa de Antônio Conselheiro!',
  epocaHistorica: '1896-1897 - Guerra de Canudos',
  personagemPrincipal: 'Antônio Conselheiro',
  avatarTransformacao: {
    nome: 'Antônio Conselheiro',
    emoji: '⛪',
    descricao: 'Líder religioso messiânico do sertão',
    roupa: 'Túnica simples de beato',
    acessorios: ['Cajado', 'Rosário', 'Bíblia'],
  },
  introducao: `
    🎭 EUCLIDES DA CUNHA CHAMA VOCÊ:
    
    "Vista a camisa de Antônio Conselheiro e VIVA o drama de Canudos!
    
    Você criará uma comunidade no sertão, resistirá a 4 expedições militares
    e viverá o maior massacre da República!
    
    AVISO: Esta missão tem final trágico!"
    
    🔄 TRANSFORMAÇÃO ATIVADA!
    Você agora é ANTÔNIO CONSELHEIRO! ⛪
  `,
  contextoHistorico: `
    📖 CONTEXTO:
    Ano: 1893-1897
    Local: Sertão da Bahia
    Situação: Seca, fome, abandono do governo
    Canudos: Comunidade de 25 mil pessoas
    República teme: Restauração monárquica
  `,
  npcQueOrdena: 'Euclides da Cunha',
  tarefas: [
    {
      id: 'tarefa-1-pregar-sertao',
      ordem: 1,
      descricao: '🚶 Pregue pelo Sertão',
      tipo: 'conversar',
      objetivo: 'Reunir seguidores no sertão',
      local: 'Vilas do interior da Bahia',
      npcsEnvolvidos: ['Sertanejos pobres'],
      itensNecessarios: [],
      itensRecebidos: ['Seguidores'],
      dialogos: [
        { personagem: 'Você (Conselheiro)', fala: 'A República é pecado! Só Deus salva!' },
        { personagem: 'Sertanejo', fala: 'Nos leve, Conselheiro! Não temos nada!' },
        { personagem: 'Você (Conselheiro)', fala: 'Venham! Construiremos a Nova Jerusalém!' }
      ],
      concluida: false
    },
    {
      id: 'tarefa-2-fundar-canudos',
      ordem: 2,
      descricao: '🏘️ Funde a Comunidade de Canudos',
      tipo: 'construir',
      objetivo: 'Criar arraial no sertão',
      local: 'Belo Monte (Canudos)',
      npcsEnvolvidos: ['Seguidores'],
      itensNecessarios: ['Madeira', 'Barro', 'Pedras'],
      itensRecebidos: ['Canudos (25 mil habitantes)'],
      dialogos: [
        { personagem: 'Você (Conselheiro)', fala: 'Aqui será nossa terra prometida!' },
        { personagem: 'Seguidor', fala: 'Construímos casas, igreja e roças!' }
      ],
      concluida: false
    },
    {
      id: 'tarefa-3-primeira-expedicao',
      ordem: 3,
      descricao: '⚔️ Resista à 1ª Expedição Militar',
      tipo: 'lutar',
      objetivo: 'Derrotar primeira tropa do governo',
      local: 'Uauá',
      npcsEnvolvidos: ['Tenente Pires Ferreira', 'Jagunços'],
      itensNecessarios: ['Armas improvisadas'],
      itensRecebidos: ['Vitória'],
      dialogos: [
        { personagem: 'Tenente', fala: 'Vamos acabar com esse bando de fanáticos!' },
        { personagem: 'Jagunço', fala: 'Eles vêm! Preparar!' },
        { personagem: 'Narrador', fala: 'Jagunços vencem! República chocada!' }
      ],
      concluida: false
    },
    {
      id: 'tarefa-4-resistir-expedicoes',
      ordem: 4,
      descricao: '⚔️ Resista à 2ª e 3ª Expedições',
      tipo: 'lutar',
      objetivo: 'Derrotar mais duas expedições militares',
      local: 'Canudos',
      npcsEnvolvidos: ['Major Febrônio', 'Coronel Moreira César'],
      itensNecessarios: [],
      itensRecebidos: ['Duas vitórias'],
      dialogos: [
        { personagem: 'Moreira César', fala: 'Vou esmagar esses monarquistas!' },
        { personagem: 'Você (Conselheiro)', fala: 'Deus está conosco!' },
        { personagem: 'Narrador', fala: 'Moreira César morre! Exército derrotado novamente!' }
      ],
      concluida: false
    },
    {
      id: 'tarefa-5-quarta-expedicao',
      ordem: 5,
      descricao: '💀 Enfrente a 4ª Expedição',
      tipo: 'lutar',
      objetivo: 'Resistir ao exército massivo',
      local: 'Canudos sitiada',
      npcsEnvolvidos: ['General Artur Oscar', '8 mil soldados'],
      itensNecessarios: [],
      itensRecebidos: [],
      dialogos: [
        { personagem: 'General', fala: 'Desta vez não escapam! Cerco total!' },
        { personagem: 'Você (Conselheiro)', fala: 'Resistiremos até o fim!' },
        { personagem: 'Narrador', fala: 'Meses de cerco. Fome, sede, morte...' }
      ],
      concluida: false
    },
    {
      id: 'tarefa-6-fim-canudos',
      ordem: 6,
      descricao: '💀 O Massacre Final',
      tipo: 'conversar',
      objetivo: 'Testemunhar a destruição de Canudos',
      local: 'Ruínas de Canudos (5/10/1897)',
      npcsEnvolvidos: ['Soldados', 'Sobreviventes'],
      itensNecessarios: [],
      itensRecebidos: [],
      dialogos: [
        { personagem: 'Narrador', fala: 'Conselheiro morre de disenteria em 22/09/1897.' },
        { personagem: 'Narrador', fala: 'Exército massacra todos. 25 mil mortos.' },
        { personagem: 'Narrador', fala: 'Decapitam Conselheiro e levam cabeça ao Rio.' },
        { personagem: 'Euclides da Cunha', fala: 'Foi um crime. Um crime monstruoso.' }
      ],
      concluida: false
    }
  ],
  conclusao: `
    💀 CANUDOS DESTRUÍDA
    
    5 de Outubro de 1897 - O último reduto cai
    
    📊 NÚMEROS:
    ✅ 25 mil mortos
    ✅ 4 expedições militares
    ✅ 3 vitórias de Canudos
    ✅ Destruição total ao final
    
    Euclides da Cunha escreveu "Os Sertões" 
    denunciando o massacre.
    
    "Canudos não se rendeu!"
  `,
  aprendizado: [
    'Situação do sertão na República',
    'Messianismo no Brasil',
    'Guerra de Canudos',
    'Violência do Estado',
    'Obra "Os Sertões"'
  ],
  recompensaXP: 2500,
  recompensaMoedas: 1200,
  conquistaEspecial: '🏆 Testemunha de Canudos',
  concluida: false,
  desbloqueada: false
};

// ========================================
// MISSÃO 7: REVOLTA DA VACINA
// ========================================

export const missao7RevoltaVacina: MissaoImersiva = {
  id: 'imersiva-07-vacina',
  numero: 7,
  titulo: '💉 Vista a Camisa do Povo Carioca!',
  epocaHistorica: '1904 - Revolta da Vacina',
  personagemPrincipal: 'Cidadão do Rio de Janeiro',
  avatarTransformacao: {
    nome: 'Cidadão Revoltado',
    emoji: '😡',
    descricao: 'Morador pobre do Rio sendo forçado a vacinar',
    roupa: 'Roupas simples de trabalhador',
    acessorios: ['Pedras', 'Paus', 'Cartaz de protesto']
  },
  introducao: `
    🎭 OSWALDO CRUZ CHAMA VOCÊ:
    
    "Vista a camisa do povo e VIVA a Revolta da Vacina!
    
    O governo quer vacinar à força! Você vai resistir nas ruas!
    
    Barricadas, confrontos, destruição!"
    
    🔄 TRANSFORMAÇÃO ATIVADA!
    Você agora é CIDADÃO REVOLTADO! 😡
  `,
  contextoHistorico: `
    📖 CONTEXTO:
    Ano: 1904
    Local: Rio de Janeiro
    Situação: Epidemia de varíola
    Medidas: Vacinação OBRIGATÓRIA
    Problema: Invasão de casas, força policial
    Reforma urbana: Bota-Abaixo de Pereira Passos
  `,
  npcQueOrdena: 'Oswaldo Cruz',
  tarefas: [
    {
      id: 'tarefa-1-demolicao',
      ordem: 1,
      descricao: '🏚️ Sofra com o "Bota-Abaixo"',
      tipo: 'conversar',
      objetivo: 'Perder sua casa na reforma urbana',
      local: 'Centro do Rio de Janeiro',
      npcsEnvolvidos: ['Pereira Passos', 'Polícia'],
      itensNecessarios: [],
      itensRecebidos: ['Revolta acumulada'],
      dialogos: [
        { personagem: 'Pereira Passos', fala: 'Demolam tudo! Vamos modernizar o Rio!' },
        { personagem: 'Você (Cidadão)', fala: 'Mas essa é minha casa! Moro aqui há 20 anos!' },
        { personagem: 'Policial', fala: 'Ordem é ordem! Saiam!' }
      ],
      concluida: false
    },
    {
      id: 'tarefa-2-lei-vacina',
      ordem: 2,
      descricao: '📜 Descubra a Lei da Vacina Obrigatória',
      tipo: 'conversar',
      objetivo: 'Saber que todos serão vacinados à força',
      local: 'Praça pública',
      npcsEnvolvidos: ['Vizinhos', 'Jornaleiro'],
      itensNecessarios: [],
      itensRecebidos: ['Jornal com a lei'],
      dialogos: [
        { personagem: 'Jornaleiro', fala: 'Extra! Lei da Vacina Obrigatória!' },
        { personagem: 'Você (Cidadão)', fala: 'O quê?! Vão nos furar à força?!' },
        { personagem: 'Vizinho', fala: 'Dizem que entram nas casas e vacinam na marra!' }
      ],
      concluida: false
    },
    {
      id: 'tarefa-3-manifestacao',
      ordem: 3,
      descricao: '📣 Participe da Manifestação',
      tipo: 'conversar',
      objetivo: 'Protestar contra a lei',
      local: 'Ruas do Centro',
      npcsEnvolvidos: ['Manifestantes', 'Oradores'],
      itensNecessarios: [],
      itensRecebidos: ['Força popular'],
      dialogos: [
        { personagem: 'Orador', fala: 'Não vamos aceitar essa tirania!' },
        { personagem: 'Você e Multidão', fala: 'ABAIXO A VACINA! ABAIXO!' },
        { personagem: 'Manifestante', fala: 'Às barricadas!' }
      ],
      concluida: false
    },
    {
      id: 'tarefa-4-barricadas',
      ordem: 4,
      descricao: '🚧 Monte Barricadas',
      tipo: 'construir',
      objetivo: 'Criar barricadas nas ruas',
      local: 'Avenida Central',
      npcsEnvolvidos: ['Revoltosos'],
      itensNecessarios: ['Madeiras', 'Pedras', 'Entulho'],
      itensRecebidos: ['Barricadas'],
      dialogos: [
        { personagem: 'Você (Cidadão)', fala: 'Bloqueiem as ruas!' },
        { personagem: 'Revoltoso', fala: 'Ninguém passa!' }
      ],
      concluida: false
    },
    {
      id: 'tarefa-5-confronto',
      ordem: 5,
      descricao: '⚔️ Enfrente a Polícia',
      tipo: 'lutar',
      objetivo: 'Resistir à repressão',
      local: 'Ruas do Rio',
      npcsEnvolvidos: ['Polícia', 'Exército'],
      itensNecessarios: ['Pedras', 'Paus'],
      itensRecebidos: [],
      dialogos: [
        { personagem: 'Polícia', fala: 'Dispersem! Usaremos a força!' },
        { personagem: 'Você (Cidadão)', fala: 'Não vamos recuar!' },
        { personagem: 'Narrador', fala: '1 semana de confrontos. 30 mortos, 110 feridos, centenas presos.' }
      ],
      concluida: false
    },
    {
      id: 'tarefa-6-fim-revolta',
      ordem: 6,
      descricao: '🏳️ A Revolta Acaba',
      tipo: 'conversar',
      objetivo: 'Governo suspende obrigatoriedade',
      local: 'Palácio do Governo',
      npcsEnvolvidos: ['Rodrigues Alves', 'Oswaldo Cruz'],
      itensNecessarios: [],
      itensRecebidos: ['Vitória parcial'],
      dialogos: [
        { personagem: 'Rodrigues Alves', fala: 'Suspendam a obrigatoriedade da vacina!' },
        { personagem: 'Oswaldo Cruz', fala: '(frustrado) Mas é necessário para a saúde!' },
        { personagem: 'Você (Cidadão)', fala: 'Vencemos! Mas a que custo...' }
      ],
      concluida: false
    }
  ],
  conclusao: `
    🏳️ REVOLTA ENCERRADA
    
    Novembro de 1904
    
    📊 RESULTADO:
    ✅ Lei suspensa temporariamente
    ✅ 30 mortos, 110 feridos
    ✅ Centenas de deportados para Acre
    ⚠️ Depois vacinação continua (não obrigatória)
    
    Curiosidade: Anos depois, com epidemia de varíola,
    o povo PEDIA vacina!
  `,
  aprendizado: [
    'Reforma urbana "Bota-Abaixo"',
    'Revolta da Vacina',
    'Oswaldo Cruz e saúde pública',
    'Resistência popular',
    'Modernização autoritária do Rio'
  ],
  recompensaXP: 1800,
  recompensaMoedas: 900,
  conquistaEspecial: '🏆 Revoltoso de 1904',
  concluida: false,
  desbloqueada: false
};

export const missoesRepublicaVelha: MissaoImersiva[] = [
  missao5Deodoro,
  missao6Canudos,
  missao7RevoltaVacina
];
