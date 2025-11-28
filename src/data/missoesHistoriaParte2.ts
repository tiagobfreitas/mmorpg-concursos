/**
 * 📜 MISSÕES DE HISTÓRIA DO BRASIL - PARTE 2
 * 
 * Missões 8 em diante
 */

import { MissaoHistoria } from './missoesHistoria';

export const missoesHistoriaParte2: MissaoHistoria[] = [
  // MISSÃO 8: Invasão Holandesa
  {
    id: 'missao-holanda',
    numero: 8,
    titulo: '⚔️ A Invasão Holandesa',
    descricao: 'Entre 1630 e 1654, a Holanda invadiu o Nordeste brasileiro, especialmente Pernambuco, buscando controlar a produção de açúcar. Maurício de Nassau governou a região.',
    eventoId: 'invasao-holandesa',
    npcResponsavel: 'Maurício de Nassau',
    recompensaXP: 350,
    recompensaMoedas: 175,
    concluida: false,
    desbloqueada: false,
    questoes: [
      {
        id: 'hol-1',
        pergunta: 'Por quanto tempo durou a invasão holandesa?',
        opcoes: ['10 anos', '24 anos', '30 anos', '50 anos'],
        respostaCorreta: 1,
        explicacao: 'A invasão holandesa durou 24 anos, de 1630 até 1654.',
        dica: 'Mais de 20 anos',
        nivel: 'médio'
      },
      {
        id: 'hol-2',
        pergunta: 'Qual região foi mais afetada?',
        opcoes: ['São Paulo', 'Rio de Janeiro', 'Bahia e Pernambuco', 'Minas Gerais'],
        respostaCorreta: 2,
        explicacao: 'O Nordeste, principalmente Pernambuco e Bahia, foi a região mais afetada.',
        dica: 'Região do Nordeste',
        nivel: 'fácil'
      },
      {
        id: 'hol-3',
        pergunta: 'Quem governou o Brasil-Holandês?',
        opcoes: ['João Fernandes', 'Maurício de Nassau', 'Felipe Camarão', 'Henrique Dias'],
        respostaCorreta: 1,
        explicacao: 'O conde Maurício de Nassau governou o Brasil-Holandês de 1637 a 1644.',
        dica: 'Nome alemão "Nassau"',
        nivel: 'médio'
      },
      {
        id: 'hol-4',
        pergunta: 'Por que os holandeses invadiram?',
        opcoes: [
          'Queriam ouro',
          'Controlar o açúcar',
          'Descobrir o Brasil',
          'Fugir da guerra'
        ],
        respostaCorreta: 1,
        explicacao: 'Os holandeses queriam controlar a lucrativa produção e comércio de açúcar.',
        dica: 'Produto muito valioso na época',
        nivel: 'médio'
      },
      {
        id: 'hol-5',
        pergunta: 'Como terminou a invasão?',
        opcoes: [
          'Holandeses venceram',
          'Acordo de paz',
          'Portugueses expulsaram os holandeses',
          'Inglaterra ajudou'
        ],
        respostaCorreta: 2,
        explicacao: 'Após batalhas (Insurreição Pernambucana), os portugueses expulsaram os holandeses em 1654.',
        dica: 'Os invasores foram derrotados',
        nivel: 'médio'
      }
    ]
  },

  // MISSÃO 9: Ciclo do Ouro
  {
    id: 'missao-ouro',
    numero: 9,
    titulo: '💰 A Descoberta do Ouro',
    descricao: 'Entre 1693-1695, bandeirantes descobriram ouro em Minas Gerais, iniciando o Ciclo do Ouro que transformou a economia e levou à fundação de cidades como Vila Rica (Ouro Preto).',
    eventoId: 'ciclo-ouro',
    npcResponsavel: 'Bandeirante',
    recompensaXP: 350,
    recompensaMoedas: 175,
    concluida: false,
    desbloqueada: false,
    questoes: [
      {
        id: 'ouro-1',
        pergunta: 'Em que década foi descoberto o ouro?',
        opcoes: ['1650', '1693-1695', '1700', '1750'],
        respostaCorreta: 1,
        explicacao: 'O ouro foi descoberto entre 1693 e 1695 por bandeirantes paulistas.',
        dica: 'Final do século XVII',
        nivel: 'médio'
      },
      {
        id: 'ouro-2',
        pergunta: 'Onde foi descoberto o ouro?',
        opcoes: ['São Paulo', 'Bahia', 'Minas Gerais', 'Rio de Janeiro'],
        respostaCorreta: 2,
        explicacao: 'O ouro foi descoberto em Minas Gerais, principalmente na região de Ouro Preto.',
        dica: 'Estado do Sudeste, nome sugere mineração',
        nivel: 'fácil'
      },
      {
        id: 'ouro-3',
        pergunta: 'Quem descobriu o ouro?',
        opcoes: ['Jesuítas', 'Bandeirantes', 'Holandeses', 'Governadores'],
        respostaCorreta: 1,
        explicacao: 'Os bandeirantes paulistas descobriram o ouro durante expedições ao interior.',
        dica: 'Exploradores de São Paulo',
        nivel: 'fácil'
      },
      {
        id: 'ouro-4',
        pergunta: 'Qual cidade ficou famosa pelo ouro?',
        opcoes: ['Salvador', 'Rio de Janeiro', 'Vila Rica (Ouro Preto)', 'São Paulo'],
        respostaCorreta: 2,
        explicacao: 'Vila Rica, atual Ouro Preto, tornou-se a cidade mais rica e importante da época.',
        dica: 'Nome sugere riqueza',
        nivel: 'médio'
      },
      {
        id: 'ouro-5',
        pergunta: 'O que aconteceu com a economia?',
        opcoes: [
          'Nada mudou',
          'Deslocou-se do Nordeste para Sudeste',
          'Brasil ficou pobre',
          'Acabou o açúcar'
        ],
        respostaCorreta: 1,
        explicacao: 'A economia deslocou-se do Nordeste (açúcar) para o Sudeste (ouro), alterando o eixo econômico.',
        dica: 'Mudança de região',
        nivel: 'difícil'
      }
    ]
  },

  // MISSÃO 10: Inconfidência Mineira + Conjuração Baiana + Família Real
  {
    id: 'missao-revoltas-1789-1808',
    numero: 10,
    titulo: '⚖️ Revoltas e Chegada da Família Real',
    descricao: 'Entre 1789-1808: Inconfidência Mineira (1789), Tiradentes executado (1792), Conjuração Baiana (1798), e Família Real chega ao Brasil fugindo de Napoleão (1808).',
    eventoId: 'inconfidencia-mineira',
    npcResponsavel: 'Tiradentes',
    recompensaXP: 400,
    recompensaMoedas: 200,
    concluida: false,
    desbloqueada: false,
    questoes: [
      {
        id: 'rev-1',
        pergunta: 'Em que ano foi a Inconfidência Mineira?',
        opcoes: ['1789', '1792', '1798', '1808'],
        respostaCorreta: 0,
        explicacao: 'A Inconfidência Mineira ocorreu em 1789 em Ouro Preto, Minas Gerais.',
        dica: 'Ano da Revolução Francesa',
        nivel: 'médio'
      },
      {
        id: 'rev-2',
        pergunta: 'Quem foi o mártir da Inconfidência?',
        opcoes: ['Tomás Antônio Gonzaga', 'Tiradentes', 'Cláudio Manuel', 'Alvarenga Peixoto'],
        respostaCorreta: 1,
        explicacao: 'Tiradentes (Joaquim José da Silva Xavier) foi enforcado e esquartejado em 1792.',
        dica: 'Tinha profissão de dentista',
        nivel: 'fácil'
      },
      {
        id: 'rev-3',
        pergunta: 'O que era a "derrama"?',
        opcoes: [
          'Uma festa',
          'Cobrança forçada de impostos atrasados',
          'Um rio',
          'Uma dança'
        ],
        respostaCorreta: 1,
        explicacao: 'A derrama era a cobrança violenta de impostos atrasados sobre o ouro, causando revolta.',
        dica: 'Imposto abusivo',
        nivel: 'difícil'
      },
      {
        id: 'rev-4',
        pergunta: 'A Conjuração Baiana foi em que ano?',
        opcoes: ['1789', '1792', '1798', '1808'],
        respostaCorreta: 2,
        explicacao: 'A Conjuração Baiana (Revolta dos Alfaiates) ocorreu em 1798 em Salvador.',
        dica: 'Final do século XVIII',
        nivel: 'médio'
      },
      {
        id: 'rev-5',
        pergunta: 'Por que a Família Real veio ao Brasil?',
        opcoes: [
          'Férias',
          'Fugir de Napoleão Bonaparte',
          'Conhecer o país',
          'Procurar ouro'
        ],
        respostaCorreta: 1,
        explicacao: 'A Família Real fugiu das invasões napoleônicas na Europa, chegando ao Brasil em 1808.',
        dica: 'Fugindo de guerra',
        nivel: 'fácil'
      }
    ]
  },

  // MISSÃO 11: Reino Unido
  {
    id: 'missao-reino-unido',
    numero: 11,
    titulo: '🏰 Reino Unido de Portugal e Brasil',
    descricao: 'Em 1815, D. João VI elevou o Brasil à categoria de Reino Unido de Portugal, Brasil e Algarves, deixando de ser colônia.',
    eventoId: 'reino-unido',
    npcResponsavel: 'D. João VI',
    recompensaXP: 350,
    recompensaMoedas: 175,
    concluida: false,
    desbloqueada: false,
    questoes: [
      {
        id: 'reino-1',
        pergunta: 'Em que ano o Brasil virou Reino Unido?',
        opcoes: ['1808', '1815', '1822', '1824'],
        respostaCorreta: 1,
        explicacao: 'Em 1815, o Brasil foi elevado a Reino Unido de Portugal, Brasil e Algarves.',
        dica: 'Entre chegada da Família Real e Independência',
        nivel: 'médio'
      },
      {
        id: 'reino-2',
        pergunta: 'O que significou virar Reino Unido?',
        opcoes: [
          'Virou colônia',
          'Deixou de ser colônia',
          'Foi invadido',
          'Virou república'
        ],
        respostaCorreta: 1,
        explicacao: 'O Brasil deixou de ser colônia e passou a ter status igual ao de Portugal.',
        dica: 'Mudança positiva de status',
        nivel: 'médio'
      },
      {
        id: 'reino-3',
        pergunta: 'Quem fez essa elevação?',
        opcoes: ['D. Pedro I', 'D. João VI', 'Napoleão', 'Tiradentes'],
        respostaCorreta: 1,
        explicacao: 'D. João VI (ainda príncipe regente) elevou o Brasil a Reino Unido.',
        dica: 'Rei que veio em 1808',
        nivel: 'fácil'
      },
      {
        id: 'reino-4',
        pergunta: 'Qual era o nome completo?',
        opcoes: [
          'Reino do Brasil',
          'Reino Unido de Portugal e Brasil',
          'Reino Unido de Portugal, Brasil e Algarves',
          'Império do Brasil'
        ],
        respostaCorreta: 2,
        explicacao: 'O nome completo era "Reino Unido de Portugal, Brasil e Algarves".',
        dica: 'Tinha três partes no nome',
        nivel: 'difícil'
      },
      {
        id: 'reino-5',
        pergunta: 'Onde ficava a capital do Reino Unido?',
        opcoes: ['Lisboa', 'Rio de Janeiro', 'Salvador', 'Porto'],
        respostaCorreta: 1,
        explicacao: 'A capital do Reino Unido ficou no Rio de Janeiro, não mais em Lisboa.',
        dica: 'Cidade brasileira',
        nivel: 'médio'
      }
    ]
  },

  // MISSÃO 12: Independência
  {
    id: 'missao-independencia',
    numero: 12,
    titulo: '🇧🇷 Independência ou Morte!',
    descricao: 'Em 7 de setembro de 1822, D. Pedro I proclamou a Independência do Brasil às margens do Rio Ipiranga em São Paulo, rompendo com Portugal.',
    eventoId: 'independencia',
    npcResponsavel: 'D. Pedro I',
    recompensaXP: 500,
    recompensaMoedas: 250,
    concluida: false,
    desbloqueada: false,
    questoes: [
      {
        id: 'ind-1',
        pergunta: 'Em que dia foi a Independência?',
        opcoes: ['7 de setembro de 1822', '15 de novembro de 1889', '21 de abril de 1792', '12 de outubro de 1492'],
        respostaCorreta: 0,
        explicacao: '7 de setembro de 1822 é o Dia da Independência do Brasil.',
        dica: 'Feriado nacional em setembro',
        nivel: 'fácil'
      },
      {
        id: 'ind-2',
        pergunta: 'Quem proclamou a Independência?',
        opcoes: ['D. João VI', 'D. Pedro I', 'D. Pedro II', 'José Bonifácio'],
        respostaCorreta: 1,
        explicacao: 'D. Pedro I proclamou a independência com o grito "Independência ou Morte!".',
        dica: 'Filho de D. João VI',
        nivel: 'fácil'
      },
      {
        id: 'ind-3',
        pergunta: 'Onde D. Pedro deu o grito?',
        opcoes: [
          'Rio de Janeiro',
          'Às margens do Rio Ipiranga em São Paulo',
          'Salvador',
          'Porto Seguro'
        ],
        respostaCorreta: 1,
        explicacao: 'A Independência foi proclamada às margens do Rio Ipiranga, em São Paulo.',
        dica: 'Nome de um rio em São Paulo',
        nivel: 'médio'
      },
      {
        id: 'ind-4',
        pergunta: 'Qual foi o grito de D. Pedro?',
        opcoes: [
          'Liberdade!',
          'Independência ou Morte!',
          'Viva o Brasil!',
          'Abaixo Portugal!'
        ],
        respostaCorreta: 1,
        explicacao: 'O famoso grito foi "Independência ou Morte!", simbolizando a determinação brasileira.',
        dica: 'Tem "morte" na frase',
        nivel: 'fácil'
      },
      {
        id: 'ind-5',
        pergunta: 'O que D. Pedro I se tornou?',
        opcoes: ['Presidente', 'Imperador', 'Rei', 'Governador'],
        respostaCorreta: 1,
        explicacao: 'D. Pedro I tornou-se o primeiro Imperador do Brasil.',
        dica: 'Título imperial',
        nivel: 'médio'
      }
    ]
  }
];
