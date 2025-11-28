/**
 * 🎖️ MISSÕES DA ERA VARGAS - PARTE 2
 * 
 * CLT, FEB, Queda de Vargas
 */

import { MissaoImersiva } from './missoesImersivas';

// ========================================
// MISSÃO 14: CLT - CONSOLIDAÇÃO DAS LEIS DO TRABALHO
// ========================================

export const missao14CLT: MissaoImersiva = {
  id: 'imersiva-14-clt',
  numero: 14,
  titulo: '👷 Vista a Camisa do Trabalhador!',
  epocaHistorica: '1943 - Criação da CLT',
  personagemPrincipal: 'Trabalhador Brasileiro',
  avatarTransformacao: {
    nome: 'Operário da Indústria',
    emoji: '👷',
    descricao: 'Trabalhador que conquista direitos',
    roupa: 'Macacão de operário',
    acessorios: ['Carteira de trabalho', 'Capacete', 'Ferramentas']
  },
  introducao: `
    🎭 VARGAS CHAMA VOCÊ:
    
    "Vista a camisa de um trabalhador e CONQUISTE seus direitos!
    
    Você trabalhava 14h por dia sem descanso.
    Agora terá 8h, férias, 13º, FGTS!
    
    Sou o 'Pai dos Pobres'!"
    
    🔄 TRANSFORMAÇÃO ATIVADA!
    Você agora é UM TRABALHADOR! 👷
  `,
  contextoHistorico: `
    📖 CONTEXTO:
    Ano: 1943 (1º de Maio)
    Situação: Trabalhadores sem direitos
    Vargas: Populismo trabalhista
    CLT: Consolidação das Leis do Trabalho
    Objetivo: Criar base de apoio popular
  `,
  npcQueOrdena: 'Getúlio Vargas',
  tarefas: [
    {
      id: 'tarefa-1-antes-clt',
      ordem: 1,
      descricao: '😢 Trabalhe SEM Direitos',
      tipo: 'coletar',
      objetivo: 'Ver como era antes da CLT',
      local: 'Fábrica em São Paulo',
      npcsEnvolvidos: ['Patrão cruel', 'Colegas operários'],
      itensNecessarios: [],
      itensRecebidos: ['Exaustão'],
      dialogos: [
        { personagem: 'Patrão', fala: '14 horas por dia! Sem reclamar!' },
        { personagem: 'Você (Operário)', fala: 'Mas são muitas horas...' },
        { personagem: 'Patrão', fala: 'Não gostou? Tem 100 na fila querendo seu lugar!' },
        { personagem: 'Colega', fala: 'Sem férias, sem descanso, sem nada...' }
      ],
      concluida: false
    },
    {
      id: 'tarefa-2-discurso-vargas',
      ordem: 2,
      descricao: '📻 Ouça Vargas no Rádio',
      tipo: 'conversar',
      objetivo: 'Anúncio da CLT',
      local: 'Sua casa (1º de Maio, 1943)',
      npcsEnvolvidos: ['Getúlio Vargas (rádio)', 'Família'],
      itensNecessarios: [],
      itensRecebidos: ['Esperança'],
      dialogos: [
        { personagem: 'Vargas (rádio)', fala: 'Trabalhadores do Brasil!' },
        { personagem: 'Vargas', fala: 'Criei a CLT! Vocês terão DIREITOS!' },
        { personagem: 'Você (Operário)', fala: '(emocionado) Finalmente!' },
        { personagem: 'Esposa', fala: 'Vargas é o pai dos pobres!' }
      ],
      concluida: false
    },
    {
      id: 'tarefa-3-carteira-trabalho',
      ordem: 3,
      descricao: '📇 Receba Carteira de Trabalho',
      tipo: 'coletar',
      objetivo: 'Primeiro documento trabalhista',
      local: 'Ministério do Trabalho',
      npcsEnvolvidos: ['Funcionário do governo'],
      itensNecessarios: [],
      itensRecebidos: ['Carteira de Trabalho'],
      dialogos: [
        { personagem: 'Funcionário', fala: 'Aqui está sua carteira! Seu RG de cidadão!' },
        { personagem: 'Você (Operário)', fala: 'Obrigado! Agora tenho DIREITOS!' }
      ],
      concluida: false
    },
    {
      id: 'tarefa-4-aplicar-clt',
      ordem: 4,
      descricao: '⚖️ Exija Cumprimento da CLT',
      tipo: 'conversar',
      objetivo: 'Cobrar direitos do patrão',
      local: 'Fábrica',
      npcsEnvolvidos: ['Patrão', 'Sindicato'],
      itensNecessarios: ['Carteira de trabalho'],
      itensRecebidos: ['Direitos garantidos'],
      dialogos: [
        { personagem: 'Você (Operário)', fala: 'A CLT diz que são 8 horas!' },
        { personagem: 'Patrão', fala: '(resmungando) Está bem...' },
        { personagem: 'Sindicalista', fala: 'Vargas nos deu poder!' }
      ],
      concluida: false
    },
    {
      id: 'tarefa-5-primeiras-ferias',
      ordem: 5,
      descricao: '🏖️ Tire suas Primeiras Férias!',
      tipo: 'conversar',
      objetivo: 'Descansar pela primeira vez',
      local: 'Praia ou campo',
      npcsEnvolvidos: ['Família'],
      itensNecessarios: [],
      itensRecebidos: ['Descanso merecido'],
      dialogos: [
        { personagem: 'Você (Operário)', fala: 'Férias! Nunca tive isso!' },
        { personagem: 'Filho', fala: 'Pai, você está feliz!' },
        { personagem: 'Você', fala: 'Vargas mudou nossa vida!' }
      ],
      concluida: false
    },
    {
      id: 'tarefa-6-consolidacao',
      ordem: 6,
      descricao: '📜 Conheça Todos os Direitos',
      tipo: 'conversar',
      objetivo: 'Ver lista completa da CLT',
      local: 'Assembleia de trabalhadores',
      npcsEnvolvidos: ['Sindicalista'],
      itensNecessarios: [],
      itensRecebidos: ['Conhecimento dos direitos'],
      dialogos: [
        { personagem: 'Sindicalista', fala: 'Temos: 8h/dia, férias, 13º, descanso, salário mínimo!' },
        { personagem: 'Você (Operário)', fala: 'É um sonho!' },
        { personagem: 'Narrador', fala: 'CLT vigora até hoje (com modificações)!' }
      ],
      concluida: false
    }
  ],
  conclusao: `
    👷 CLT CRIADA!
    
    1º de Maio de 1943
    
    ✅ Jornada de 8 horas
    ✅ Férias remuneradas
    ✅ 13º salário
    ✅ Descanso semanal
    ✅ Salário mínimo
    ✅ Proteção ao trabalhador
    ✅ Carteira de trabalho
    
    Vargas: "Pai dos Pobres"
    
    CLT existe até hoje (2024)!
  `,
  aprendizado: [
    'CLT - Consolidação das Leis do Trabalho',
    'Direitos trabalhistas',
    'Populismo de Vargas',
    'Carteira de trabalho',
    'Conquistas sociais'
  ],
  recompensaXP: 1800,
  recompensaMoedas: 900,
  conquistaEspecial: '🏆 Trabalhador com Direitos',
  concluida: false,
  desbloqueada: false
};

