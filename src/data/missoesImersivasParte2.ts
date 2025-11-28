/**
 * 🎭 MISSÕES IMERSIVAS - PARTE 2
 * 
 * Mais personagens históricos para o aluno viver!
 */

import { MissaoImersiva } from './missoesImersivas';

// ========================================
// MISSÃO 3: VISTA A CAMISA DE TIRADENTES
// ========================================

export const missao3VistaACamisaDeTiradentes: MissaoImersiva = {
  id: 'imersiva-03-tiradentes',
  numero: 3,
  titulo: '⚖️ Vista a Camisa de Tiradentes!',
  epocaHistorica: '1789 - Inconfidência Mineira',
  personagemPrincipal: 'Tiradentes (Joaquim José da Silva Xavier)',
  avatarTransformacao: {
    nome: 'Tiradentes',
    emoji: '⚖️',
    descricao: 'Alferes e dentista, líder da Inconfidência Mineira',
    roupa: 'Uniforme de Alferes (militar)',
    acessorios: ['Ferramentas de dentista', 'Bandeira da Inconfidência', 'Manifesto revolucionário']
  },
  introducao: `
    🎭 D. JOÃO VI CHAMA VOCÊ:
    
    "Aluno(a)! Agora você vai viver um momento de REVOLTA!
    
    Vista a camisa de Tiradentes e LUTE pela independência de Minas Gerais!
    
    Você vai conspirar contra Portugal, recrutar aliados, planejar a revolução 
    e enfrentar as consequências!
    
    ATENÇÃO: Esta missão tem final trágico, mas heroico!"
    
    🔄 TRANSFORMAÇÃO ATIVADA!
    Você agora é TIRADENTES! ⚖️
  `,
  contextoHistorico: `
    📖 CONTEXTO HISTÓRICO:
    
    Ano: 1789
    Local: Ouro Preto, Minas Gerais
    Problema: Impostos abusivos sobre ouro (derrama)
    Objetivo: Libertar Minas do domínio português
    Inspiração: Revolução Americana (1776) e Iluminismo
  `,
  npcQueOrdena: 'D. João VI',
  tarefas: [
    {
      id: 'tarefa-1-reunir-conspiradores',
      ordem: 1,
      descricao: '🤝 Recrute os Inconfidentes',
      tipo: 'conversar',
      objetivo: 'Convencer intelectuais e ricos a se juntarem',
      local: 'Casa de Tomás Antônio Gonzaga, Ouro Preto',
      npcsEnvolvidos: ['Tomás Antônio Gonzaga', 'Cláudio Manuel da Costa', 'Alvarenga Peixoto'],
      itensNecessarios: [],
      itensRecebidos: ['Aliados (12)', 'Manifesto de independência'],
      minigame: 'convencer-aliados',
      dialogos: [
        {
          personagem: 'Você (Tiradentes)',
          fala: 'Gonzaga! Não aguento mais esses impostos! A derrama vai nos arruinar!'
        },
        {
          personagem: 'Tomás Antônio Gonzaga',
          fala: 'Concordo, Tiradentes! Mas o que fazer?'
        },
        {
          personagem: 'Você (Tiradentes)',
          fala: 'REVOLUÇÃO! Como fizeram os americanos em 1776!'
        },
        {
          personagem: 'Cláudio Manuel da Costa',
          fala: 'É perigoso... mas eu apoio! Minas deve ser livre!'
        },
        {
          personagem: 'Alvarenga Peixoto',
          fala: 'Conto com vocês! Vamos fazer uma república!'
        }
      ],
      concluida: false
    },
    {
      id: 'tarefa-2-planejar-revolucao',
      ordem: 2,
      descricao: '📋 Planeje a Revolução',
      tipo: 'escrever',
      objetivo: 'Criar plano detalhado da revolta',
      local: 'Reunião secreta em casa de inconfidente',
      npcsEnvolvidos: ['Inconfidentes'],
      itensNecessarios: ['Papel', 'Pena', 'Mapa de Ouro Preto'],
      itensRecebidos: ['Plano da revolução', 'Bandeira de Minas Livre'],
      minigame: 'planejar-estrategia',
      dialogos: [
        {
          personagem: 'Gonzaga',
          fala: 'Quando atacaremos?'
        },
        {
          personagem: 'Você (Tiradentes)',
          fala: 'No dia da derrama! Quando o governador vier cobrar!'
        },
        {
          personagem: 'Alvarenga',
          fala: 'E depois? Que governo teremos?'
        },
        {
          personagem: 'Você (Tiradentes)',
          fala: 'REPÚBLICA! Com capital em São João del-Rei! Universidade em Vila Rica!'
        },
        {
          personagem: 'Cláudio',
          fala: 'E a bandeira? Precisamos de um símbolo!'
        },
        {
          personagem: 'Você (Tiradentes)',
          fala: 'Triângulo com a frase: LIBERTAS QUAE SERA TAMEN (Liberdade ainda que tardia)!'
        }
      ],
      concluida: false
    },
    {
      id: 'tarefa-3-espalhar-ideias',
      ordem: 3,
      descricao: '📢 Espalhe as Ideias Revolucionárias',
      tipo: 'conversar',
      objetivo: 'Convencer o povo a apoiar a revolta',
      local: 'Ruas de Ouro Preto e Vila Rica',
      npcsEnvolvidos: ['Mineiros', 'Comerciantes', 'Escravos'],
      itensNecessarios: [],
      itensRecebidos: ['Apoio popular (200 pessoas)'],
      minigame: 'discurso-publico',
      dialogos: [
        {
          personagem: 'Você (Tiradentes)',
          fala: '(na praça) MINEIROS! Basta de impostos! Basta de exploração!'
        },
        {
          personagem: 'Mineiro 1',
          fala: 'É verdade! A derrama vai tomar tudo que temos!'
        },
        {
          personagem: 'Você (Tiradentes)',
          fala: 'Vamos nos libertar de Portugal! Seremos livres!'
        },
        {
          personagem: 'Comerciante',
          fala: 'Apoio! Não aguento mais pagar quintos do ouro!'
        },
        {
          personagem: 'Escravo',
          fala: 'E nós? Seremos libertos também?'
        },
        {
          personagem: 'Você (Tiradentes)',
          fala: 'Sim! Na república, haverá liberdade para todos!'
        }
      ],
      concluida: false
    },
    {
      id: 'tarefa-4-traicao',
      ordem: 4,
      descricao: '😱 Descubra a Traição',
      tipo: 'conversar',
      objetivo: 'Descobrir que Joaquim Silvério delatou tudo',
      local: 'Casa de Tiradentes',
      npcsEnvolvidos: ['Mensageiro', 'Joaquim Silvério dos Reis (traidor)'],
      itensNecessarios: [],
      itensRecebidos: ['Notícia terrível'],
      minigame: 'revelar-traicao',
      dialogos: [
        {
          personagem: 'Mensageiro',
          fala: '(ofegante) Tiradentes! Fomos traídos!'
        },
        {
          personagem: 'Você (Tiradentes)',
          fala: 'O quê?! Por quem?!'
        },
        {
          personagem: 'Mensageiro',
          fala: 'Joaquim Silvério! Delatou tudo ao governador para perdão de dívidas!'
        },
        {
          personagem: 'Você (Tiradentes)',
          fala: '(furioso) TRAIDOR! Ele vendeu nossa liberdade por dinheiro!'
        },
        {
          personagem: 'Mensageiro',
          fala: 'Soldados portugueses vêm prender todos!'
        }
      ],
      concluida: false
    },
    {
      id: 'tarefa-5-prisao',
      ordem: 5,
      descricao: '⛓️ Seja Preso e Julgado',
      tipo: 'conversar',
      objetivo: 'Enfrentar a prisão e assumir culpa sozinho',
      local: 'Cadeia do Rio de Janeiro',
      npcsEnvolvidos: ['Juiz português', 'Outros inconfidentes'],
      itensNecessarios: [],
      itensRecebidos: ['3 anos na prisão'],
      minigame: 'julgamento',
      dialogos: [
        {
          personagem: 'Soldado',
          fala: '(prendendo) Joaquim José da Silva Xavier, está preso!'
        },
        {
          personagem: 'Você (Tiradentes)',
          fala: 'Podem me prender! Mas a ideia de liberdade não se prende!'
        },
        {
          personagem: 'Juiz',
          fala: 'Quem mais conspirou com você?'
        },
        {
          personagem: 'Você (Tiradentes)',
          fala: 'EU SOZINHO! Eu fui o líder! Libertem os outros!'
        },
        {
          personagem: 'Outro inconfidente',
          fala: '(sussurrando) Tiradentes está protegendo a gente...'
        },
        {
          personagem: 'Juiz',
          fala: 'Você é condenado à MORTE por traição à Coroa!'
        }
      ],
      concluida: false
    },
    {
      id: 'tarefa-6-enforcamento',
      ordem: 6,
      descricao: '🕊️ Enfrente o Martírio com Coragem',
      tipo: 'conversar',
      objetivo: 'Ser executado como mártir da independência',
      local: 'Praça pública no Rio de Janeiro (21/04/1792)',
      npcsEnvolvidos: ['Carrasco', 'Povo brasileiro'],
      itensNecessarios: [],
      itensRecebidos: ['Imortalidade histórica'],
      minigame: 'martirio',
      dialogos: [
        {
          personagem: 'Carrasco',
          fala: 'Suas últimas palavras?'
        },
        {
          personagem: 'Você (Tiradentes)',
          fala: 'MORRO PELA LIBERDADE! Um dia o Brasil será LIVRE!'
        },
        {
          personagem: 'Povo',
          fala: '(chorando) Herói! Tiradentes é herói!'
        },
        {
          personagem: 'Narrador',
          fala: 'Tiradentes foi enforcado e esquartejado. Mas sua coragem inspirou gerações...'
        },
        {
          personagem: 'Narrador',
          fala: '30 anos depois, em 1822, o Brasil finalmente conquistou a INDEPENDÊNCIA!'
        }
      ],
      concluida: false
    }
  ],
  conclusao: `
    😢🏆 MISSÃO CONCLUÍDA COM HONRA
    
    Tiradentes morreu, mas sua luta NÃO foi em vão!
    
    ✅ Organizou a Inconfidência Mineira
    ✅ Lutou contra impostos abusivos
    ✅ Inspirou o povo brasileiro
    ✅ Assumiu culpa sozinho (heroísmo)
    ✅ Morreu pela liberdade
    ✅ Tornou-se MÁRTIR da independência
    
    Em 1822, o Brasil se tornou independente!
    Tiradentes é herói nacional até hoje! 🇧🇷
    
    21 de abril = Feriado Nacional (Dia de Tiradentes)
    
    D. Pedro I: "Você foi um herói! Obrigado, Tiradentes!"
  `,
  aprendizado: [
    'Causas da Inconfidência Mineira',
    'O que era a derrama',
    'Ideais iluministas',
    'Coragem de Tiradentes',
    'Significado de martírio',
    'Importância histórica da revolta'
  ],
  recompensaXP: 2000,
  recompensaMoedas: 1000,
  conquistaEspecial: '🏆 Mártir da Liberdade',
  concluida: false,
  desbloqueada: false
};

