/**
 * 🎖️ MISSÕES DA ERA VARGAS (1930-1945)
 * 
 * Missões cobrindo Governo Provisório, Constitucional e Estado Novo
 */

import { MissaoImersiva } from './missoesImersivas';

// ========================================
// MISSÃO 11: REVOLUÇÃO DE 1930
// ========================================

export const missao11Revolucao1930: MissaoImersiva = {
  id: 'imersiva-11-revolucao-1930',
  numero: 11,
  titulo: '🔫 Vista a Camisa de Getúlio Vargas!',
  epocaHistorica: '1930 - Revolução de 1930',
  personagemPrincipal: 'Getúlio Vargas',
  avatarTransformacao: {
    nome: 'Getúlio Dornelles Vargas',
    emoji: '🎩',
    descricao: 'Político gaúcho que derrubou República Velha',
    roupa: 'Terno anos 30 + chapéu gaúcho',
    acessorios: ['Charuto', 'Cartola', 'Cavalo crioulo']
  },
  introducao: `
    🎭 PRESTES CHAMA VOCÊ:
    
    "Vista a camisa de Getúlio Vargas e DERRUBE a República Velha!
    
    A Coluna Prestes abriu o caminho. Agora é sua vez!
    Lidere a Revolução de 1930 e mude o Brasil!"
    
    🔄 TRANSFORMAÇÃO ATIVADA!
    Você agora é GETÚLIO VARGAS! 🎩
  `,
  contextoHistorico: `
    📖 CONTEXTO:
    Ano: 1930
    Situação: Crise de 1929, café em colapso
    Política: Café com Leite quebrado (SP não cumpriu acordo)
    Estopim: Assassinato de João Pessoa
    Aliança Liberal: RS, MG, PB contra SP
  `,
  npcQueOrdena: 'Luís Carlos Prestes',
  tarefas: [
    {
      id: 'tarefa-1-alianca-liberal',
      ordem: 1,
      descricao: '🤝 Forme a Aliança Liberal',
      tipo: 'conversar',
      objetivo: 'Unir MG, RS e PB contra oligarquias',
      local: 'Porto Alegre, RS',
      npcsEnvolvidos: ['Antônio Carlos (MG)', 'João Pessoa (PB)', 'Oswaldo Aranha'],
      itensNecessarios: [],
      itensRecebidos: ['Aliança Liberal'],
      dialogos: [
        { personagem: 'Você (Vargas)', fala: 'A República Velha está podre!' },
        { personagem: 'Antônio Carlos', fala: 'Minas apoia você, Getúlio!' },
        { personagem: 'João Pessoa', fala: 'Paraíba também! Vamos vencer!' }
      ],
      concluida: false
    },
    {
      id: 'tarefa-2-perder-eleicao',
      ordem: 2,
      descricao: '❌ Perca a Eleição (Fraude)',
      tipo: 'conversar',
      objetivo: 'Ser derrotado por Júlio Prestes',
      local: 'Apuração, Rio de Janeiro',
      npcsEnvolvidos: ['Júlio Prestes', 'Washington Luís'],
      itensNecessarios: [],
      itensRecebidos: ['Revolta'],
      dialogos: [
        { personagem: 'Washington Luís', fala: 'Júlio Prestes venceu!' },
        { personagem: 'Você (Vargas)', fala: 'Fraude! Não aceitaremos!' },
        { personagem: 'Oswaldo Aranha', fala: 'Getúlio, só nos resta a REVOLUÇÃO!' }
      ],
      concluida: false
    },
    {
      id: 'tarefa-3-morte-joao-pessoa',
      ordem: 3,
      descricao: '💀 João Pessoa é Assassinado',
      tipo: 'conversar',
      objetivo: 'Usar morte como estopim',
      local: 'Recife, PE (26/07/1930)',
      npcsEnvolvidos: ['João Pessoa', 'Assassino'],
      itensNecessarios: [],
      itensRecebidos: ['Motivo para revolução'],
      dialogos: [
        { personagem: 'Mensageiro', fala: 'João Pessoa foi ASSASSINADO!' },
        { personagem: 'Você (Vargas)', fala: 'Motivo político! Vamos reagir!' },
        { personagem: 'Povo', fala: '"Mataram João Pessoa!" - grito de guerra' }
      ],
      concluida: false
    },
    {
      id: 'tarefa-4-iniciar-revolucao',
      ordem: 4,
      descricao: '⚔️ Inicie a Revolução!',
      tipo: 'lutar',
      objetivo: 'Partir de Porto Alegre rumo ao Rio',
      local: 'Rio Grande do Sul (3/10/1930)',
      npcsEnvolvidos: ['Tenentes', 'Militares aliados'],
      itensNecessarios: ['Tropas', 'Armas'],
      itensRecebidos: ['Controle do Sul'],
      dialogos: [
        { personagem: 'Você (Vargas)', fala: 'A revolução começa AGORA!' },
        { personagem: 'Oswaldo Aranha', fala: 'Marchemos para o Rio!' },
        { personagem: 'Tenentes', fala: 'Viva a revolução!' }
      ],
      concluida: false
    },
    {
      id: 'tarefa-5-marchar-rio',
      ordem: 5,
      descricao: '🐴 Marche até o Rio de Janeiro',
      tipo: 'navegar',
      objetivo: 'Avançar pelo país',
      local: 'Sul → Sudeste → Rio',
      npcsEnvolvidos: ['Tropas revolucionárias'],
      itensNecessarios: ['Cavalos', 'Trens'],
      itensRecebidos: ['Estados conquistados'],
      dialogos: [
        { personagem: 'Você (Vargas)', fala: 'Avancem! Sem parar!' },
        { personagem: 'Narrador', fala: 'Estados aderem à revolução!' }
      ],
      concluida: false
    },
    {
      id: 'tarefa-6-golpe-militar',
      ordem: 6,
      descricao: '🎖️ Militares Depõem Washington Luís',
      tipo: 'conversar',
      objetivo: 'Generais entregam poder a você',
      local: 'Rio de Janeiro (24/10/1930)',
      npcsEnvolvidos: ['Junta Militar', 'Washington Luís'],
      itensNecessarios: [],
      itensRecebidos: ['Poder total'],
      dialogos: [
        { personagem: 'General', fala: 'Washington Luís está DEPOSTO!' },
        { personagem: 'Junta Militar', fala: 'Getúlio Vargas, assumaو poder!' },
        { personagem: 'Você (Vargas)', fala: 'Governarei provisoriamente até organizar eleições.' },
        { personagem: 'Narrador', fala: '(Spoiler: Ficará 15 anos no poder!)' }
      ],
      concluida: false
    },
    {
      id: 'tarefa-7-assumir-governo',
      ordem: 7,
      descricao: '🏛️ Assuma o Governo Provisório',
      tipo: 'conversar',
      objetivo: 'Amarrar cavalo no Obelisco',
      local: 'Palácio do Catete (3/11/1930)',
      npcsEnvolvidos: ['Povo brasileiro'],
      itensNecessarios: ['Cavalo'],
      itensRecebidos: ['Governo provisório'],
      dialogos: [
        { personagem: 'Narrador', fala: 'Vargas amarra cavalo no Obelisco (símbolo)' },
        { personagem: 'Você (Vargas)', fala: 'Chegamos! A Revolução venceu!' },
        { personagem: 'Narrador', fala: 'Fim da República Velha! Início da Era Vargas!' }
      ],
      concluida: false
    }
  ],
  conclusao: `
    🎉 REVOLUÇÃO DE 1930 VITORIOSA!
    
    3 de Outubro de 1930
    
    ✅ República Velha derrubada
    ✅ Café com Leite acabou
    ✅ Oligarquias enfraquecidas
    ✅ Getúlio Vargas no poder
    
    Início da ERA VARGAS (1930-1945, depois 1951-1954)
    
    "Façamos a revolução antes que o povo a faça!"
  `,
  aprendizado: [
    'Causas da Revolução de 1930',
    'Aliança Liberal',
    'Morte de João Pessoa',
    'Fim da República Velha',
    'Início da Era Vargas'
  ],
  recompensaXP: 2500,
  recompensaMoedas: 1300,
  conquistaEspecial: '🏆 Revolucionário de 1930',
  concluida: false,
  desbloqueada: false
};