// ========================================
// MISSÃO 15: FEB NA ITÁLIA (2ª GUERRA)
// ========================================

export const missao15FEB: MissaoImersiva = {
  id: 'imersiva-15-feb',
  numero: 15,
  titulo: '🪖 Vista a Camisa do Pracinha!',
  epocaHistorica: '1944-1945 - FEB na Itália',
  personagemPrincipal: 'Pracinha da FEB',
  avatarTransformacao: {
    nome: 'Pracinha (Soldado da FEB)',
    emoji: '🪖',
    descricao: 'Soldado brasileiro na 2ª Guerra Mundial',
    roupa: 'Uniforme militar brasileiro',
    acessorios: ['Rifle M1', 'Capacete', 'Insígnia "Cobra Fumando"']
  },
  introducao: `
    🎭 MASCARENHAS DE MORAES CHAMA VOCÊ:
    
    "Vista a camisa de um Pracinha e VÁ À GUERRA!
    
    Navios brasileiros foram torpedeados!
    Vamos lutar na Itália contra o nazifascismo!
    
    'A COBRA VAI FUMAR!'"
    
    🔄 TRANSFORMAÇÃO ATIVADA!
    Você agora é um PRACINHA! 🪖
  `,
  contextoHistorico: `
    📖 CONTEXTO:
    Ano: 1942-1945
    Guerra: 2ª Guerra Mundial
    Brasil: Aliado dos EUA, Inglaterra, França, URSS
    Inimigo: Alemanha, Itália, Japão (Eixo)
    FEB: Força Expedicionária Brasileira (25 mil homens)
    Teatro: Itália (Monte Castelo, Montese)
  `,
  npcQueOrdena: 'Marechal Mascarenhas de Moraes',
  tarefas: [
    {
      id: 'tarefa-1-navio-torpedeado',
      ordem: 1,
      descricao: '💥 Navios Brasileiros Torpedeados!',
      tipo: 'conversar',
      objetivo: 'Ver ataque alemão ao Brasil',
      local: 'Costa brasileira (1942)',
      npcsEnvolvidos: ['Sobreviventes', 'Povo brasileiro'],
      itensNecessarios: [],
      itensRecebidos: ['Revolta'],
      dialogos: [
        { personagem: 'Sobrevivente', fala: 'Submarino alemão afundou nosso navio!' },
        { personagem: 'Povo', fala: '(furioso) QUEREMOS GUERRA!' },
        { personagem: 'Vargas', fala: 'Brasil declara guerra ao Eixo!' },
        { personagem: 'Narrador', fala: '36 navios afundados, 1.000 mortos!' }
      ],
      concluida: false
    },
    {
      id: 'tarefa-2-alistar-feb',
      ordem: 2,
      descricao: '🪖 Aliste-se na FEB',
      tipo: 'conversar',
      objetivo: 'Voluntariar-se para a guerra',
      local: 'Quartel, Rio de Janeiro',
      npcsEnvolvidos: ['Oficial recrutador'],
      itensNecessarios: [],
      itensRecebidos: ['Uniforme da FEB'],
      dialogos: [
        { personagem: 'Você (Civil)', fala: 'Quero lutar pelo Brasil!' },
        { personagem: 'Oficial', fala: 'Bem-vindo à Força Expedicionária Brasileira!' },
        { personagem: 'Você', fala: '"A cobra vai fumar!" - nosso lema!' }
      ],
      concluida: false
    },
    {
      id: 'tarefa-3-embarcar-italia',
      ordem: 3,
      descricao: '🚢 Embarque para a Itália',
      tipo: 'navegar',
      objetivo: 'Atravessar Atlântico até Europa',
      local: 'Navio de guerra (1944)',
      npcsEnvolvidos: ['Companheiros pracinhas'],
      itensNecessarios: [],
      itensRecebidos: ['Chegada à Itália'],
      dialogos: [
        { personagem: 'Pracinha', fala: 'Primeira vez que saio do Brasil!' },
        { personagem: 'Você', fala: 'Vamos mostrar que brasileiro não foge!' },
        { personagem: 'Narrador', fala: '25 mil brasileiros foram. 467 morreram.' }
      ],
      concluida: false
    },
    {
      id: 'tarefa-4-monte-castelo',
      ordem: 4,
      descricao: '⛰️ Conquiste Monte Castelo!',
      tipo: 'lutar',
      objetivo: 'Tomar monte estratégico dos alemães',
      local: 'Monte Castelo, Itália (21/02/1945)',
      npcsEnvolvidos: ['Alemães', '10ª Divisão de Montanha dos EUA'],
      itensNecessarios: ['Rifle', 'Munição', 'Coragem'],
      itensRecebidos: ['Vitória estratégica'],
      dialogos: [
        { personagem: 'Comandante', fala: 'Atacar! Monte Castelo será nosso!' },
        { personagem: 'Você (Pracinha)', fala: '(subindo sob fogo) Por o Brasil!' },
        { personagem: 'Alemão', fala: '(rendendo) Kaputt!' },
        { personagem: 'Narrador', fala: 'Após 4 tentativas, FEB conquista Monte Castelo!' }
      ],
      concluida: false
    },
    {
      id: 'tarefa-5-montese',
      ordem: 5,
      descricao: '🏔️ Batalha de Montese',
      tipo: 'lutar',
      objetivo: 'Última grande batalha da FEB',
      local: 'Montese, Itália (14-17/04/1945)',
      npcsEnvolvidos: ['Divisão alemã'],
      itensNecessarios: [],
      itensRecebidos: ['Vitória final'],
      dialogos: [
        { personagem: 'Você (Pracinha)', fala: '(lutando) Estamos vencendo!' },
        { personagem: 'Comandante', fala: 'Montese é nossa!' },
        { personagem: 'Narrador', fala: 'FEB captura 20 mil prisioneiros alemães!' }
      ],
      concluida: false
    },
    {
      id: 'tarefa-6-voltar-heroi',
      ordem: 6,
      descricao: '🏆 Volte como Herói!',
      tipo: 'conversar',
      objetivo: 'Retornar ao Brasil vitorioso',
      local: 'Porto do Rio de Janeiro (1945)',
      npcsEnvolvidos: ['Povo brasileiro', 'Familiares'],
      itensNecessarios: [],
      itensRecebidos: ['Honra nacional'],
      dialogos: [
        { personagem: 'Povo', fala: '(aplaudindo) HERÓIS! HERÓIS!' },
        { personagem: 'Você (Pracinha)', fala: '(emocionado) Voltamos vitoriosos!' },
        { personagem: 'Mãe', fala: '(chorando) Meu filho sobreviveu!' },
        { personagem: 'Narrador', fala: 'Brasil único país sul-americano a combater na Europa!' }
      ],
      concluida: false
    }
  ],
  conclusao: `
    🪖 FEB NA ITÁLIA
    
    1944-1945
    
    📊 NÚMEROS:
    ✅ 25.334 homens enviados
    ✅ 467 mortos em combate
    ✅ 20.573 prisioneiros alemães capturados
    ✅ Monte Castelo conquistado
    ✅ Montese libertada
    
    "A COBRA FUMOU!"
    
    (Diziam que seria mais fácil cobra fumar que Brasil entrar na guerra)
    
    Brasil contribuiu para vitória aliada!
  `,
  aprendizado: [
    'Brasil na 2ª Guerra Mundial',
    'FEB - Força Expedicionária Brasileira',
    'Monte Castelo e Montese',
    'Pracinhas brasileiros',
    '"A cobra vai fumar"'
  ],
  recompensaXP: 3000,
  recompensaMoedas: 1500,
  conquistaEspecial: '🏆 Pracinha da FEB',
  concluida: false,
  desbloqueada: false
};