// ========================================
// MISSÃO 4: VISTA A CAMISA DE D. PEDRO I
// ========================================

export const missao4VistaACamisaDePedroI: MissaoImersiva = {
  id: 'imersiva-04-pedro-i',
  numero: 4,
  titulo: '🇧🇷 Vista a Camisa de D. Pedro I!',
  epocaHistorica: '1822 - Independência do Brasil',
  personagemPrincipal: 'D. Pedro I',
  avatarTransformacao: {
    nome: 'D. Pedro I',
    emoji: '🇧🇷',
    descricao: 'Príncipe regente que proclamou a independência',
    roupa: 'Uniforme imperial brasileiro',
    acessorios: ['Espada imperial', 'Carta de José Bonifácio', 'Cavalo']
  },
  introducao: `
    🎭 TIRADENTES CHAMA VOCÊ:
    
    "Meu sacrifício não foi em vão! Agora é sua vez!
    
    Vista a camisa de D. Pedro I e PROCLAME A INDEPENDÊNCIA!
    
    Você vai enfrentar seu pai (D. João VI), resistir a Portugal 
    e gritar INDEPENDÊNCIA OU MORTE!
    
    Faça o Brasil se tornar LIVRE!"
    
    🔄 TRANSFORMAÇÃO ATIVADA!
    Você agora é D. PEDRO I! 🇧🇷
  `,
  contextoHistorico: `
    📖 CONTEXTO HISTÓRICO:
    
    Ano: 1822
    Situação: Portugal quer que Brasil volte a ser colônia
    Pressão: Cortes portuguesas querem D. Pedro de volta
    Dilema: Obedecer Portugal ou libertar o Brasil?
    Apoio: José Bonifácio e Leopoldina
  `,
  npcQueOrdena: 'Tiradentes',
  tarefas: [
    {
      id: 'tarefa-1-dia-do-fico',
      ordem: 1,
      descricao: '✊ Declare "Eu Fico!"',
      tipo: 'conversar',
      objetivo: 'Recusar ordem de voltar a Portugal',
      local: 'Rio de Janeiro',
      npcsEnvolvidos: ['José Bonifácio', 'Princesa Leopoldina', 'Povo brasileiro'],
      itensNecessarios: ['Carta das Cortes Portuguesas'],
      itensRecebidos: ['Apoio popular massivo'],
      minigame: 'discurso-fico',
      dialogos: [
        {
          personagem: 'Mensageiro',
          fala: 'Príncipe! Portugal ordena seu retorno imediato!'
        },
        {
          personagem: 'José Bonifácio',
          fala: 'Pedro! Se voltar, o Brasil volta a ser colônia!'
        },
        {
          personagem: 'Princesa Leopoldina',
          fala: 'Meu amor, o povo brasileiro precisa de você aqui!'
        },
        {
          personagem: 'Povo',
          fala: '(gritando) FICA, PEDRO! FICA!'
        },
        {
          personagem: 'Você (D. Pedro)',
          fala: '(emocionado) Como é para o bem de todos e felicidade geral da Nação... diga ao povo que EU FICO!'
        },
        {
          personagem: 'Povo',
          fala: '(explodindo em alegria) VIVAAAAA! DIA DO FICO!'
        }
      ],
      concluida: false
    },
    {
      id: 'tarefa-2-viajar-sao-paulo',
      ordem: 2,
      descricao: '🐴 Cavalgue até São Paulo',
      tipo: 'navegar',
      objetivo: 'Fazer viagem política para SP',
      local: 'Estrada Rio - São Paulo',
      npcsEnvolvidos: ['Guarda pessoal', 'Mensageiro'],
      itensNecessarios: ['Cavalo', 'Provisões'],
      itensRecebidos: [],
      minigame: 'cavalgar',
      dialogos: [
        {
          personagem: 'Você (D. Pedro)',
          fala: 'Vamos a São Paulo acalmar os ânimos políticos!'
        },
        {
          personagem: 'Guarda',
          fala: 'Príncipe, a viagem é longa. Dias de cavalgada!'
        },
        {
          personagem: 'Você (D. Pedro)',
          fala: 'Não importa! O Brasil precisa de união!'
        }
      ],
      concluida: false
    },
    {
      id: 'tarefa-3-receber-cartas',
      ordem: 3,
      descricao: '📨 Receba as Cartas Decisivas',
      tipo: 'conversar',
      objetivo: 'Ler mensagens de Leopoldina e José Bonifácio',
      local: 'Às margens do Rio Ipiranga',
      npcsEnvolvidos: ['Mensageiro urgente'],
      itensNecessarios: [],
      itensRecebidos: ['Carta de Leopoldina', 'Carta de José Bonifácio'],
      minigame: 'ler-cartas',
      dialogos: [
        {
          personagem: 'Mensageiro',
          fala: '(correndo) PRÍNCIPE! Cartas urgentes do Rio!'
        },
        {
          personagem: 'Você (D. Pedro)',
          fala: '(abrindo) O que diz minha esposa?'
        },
        {
          personagem: 'Narrador',
          fala: 'Carta de Leopoldina: "Pedro! Portugal quer nos humilhar! Hora de decidir! É independência ou morte!"'
        },
        {
          personagem: 'Você (D. Pedro)',
          fala: '(abrindo segunda carta) E José Bonifácio?'
        },
        {
          personagem: 'Narrador',
          fala: 'José Bonifácio: "Príncipe, não há mais volta! Declare a independência AGORA!"'
        },
        {
          personagem: 'Você (D. Pedro)',
          fala: '(rasgando insígnias portuguesas) BASTA! Não há mais tempo a perder!'
        }
      ],
      concluida: false
    },
    {
      id: 'tarefa-4-grito-ipiranga',
      ordem: 4,
      descricao: '🗣️ DÊ O GRITO DO IPIRANGA!',
      tipo: 'conversar',
      objetivo: 'Proclamar a independência do Brasil!',
      local: 'Às margens do Rio Ipiranga, SP (7 de setembro, 1822)',
      npcsEnvolvidos: ['Guarda Imperial', 'Testemunhas'],
      itensNecessarios: ['Espada'],
      itensRecebidos: ['Brasil independente!'],
      minigame: 'grito-independencia',
      dialogos: [
        {
          personagem: 'Você (D. Pedro)',
          fala: '(erguendo espada) COMPANHEIROS! Chegou a hora!'
        },
        {
          personagem: 'Guarda',
          fala: 'Príncipe! O que faremos?'
        },
        {
          personagem: 'Você (D. Pedro)',
          fala: '(aos gritos) INDEPENDÊNCIA OU MORTE!'
        },
        {
          personagem: 'Todos',
          fala: 'VIVA O BRASIL INDEPENDENTE! VIVA D. PEDRO!'
        },
        {
          personagem: 'Você (D. Pedro)',
          fala: 'Laços fora! Brasileiros, nosso lema desde hoje: INDEPENDÊNCIA OU MORTE!'
        },
        {
          personagem: 'Narrador',
          fala: '🇧🇷 7 DE SETEMBRO DE 1822 - O BRASIL NASCE COMO NAÇÃO LIVRE!'
        }
      ],
      concluida: false
    },
    {
      id: 'tarefa-5-coroacao',
      ordem: 5,
      descricao: '👑 Seja Coroado Imperador',
      tipo: 'conversar',
      objetivo: 'Tornar-se o 1º Imperador do Brasil',
      local: 'Rio de Janeiro (1º de dezembro, 1822)',
      npcsEnvolvidos: ['Arcebispo', 'Povo', 'Nobreza'],
      itensNecessarios: ['Coroa imperial', 'Cetro', 'Manto'],
      itensRecebidos: ['Título: Imperador D. Pedro I'],
      minigame: 'coroacao',
      dialogos: [
        {
          personagem: 'Arcebispo',
          fala: 'Pedro de Alcântara, aceita ser coroado Imperador?'
        },
        {
          personagem: 'Você (D. Pedro)',
          fala: 'ACEITO! Por Deus e pela Nação!'
        },
        {
          personagem: 'Arcebispo',
          fala: '(colocando coroa) Eu vos coroo D. Pedro I, Imperador do Brasil!'
        },
        {
          personagem: 'Povo',
          fala: 'VIVA O IMPERADOR! VIVA O BRASIL!'
        },
        {
          personagem: 'Você (D. Pedro I)',
          fala: 'Juro defender a pátria, a constituição e o povo brasileiro!'
        }
      ],
      concluida: false
    },
    {
      id: 'tarefa-6-organizar-imperio',
      ordem: 6,
      descricao: '⚖️ Organize o Império',
      tipo: 'escrever',
      objetivo: 'Criar estrutura do novo país',
      local: 'Palácio Imperial',
      npcsEnvolvidos: ['José Bonifácio', 'Ministros'],
      itensNecessarios: [],
      itensRecebidos: ['Constituição de 1824', 'Ministérios', 'Bandeira imperial'],
      minigame: 'organizar-governo',
      dialogos: [
        {
          personagem: 'José Bonifácio',
          fala: 'Majestade, precisamos de leis, ministérios, organização!'
        },
        {
          personagem: 'Você (D. Pedro I)',
          fala: 'Vamos criar a Constituição! Dividir em províncias!'
        },
        {
          personagem: 'Ministro',
          fala: 'E a bandeira? Precisamos de símbolos nacionais!'
        },
        {
          personagem: 'Você (D. Pedro I)',
          fala: 'Verde e amarelo! Com o Cruzeiro do Sul! Ordem e Progresso!'
        }
      ],
      concluida: false
    }
  ],
  conclusao: `
    🎉🇧🇷 PARABÉNS, D. PEDRO I!
    
    VOCÊ LIBERTOU O BRASIL!
    
    ✅ Disse "EU FICO" (9 de janeiro, 1822)
    ✅ Proclamou "INDEPENDÊNCIA OU MORTE!" (7 de setembro, 1822)
    ✅ Tornou-se 1º Imperador do Brasil
    ✅ Criou Constituição de 1824
    ✅ Organizou o novo país
    ✅ FEZ O BRASIL SER LIVRE!
    
    O Brasil agora é uma NAÇÃO INDEPENDENTE! 🇧🇷
    
    Tiradentes: "OBRIGADO, PEDRO! Você realizou meu sonho!"
  `,
  aprendizado: [
    'Dia do Fico (9 de janeiro)',
    'Grito do Ipiranga (7 de setembro)',
    'Papel de José Bonifácio e Leopoldina',
    'Como o Brasil ficou independente',
    'Diferença entre colônia e império',
    'Significado da data 7 de setembro'
  ],
  recompensaXP: 3000,
  recompensaMoedas: 1500,
  conquistaEspecial: '🏆 Libertador do Brasil',
  concluida: false,
  desbloqueada: false
};

export const missoesImersivasParte2: MissaoImersiva[] = [
  missao3VistaACamisaDeTiradentes,
  missao4VistaACamisaDePedroI
];