// ========================================
// MISSÃO 12: REVOLUÇÃO CONSTITUCIONALISTA 1932
// ========================================

export const missao12Constitucionalista: MissaoImersiva = {
  id: 'imersiva-12-constitucionalista',
  numero: 12,
  titulo: '🏴 Vista a Camisa do Soldado Paulista!',
  epocaHistorica: '1932 - Revolução Constitucionalista',
  personagemPrincipal: 'Soldado Constitucionalista',
  avatarTransformacao: {
    nome: 'Soldado Voluntário Paulista',
    emoji: '🏴',
    descricao: 'Paulista que lutou por uma constituição',
    roupa: 'Uniforme improvisado',
    acessorios: ['Bandeira de SP', 'Rifle', 'Distintivo MMDC']
  },
  introducao: `
    🎭 GETÚLIO VARGAS CHAMA VOCÊ:
    
    "Vista a camisa de um soldado paulista e LUTE pela Constituição!
    
    São Paulo se rebela contra meu governo!
    Você vai lutar, perder a guerra mas GANHAR a constituinte!
    
    MMDC - Martins, Miragaia, Dráusio, Camargo!"
    
    🔄 TRANSFORMAÇÃO ATIVADA!
    Você agora é SOLDADO CONSTITUCIONALISTA! 🏴
  `,
  contextoHistorico: `
    📖 CONTEXTO:
    Ano: 1932
    Situação: Vargas governa sem constituição
    SP: Quer autonomia e constituição
    Estopim: Morte dos 4 estudantes (MMDC)
    Guerra Civil: SP vs Resto do Brasil
  `,
  npcQueOrdena: 'Getúlio Vargas',
  tarefas: [
    {
      id: 'tarefa-1-manifestacao-mmdc',
      ordem: 1,
      descricao: '📣 Proteste nas Ruas (23/05/1932)',
      tipo: 'conversar',
      objetivo: 'Manifestar por constituição',
      local: 'Centro de São Paulo',
      npcsEnvolvidos: ['Martins', 'Miragaia', 'Dráusio', 'Camargo'],
      itensNecessarios: [],
      itensRecebidos: ['4 mártires'],
      dialogos: [
        { personagem: 'Você e Multidão', fala: 'QUEREMOS CONSTITUIÇÃO!' },
        { personagem: 'Polícia', fala: '(atira)' },
        { personagem: 'Narrador', fala: '4 estudantes mortos: MARTINS, MIRAGAIA, DRÁUSIO, CAMARGO!' },
        { personagem: 'Povo', fala: 'MMDC! Vamos à guerra!' }
      ],
      concluida: false
    },
    {
      id: 'tarefa-2-alistar-se',
      ordem: 2,
      descricao: '🪖 Aliste-se como Voluntário',
      tipo: 'conversar',
      objetivo: 'Entrar para o exército paulista',
      local: 'Quartel em SP',
      npcsEnvolvidos: ['Oficial recrutador', 'Outros voluntários'],
      itensNecessarios: [],
      itensRecebidos: ['Uniforme', 'Arma'],
      dialogos: [
        { personagem: 'Oficial', fala: 'Você está pronto para lutar?' },
        { personagem: 'Você (Soldado)', fala: 'Por São Paulo e pela Constituição!' },
        { personagem: 'Narrador', fala: '200 mil paulistas se alistam!' }
      ],
      concluida: false
    },
    {
      id: 'tarefa-3-campanha-ouro',
      ordem: 3,
      descricao: '💍 Doe "Ouro para o Bem de SP"',
      tipo: 'coletar',
      objetivo: 'Arrecadar fundos para a guerra',
      local: 'Praça da Sé',
      npcsEnvolvidos: ['Mulheres paulistas', 'Empresários'],
      itensNecessarios: ['Joias', 'Ouro'],
      itensRecebidos: ['Fundos de guerra'],
      dialogos: [
        { personagem: 'Senhora', fala: 'Dou minha aliança de casamento!' },
        { personagem: 'Você (Soldado)', fala: 'São Paulo unido!' },
        { personagem: 'Empresário', fala: 'Aqui está meu ouro!' }
      ],
      concluida: false
    },
    {
      id: 'tarefa-4-lutar-frente',
      ordem: 4,
      descricao: '⚔️ Lute nas Trincheiras',
      tipo: 'lutar',
      objetivo: 'Defender São Paulo',
      local: 'Vale do Paraíba, fronteiras de SP',
      npcsEnvolvidos: ['Tropas federais', 'Companheiros'],
      itensNecessarios: ['Munição', 'Comida'],
      itensRecebidos: ['Resistência heroica'],
      dialogos: [
        { personagem: 'Comandante', fala: 'Resistam! SP não se rende!' },
        { personagem: 'Você (Soldado)', fala: '(lutando) Por SP!' },
        { personagem: 'Narrador', fala: '3 meses de guerra. Milhares de mortos.' }
      ],
      concluida: false
    },
    {
      id: 'tarefa-5-rendição',
      ordem: 5,
      descricao: '🏳️ São Paulo se Rende',
      tipo: 'conversar',
      objetivo: 'Aceitar derrota militar',
      local: 'Quartel-General Paulista (2/10/1932)',
      npcsEnvolvidos: ['Generais paulistas', 'Tropas federais'],
      itensNecessarios: [],
      itensRecebidos: ['Derrota com honra'],
      dialogos: [
        { personagem: 'General paulista', fala: '(chorando) Não há mais como resistir...' },
        { personagem: 'Você (Soldado)', fala: 'Lutamos até o fim!' },
        { personagem: 'Narrador', fala: 'SP perde militarmente mas vence politicamente!' }
      ],
      concluida: false
    },
    {
      id: 'tarefa-6-vitoria-politica',
      ordem: 6,
      descricao: '📜 Vargas Convoca Constituinte!',
      tipo: 'conversar',
      objetivo: 'Ver objetivo alcançado',
      local: 'Rio de Janeiro (1933)',
      npcsEnvolvidos: ['Getúlio Vargas'],
      itensNecessarios: [],
      itensRecebidos: ['Constituição de 1934'],
      dialogos: [
        { personagem: 'Getúlio Vargas', fala: '(pressionado) Convocarei Constituinte!' },
        { personagem: 'Você (Soldado)', fala: 'Vencemos! Temos constituição!' },
        { personagem: 'Narrador', fala: 'Constituição de 1934 promulgada!' },
        { personagem: 'Narrador', fala: '"Perdemos a guerra mas ganhamos a constituição!"' }
      ],
      concluida: false
    }
  ],
  conclusao: `
    🏴 REVOLUÇÃO CONSTITUCIONALISTA DE 1932
    
    9 de Julho - 2 de Outubro (3 meses)
    
    ❌ Derrota Militar
    ✅ Vitória Política
    
    📊 NÚMEROS:
    - 40 mil paulistas lutaram
    - 2 mil mortos
    - SP sozinho vs Brasil
    - Constituição de 1934 conquistada
    
    9 de Julho = Feriado em SP
    
    "Pela Constituição!"
  `,
  aprendizado: [
    'Causas de 1932',
    'MMDC - os 4 mártires',
    'Guerra Civil em SP',
    'Derrota militar, vitória política',
    'Constituição de 1934'
  ],
  recompensaXP: 2300,
  recompensaMoedas: 1200,
  conquistaEspecial: '🏆 Constitucionalista de 1932',
  concluida: false,
  desbloqueada: false
};