// ========================================
// MISSÃO 16: QUEDA DE VARGAS (1945)
// ========================================

export const missao16QuedaVargas1945: MissaoImersiva = {
  id: 'imersiva-16-queda-vargas-45',
  numero: 16,
  titulo: '🏛️ Vista a Camisa dos Militares!',
  epocaHistorica: '1945 - Queda do Estado Novo',
  personagemPrincipal: 'General Golpista',
  avatarTransformacao: {
    nome: 'General Golpista',
    emoji: '⭐',
    descricao: 'Militar que derruba Vargas',
    roupa: 'Uniforme de general',
    acessorios: ['Estrelas', 'Manifesto', 'Tanques']
  },
  introducao: `
    🎭 PRACINHAS DA FEB CHAMAM VOCÊ:
    
    "Vista a camisa de um General e DERRUBE Vargas!
    
    Lutamos pela democracia na Europa.
    Não aceitaremos ditadura aqui!
    
    Vargas precisa SAR!"
    
    🔄 TRANSFORMAÇÃO ATIVADA!
    Você agora é GENERAL GOLPISTA! ⭐
  `,
  contextoHistorico: `
    📖 CONTEXTO:
    Ano: 1945
    Situação: Guerra acabou. Ditadores caindo (Hitler, Mussolini)
    Problema: Brasil tem ditadura mas lutou pela democracia
    Contradição: FEB luta por liberdade mas Brasil não tem
    Pressão: Internacional e interna
  `,
  npcQueOrdena: 'Pracinhas da FEB',
  tarefas: [
    {
      id: 'tarefa-1-fim-guerra',
      ordem: 1,
      descricao: '🎉 Guerra Acaba! (8/05/1945)',
      tipo: 'conversar',
      objetivo: 'Ver vitória aliada',
      local: 'Europa/Brasil',
      npcsEnvolvidos: ['População mundial'],
      itensNecessarios: [],
      itensRecebidos: ['Vitória democrática'],
      dialogos: [
        { personagem: 'Rádio', fala: 'GUERRA ACABOU! Alemanha rendeu!' },
        { personagem: 'Povo', fala: 'DEMOCRACIA VENCEU!' },
        { personagem: 'Você (General)', fala: 'Mas... Brasil ainda tem ditadura...' }
      ],
      concluida: false
    },
    {
      id: 'tarefa-2-pressao',
      ordem: 2,
      descricao: '📣 Pressão pela Redemocratização',
      tipo: 'conversar',
      objetivo: 'Ver sociedade exigir democracia',
      local: 'Ruas, jornais, assembleias',
      npcsEnvolvidos: ['Intelectuais', 'Oposição', 'Estudantes'],
      itensNecessarios: [],
      itensRecebidos: ['Movimento pró-democracia'],
      dialogos: [
        { personagem: 'Intelectual', fala: 'Vargas tem que sair!' },
        { personagem: 'Estudante', fala: 'Queremos eleições!' },
        { personagem: 'Jornalista', fala: 'Basta de ditadura!' }
      ],
      concluida: false
    },
    {
      id: 'tarefa-3-reunir-generais',
      ordem: 3,
      descricao: '🪖 Reúna os Generais',
      tipo: 'conversar',
      objetivo: 'Conspirar com altos oficiais',
      local: 'Clube Militar',
      npcsEnvolvidos: ['General Góes Monteiro', 'General Dutra'],
      itensNecessarios: [],
      itensRecebidos: ['Apoio militar'],
      dialogos: [
        { personagem: 'Você (General)', fala: 'Vargas precisa renunciar!' },
        { personagem: 'Góes Monteiro', fala: 'Concordo! Lutamos pela democracia!' },
        { personagem: 'Dutra', fala: 'Vamos dar um ultimato!' }
      ],
      concluida: false
    },
    {
      id: 'tarefa-4-ultimato',
      ordem: 4,
      descricao: '⚠️ Dê Ultimato a Vargas',
      tipo: 'conversar',
      objetivo: 'Exigir renúncia',
      local: 'Palácio do Catete (29/10/1945)',
      npcsEnvolvidos: ['Getúlio Vargas'],
      itensNecessarios: ['Tanques cercando palácio'],
      itensRecebidos: ['Renúncia de Vargas'],
      dialogos: [
        { personagem: 'Você (General)', fala: 'Presidente, os militares exigem sua saída!' },
        { personagem: 'Vargas', fala: '(calmo) Me depõem?' },
        { personagem: 'Você (General)', fala: 'Sim! Para bem da nação!' },
        { personagem: 'Vargas', fala: '(sorrindo) Está bem. Saio pacificamente.' }
      ],
      concluida: false
    },
    {
      id: 'tarefa-5-transicao',
      ordem: 5,
      descricao: '🏛️ Organize Transição',
      tipo: 'conversar',
      objetivo: 'Passar poder ao STF',
      local: 'Palácio',
      npcsEnvolvidos: ['José Linhares (Presidente do STF)'],
      itensNecessarios: [],
      itensRecebidos: ['Governo provisório democrático'],
      dialogos: [
        { personagem: 'José Linhares', fala: 'Assumo provisoriamente.' },
        { personagem: 'Você (General)', fala: 'Convoque eleições!' }
      ],
      concluida: false
    },
    {
      id: 'tarefa-6-eleicoes',
      ordem: 6,
      descricao: '🗳️ Convoque Eleições!',
      tipo: 'conversar',
      objetivo: 'Redemocratizar o Brasil',
      local: 'Tribunal Eleitoral',
      npcsEnvolvidos: ['Candidatos', 'Povo'],
      itensNecessarios: [],
      itensRecebidos: ['Democracia restaurada'],
      dialogos: [
        { personagem: 'José Linhares', fala: 'Eleições marcadas para 2/12/1945!' },
        { personagem: 'Povo', fala: 'VIVA A DEMOCRACIA!' },
        { personagem: 'Narrador', fala: 'Dutra (ex-ministro de Vargas) vence!' }
      ],
      concluida: false
    }
  ],
  conclusao: `
    🏛️ FIM DO ESTADO NOVO!
    
    29 de Outubro de 1945
    
    ✅ Vargas deposto (pacificamente)
    ✅ Ditadura acaba
    ✅ Democracia restaurada
    ✅ Eleições convocadas
    ✅ Nova Constituição (1946)
    
    Era Vargas: 1930-1945 (15 anos)
    
    Mas Vargas volta em 1951... ELEITO! 
  `,
  aprendizado: [
    'Queda do Estado Novo',
    'Fim da Era Vargas',
    'Redemocratização de 1945',
    'Papel dos militares',
    'Transição democrática'
  ],
  recompensaXP: 2000,
  recompensaMoedas: 1000,
  conquistaEspecial: '🏆 Redemocratizador',
  concluida: false,
  desbloqueada: false
};

export const missoesEraVargasParte2: MissaoImersiva[] = [
  missao14CLT,
  missao15FEB,
  missao16QuedaVargas1945
];