// ========================================
// MISSÃO 13: ESTADO NOVO (1937)
// ========================================

export const missao13EstadoNovo: MissaoImersiva = {
  id: 'imersiva-13-estado-novo',
  numero: 13,
  titulo: '🏴 Vista a Camisa de Vargas Ditador!',
  epocaHistorica: '1937 - Golpe do Estado Novo',
  personagemPrincipal: 'Getúlio Vargas',
  avatarTransformacao: {
    nome: 'Getúlio Vargas (Ditador)',
    emoji: '👔',
    descricao: 'Vargas dá golpe e instala ditadura',
    roupa: 'Terno formal autoritário',
    acessorios: ['Constituição de 1937', 'DIP (propaganda)', 'Polícia política']
  },
  introducao: `
    🎭 FRANCISCO CAMPOS CHAMA VOCÊ:
    
    "Vista a camisa de Vargas e DÊ UM GOLPE!
    
    Feche o Congresso! Censure a imprensa!
    Instale a DITADURA DO ESTADO NOVO!
    
    8 anos de poder absoluto!"
    
    🔄 TRANSFORMAÇÃO ATIVADA!
    Você agora é VARGAS DITADOR! 👔
  `,
  contextoHistorico: `
    📖 CONTEXTO:
    Ano: 1937
    Situação: Eleições se aproximam
    Problema: Vargas não quer sair do poder
    Pretexto: "Ameaça comunista" (Plano Cohen - FALSO)
    Inspiração: Fascismo europeu (Mussolini, Salazar)
  `,
  npcQueOrdena: 'Francisco Campos',
  tarefas: [
    {
      id: 'tarefa-1-plano-cohen',
      ordem: 1,
      descricao: '📄 Crie o Plano Cohen (Farsa!)',
      tipo: 'escrever',
      objetivo: 'Forjar documento comunista',
      local: 'Gabinete secreto',
      npcsEnvolvidos: ['Capitão Olímpio Mourão Filho', 'Militares'],
      itensNecessarios: [],
      itensRecebidos: ['Plano Cohen (FALSO)'],
      dialogos: [
        { personagem: 'Capitão Mourão', fala: 'Escrevi um plano de golpe comunista FICTÍCIO!' },
        { personagem: 'Você (Vargas)', fala: 'Perfeito! Vamos "descobrir" e assustar o povo!' },
        { personagem: 'Narrador', fala: 'Plano Cohen era FICÇÃO mas foi divulgado como real!' }
      ],
      concluida: false
    },
    {
      id: 'tarefa-2-assustar-povo',
      ordem: 2,
      descricao: '📻 Assuste a População',
      tipo: 'conversar',
      objetivo: 'Divulgar "ameaça comunista"',
      local: 'Rádio Nacional',
      npcsEnvolvidos: ['Locutor', 'População'],
      itensNecessarios: ['Plano Cohen'],
      itensRecebidos: ['Medo coletivo'],
      dialogos: [
        { personagem: 'Locutor', fala: '(no rádio) DESCOBERTO PLANO COMUNISTA!' },
        { personagem: 'Povo', fala: '(assustado) Os comunistas vão nos matar!' },
        { personagem: 'Você (Vargas)', fala: '(pensando) Agora tenho pretexto...' }
      ],
      concluida: false
    },
    {
      id: 'tarefa-3-golpe',
      ordem: 3,
      descricao: '⚔️ Dê o Golpe! (10/11/1937)',
      tipo: 'conversar',
      objetivo: 'Fechar Congresso e instaurar ditadura',
      local: 'Palácio do Catete',
      npcsEnvolvidos: ['Congresso Nacional', 'Militares'],
      itensNecessarios: ['Apoio militar'],
      itensRecebidos: ['Ditadura'],
      dialogos: [
        { personagem: 'Você (Vargas)', fala: 'O Congresso está FECHADO!' },
        { personagem: 'Deputado', fala: '(indignado) Isso é um golpe!' },
        { personagem: 'Você (Vargas)', fala: 'Chamo de ESTADO NOVO!' },
        { personagem: 'Militares', fala: 'Apoiamos Vargas!' }
      ],
      concluida: false
    },
    {
      id: 'tarefa-4-constituicao-autoritaria',
      ordem: 4,
      descricao: '📜 Outorgue Constituição de 1937',
      tipo: 'escrever',
      objetivo: 'Impor constituição autoritária',
      local: 'Palácio',
      npcsEnvolvidos: ['Francisco Campos'],
      itensNecessarios: [],
      itensRecebidos: ['Constituição "Polaca"'],
      dialogos: [
        { personagem: 'Francisco Campos', fala: 'Inspirei na Polônia fascista!' },
        { personagem: 'Você (Vargas)', fala: 'Perfeita! Poder total ao presidente!' },
        { personagem: 'Narrador', fala: 'Apelidada "Polaca". Nunca foi aplicada de fato.' }
      ],
      concluida: false
    },
    {
      id: 'tarefa-5-criar-dip',
      ordem: 5,
      descricao: '📰 Crie o DIP (Censura)',
      tipo: 'construir',
      objetivo: 'Departamento de Imprensa e Propaganda',
      local: 'Ministério',
      npcsEnvolvidos: ['Lourival Fontes'],
      itensNecessarios: [],
      itensRecebidos: ['Controle total da informação'],
      dialogos: [
        { personagem: 'Você (Vargas)', fala: 'Nada será publicado sem minha aprovação!' },
        { personagem: 'Lourival Fontes', fala: 'DIP controlará tudo: jornais, rádio, cinema!' },
        { personagem: 'Narrador', fala: 'Censura total! Culto à personalidade de Vargas!' }
      ],
      concluida: false
    },
    {
      id: 'tarefa-6-reprimir',
      ordem: 6,
      descricao: '🚔 Reprima Opositores',
      tipo: 'conversar',
      objetivo: 'Perseguir comunistas, liberais, integralistas',
      local: 'Polícia Política',
      npcsEnvolvidos: ['Presos políticos', 'Polícia'],
      itensNecessarios: [],
      itensRecebidos: ['Silêncio forçado'],
      dialogos: [
        { personagem: 'Chefe de Polícia', fala: 'Prendemos centenas!' },
        { personagem: 'Você (Vargas)', fala: 'Não quero oposição!' },
        { personagem: 'Narrador', fala: 'Estado Novo dura até 1945.' }
      ],
      concluida: false
    }
  ],
  conclusao: `
    🏴 ESTADO NOVO INSTALADO!
    
    10 de Novembro de 1937
    
    ✅ Congresso fechado
    ✅ Ditadura instalada
    ✅ Censura total (DIP)
    ✅ Constituição autoritária
    ✅ Repressão política
    
    Duração: 1937-1945 (8 anos)
    
    Inspiração: Fascismo europeu
    Fim: Vargas deposto em 1945
  `,
  aprendizado: [
    'Golpe do Estado Novo',
    'Plano Cohen (farsa)',
    'Constituição de 1937',
    'DIP - censura e propaganda',
    'Ditadura Vargas'
  ],
  recompensaXP: 2000,
  recompensaMoedas: 1000,
  conquistaEspecial: '🏆 Testemunha do Estado Novo',
  concluida: false,
  desbloqueada: false
};

export const missoesEraVargas: MissaoImersiva[] = [
  missao11Revolucao1930,
  missao12Constitucionalista,
  missao13EstadoNovo
];
