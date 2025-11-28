/**
 * 📜 MISSÕES DE HISTÓRIA DO BRASIL
 * 
 * Sistema completo de missões educativas
 */

export interface QuestaoHistoria {
  id: string;
  pergunta: string;
  opcoes: string[];
  respostaCorreta: number;
  explicacao: string;
  dica: string;
  nivel: 'fácil' | 'médio' | 'difícil';
}

export interface MissaoHistoria {
  id: string;
  numero: number;
  titulo: string;
  descricao: string;
  eventoId: string;
  npcResponsavel: string;
  questoes: QuestaoHistoria[];
  recompensaXP: number;
  recompensaMoedas: number;
  concluida: boolean;
  desbloqueada: boolean;
}

// ========================================
// MISSÕES
// ========================================

export const missoesHistoria: MissaoHistoria[] = [
  // MISSÃO 1: Descobrimento
  {
    id: 'missao-descobrimento',
    numero: 1,
    titulo: '⛵ A Chegada de Cabral',
    descricao: 'Em 22 de abril de 1500, a frota portuguesa comandada por Pedro Álvares Cabral avistou o Monte Pascoal e desembarcou em Porto Seguro, Bahia.',
    eventoId: 'descobrimento',
    npcResponsavel: 'Pedro Álvares Cabral',
    recompensaXP: 200,
    recompensaMoedas: 100,
    concluida: false,
    desbloqueada: true,
    questoes: [
      {
        id: 'desc-1',
        pergunta: 'Em que ano Pedro Álvares Cabral chegou ao Brasil?',
        opcoes: ['1492', '1498', '1500', '1502'],
        respostaCorreta: 2,
        explicacao: 'Pedro Álvares Cabral chegou ao Brasil em 22 de abril de 1500, desembarcando em Porto Seguro, Bahia.',
        dica: 'Foi no início do século XVI',
        nivel: 'fácil'
      },
      {
        id: 'desc-2',
        pergunta: 'Onde Cabral desembarcou pela primeira vez?',
        opcoes: ['Rio de Janeiro', 'Porto Seguro', 'Salvador', 'São Vicente'],
        respostaCorreta: 1,
        explicacao: 'A expedição de Cabral desembarcou em Porto Seguro, no litoral baiano, próximo ao Monte Pascoal.',
        dica: 'Fica no litoral da Bahia',
        nivel: 'fácil'
      },
      {
        id: 'desc-3',
        pergunta: 'Quantas caravelas trouxe Cabral na expedição?',
        opcoes: ['3 caravelas', '13 caravelas', '20 caravelas', '30 caravelas'],
        respostaCorreta: 1,
        explicacao: 'A frota de Cabral era composta por 13 embarcações e cerca de 1.500 homens.',
        dica: 'Mais de 10, menos de 15',
        nivel: 'médio'
      },
      {
        id: 'desc-4',
        pergunta: 'Quem escreveu a carta relatando o descobrimento?',
        opcoes: ['Pedro Álvares Cabral', 'Pero Vaz de Caminha', 'Américo Vespúcio', 'Frei Henrique'],
        respostaCorreta: 1,
        explicacao: 'Pero Vaz de Caminha, escrivão da frota, escreveu a famosa carta ao rei D. Manuel I relatando o descobrimento.',
        dica: 'Era o escrivão da expedição',
        nivel: 'médio'
      },
      {
        id: 'desc-5',
        pergunta: 'Qual monte foi avistado primeiro pelos portugueses?',
        opcoes: ['Monte Cristo', 'Monte Verde', 'Monte Pascoal', 'Monte Real'],
        respostaCorreta: 2,
        explicacao: 'O Monte Pascoal foi o primeiro ponto avistado pela frota de Cabral, recebendo esse nome por estar próximo à Páscoa.',
        dica: 'Tem relação com uma data religiosa',
        nivel: 'difícil'
      }
    ]
  },

  // MISSÃO 2: Nomes do Brasil
  {
    id: 'missao-nomes',
    numero: 2,
    titulo: '🌳 Os Nomes do Brasil',
    descricao: 'O território brasileiro teve vários nomes: Ilha de Vera Cruz (1500), Terra de Santa Cruz (1501) e finalmente Brasil (1503), devido ao pau-brasil.',
    eventoId: 'nomes-brasil',
    npcResponsavel: 'Américo Vespúcio',
    recompensaXP: 200,
    recompensaMoedas: 100,
    concluida: false,
    desbloqueada: false,
    questoes: [
      {
        id: 'nomes-1',
        pergunta: 'Qual foi o PRIMEIRO nome dado ao Brasil?',
        opcoes: ['Brasil', 'Terra de Santa Cruz', 'Ilha de Vera Cruz', 'Terra Brasilis'],
        respostaCorreta: 2,
        explicacao: 'O primeiro nome foi "Ilha de Vera Cruz" em 1500, pois acreditavam ser uma ilha.',
        dica: 'Pensavam que era uma ilha',
        nivel: 'médio'
      },
      {
        id: 'nomes-2',
        pergunta: 'Por que o nome final ficou "Brasil"?',
        opcoes: ['Nome de um rio', 'Por causa do pau-brasil', 'Homenagem ao rei', 'Nome indígena'],
        respostaCorreta: 1,
        explicacao: 'O nome Brasil vem do pau-brasil, madeira avermelhada (cor de brasa) muito valiosa na Europa.',
        dica: 'Relacionado a uma árvore valiosa',
        nivel: 'fácil'
      },
      {
        id: 'nomes-3',
        pergunta: 'Quantos nomes oficiais teve o Brasil?',
        opcoes: ['2 nomes', '3 nomes', '4 nomes', '5 nomes'],
        respostaCorreta: 1,
        explicacao: 'Foram 3 nomes: Ilha de Vera Cruz, Terra de Santa Cruz e Brasil.',
        dica: 'Mais de dois, menos de quatro',
        nivel: 'fácil'
      },
      {
        id: 'nomes-4',
        pergunta: 'O pau-brasil era usado para quê?',
        opcoes: ['Construir navios', 'Tingir tecidos', 'Fazer remédios', 'Alimentação'],
        respostaCorreta: 1,
        explicacao: 'O pau-brasil era usado para extrair uma tintura vermelha utilizada para tingir tecidos nobres na Europa.',
        dica: 'Tinha a ver com roupas',
        nivel: 'médio'
      },
      {
        id: 'nomes-5',
        pergunta: 'Quem deu o nome "Terra de Santa Cruz"?',
        opcoes: ['Cabral', 'Américo Vespúcio', 'D. Manuel I', 'Caminha'],
        respostaCorreta: 2,
        explicacao: 'O rei D. Manuel I oficializou o nome "Terra de Santa Cruz" em 1501, mas não pegou.',
        dica: 'Era o rei de Portugal',
        nivel: 'difícil'
      }
    ]
  },

  // MISSÃO 3: Vila de São Vicente
  {
    id: 'missao-sao-vicente',
    numero: 3,
    titulo: '🏘️ A Primeira Vila',
    descricao: 'Em 1532, Martim Afonso de Souza fundou a Vila de São Vicente, primeira vila brasileira e marco do início oficial da colonização.',
    eventoId: 'vila-sao-vicente',
    npcResponsavel: 'Martim Afonso de Souza',
    recompensaXP: 250,
    recompensaMoedas: 125,
    concluida: false,
    desbloqueada: false,
    questoes: [
      {
        id: 'vicente-1',
        pergunta: 'Em que ano foi fundada a Vila de São Vicente?',
        opcoes: ['1530', '1532', '1534', '1540'],
        respostaCorreta: 1,
        explicacao: 'A Vila de São Vicente foi fundada em 22 de janeiro de 1532 por Martim Afonso de Souza.',
        dica: 'Início da década de 1530',
        nivel: 'médio'
      },
      {
        id: 'vicente-2',
        pergunta: 'Quem fundou a Vila de São Vicente?',
        opcoes: ['Pedro Álvares Cabral', 'Martim Afonso de Souza', 'Tomé de Souza', 'Duarte Coelho'],
        respostaCorreta: 1,
        explicacao: 'Martim Afonso de Souza chegou em 1530 com a missão de colonizar e fundou São Vicente em 1532.',
        dica: 'Nome tem "Souza"',
        nivel: 'médio'
      },
      {
        id: 'vicente-3',
        pergunta: 'O que marcou a fundação de São Vicente?',
        opcoes: ['Descobrimento do ouro', 'Início da colonização', 'Fim da escravidão', 'Independência'],
        respostaCorreta: 1,
        explicacao: 'São Vicente marcou o início oficial e sistemático da colonização portuguesa no Brasil.',
        dica: 'Foi o começo de algo',
        nivel: 'fácil'
      },
      {
        id: 'vicente-4',
        pergunta: 'Que cultura agrícola Martim Afonso trouxe?',
        opcoes: ['Café', 'Algodão', 'Cana-de-açúcar', 'Cacau'],
        respostaCorreta: 2,
        explicacao: 'Martim Afonso trouxe mudas de cana-de-açúcar da Ilha da Madeira, iniciando a economia açucareira.',
        dica: 'Produto doce muito valioso',
        nivel: 'médio'
      },
      {
        id: 'vicente-5',
        pergunta: 'Onde fica São Vicente?',
        opcoes: ['Bahia', 'Rio de Janeiro', 'São Paulo', 'Pernambuco'],
        respostaCorreta: 2,
        explicacao: 'São Vicente fica no litoral do atual estado de São Paulo, próxima a Santos.',
        dica: 'Litoral do Sudeste',
        nivel: 'fácil'
      }
    ]
  },

  // MISSÃO 4: Capitanias Hereditárias
  {
    id: 'missao-capitanias',
    numero: 4,
    titulo: '📜 As Capitanias Hereditárias',
    descricao: 'Em 1534, D. João III dividiu o Brasil em 15 capitanias doadas a nobres portugueses para colonizar sem gastar recursos da coroa.',
    eventoId: 'capitanias-hereditarias',
    npcResponsavel: 'D. João III',
    recompensaXP: 300,
    recompensaMoedas: 150,
    concluida: false,
    desbloqueada: false,
    questoes: [
      {
        id: 'cap-1',
        pergunta: 'Em que ano foram criadas as Capitanias Hereditárias?',
        opcoes: ['1530', '1532', '1534', '1548'],
        respostaCorreta: 2,
        explicacao: 'As Capitanias Hereditárias foram criadas em 1534 por D. João III.',
        dica: 'Entre 1532 e 1548',
        nivel: 'médio'
      },
      {
        id: 'cap-2',
        pergunta: 'Quantas capitanias foram criadas inicialmente?',
        opcoes: ['10 capitanias', '12 capitanias', '15 capitanias', '20 capitanias'],
        respostaCorreta: 2,
        explicacao: 'Foram criadas 15 capitanias hereditárias, distribuídas em faixas horizontais de terra.',
        dica: 'Entre 10 e 20',
        nivel: 'médio'
      },
      {
        id: 'cap-3',
        pergunta: 'Como eram chamados os donos das capitanias?',
        opcoes: ['Governadores', 'Donatários', 'Colonizadores', 'Capitães'],
        respostaCorreta: 1,
        explicacao: 'Os donos das capitanias eram chamados de donatários e recebiam a terra por doação.',
        dica: 'Relacionado a "doação"',
        nivel: 'médio'
      },
      {
        id: 'cap-4',
        pergunta: 'Quantas capitanias prosperaram?',
        opcoes: ['Todas', 'A maioria', 'Poucas (2 ou 3)', 'Nenhuma'],
        respostaCorreta: 2,
        explicacao: 'Apenas 2 ou 3 capitanias prosperaram (Pernambuco e São Vicente). A maioria fracassou.',
        dica: 'Foi um fracasso geral',
        nivel: 'difícil'
      },
      {
        id: 'cap-5',
        pergunta: 'Por que o sistema fracassou?',
        opcoes: [
          'Falta de recursos e ataques indígenas',
          'Muita chuva',
          'Não havia mar',
          'Portugal não quis mais'
        ],
        respostaCorreta: 0,
        explicacao: 'O sistema fracassou por falta de recursos dos donatários, ataques indígenas, distância de Portugal e dificuldades de defesa.',
        dica: 'Vários problemas juntos',
        nivel: 'difícil'
      }
    ]
  },

  // MISSÃO 5: Governo-Geral
  {
    id: 'missao-governo-geral',
    numero: 5,
    titulo: '👑 O Primeiro Governador',
    descricao: 'Em 1548, devido ao fracasso das capitanias, Portugal criou o Governo-Geral. Tomé de Souza foi o 1º Governador-Geral do Brasil.',
    eventoId: 'governo-geral',
    npcResponsavel: 'Tomé de Souza',
    recompensaXP: 300,
    recompensaMoedas: 150,
    concluida: false,
    desbloqueada: false,
    questoes: [
      {
        id: 'gov-1',
        pergunta: 'Em que ano foi criado o Governo-Geral?',
        opcoes: ['1534', '1540', '1548', '1550'],
        respostaCorreta: 2,
        explicacao: 'O Governo-Geral foi criado em 1548 para centralizar a administração colonial.',
        dica: 'Final da década de 1540',
        nivel: 'médio'
      },
      {
        id: 'gov-2',
        pergunta: 'Quem foi o 1º Governador-Geral do Brasil?',
        opcoes: ['Martim Afonso', 'Tomé de Souza', 'Duarte da Costa', 'Mem de Sá'],
        respostaCorreta: 1,
        explicacao: 'Tomé de Souza foi nomeado o primeiro Governador-Geral em 1548.',
        dica: 'Nome tem "Tomé"',
        nivel: 'médio'
      },
      {
        id: 'gov-3',
        pergunta: 'Por que foi criado o Governo-Geral?',
        opcoes: [
          'Para descobrir ouro',
          'Fracasso das capitanias',
          'Pedido dos índios',
          'Guerra com Espanha'
        ],
        respostaCorreta: 1,
        explicacao: 'O Governo-Geral foi criado devido ao fracasso das Capitanias Hereditárias.',
        dica: 'Algo não deu certo antes',
        nivel: 'fácil'
      },
      {
        id: 'gov-4',
        pergunta: 'O que o Governo-Geral centralizou?',
        opcoes: ['A religião', 'O poder administrativo', 'A economia', 'As guerras'],
        respostaCorreta: 1,
        explicacao: 'O Governo-Geral centralizou o poder administrativo, tirando autonomia dos donatários.',
        dica: 'Poder de governar',
        nivel: 'médio'
      },
      {
        id: 'gov-5',
        pergunta: 'Quantos Governadores-Gerais teve o Brasil?',
        opcoes: ['1 apenas', '3 principais', '10 ao todo', 'Mais de 20'],
        respostaCorreta: 1,
        explicacao: 'Houve 3 Governadores-Gerais principais: Tomé de Souza, Duarte da Costa e Mem de Sá.',
        dica: 'Poucos, menos de 5',
        nivel: 'difícil'
      }
    ]
  },

  // MISSÃO 6: Salvador - Capital
  {
    id: 'missao-salvador',
    numero: 6,
    titulo: '🏛️ A Primeira Capital',
    descricao: 'Em 1549, Tomé de Souza fundou Salvador (São Salvador da Bahia de Todos os Santos), que se tornou a primeira capital do Brasil por 214 anos.',
    eventoId: 'salvador-capital',
    npcResponsavel: 'Tomé de Souza',
    recompensaXP: 300,
    recompensaMoedas: 150,
    concluida: false,
    desbloqueada: false,
    questoes: [
      {
        id: 'sal-1',
        pergunta: 'Em que ano Salvador foi fundada?',
        opcoes: ['1548', '1549', '1550', '1554'],
        respostaCorreta: 1,
        explicacao: 'Salvador foi fundada em 29 de março de 1549 por Tomé de Souza.',
        dica: 'Um ano depois do Governo-Geral',
        nivel: 'médio'
      },
      {
        id: 'sal-2',
        pergunta: 'Qual o nome completo de Salvador na época?',
        opcoes: [
          'Vila de Salvador',
          'Salvador da Bahia',
          'São Salvador da Bahia de Todos os Santos',
          'Cidade de Salvador'
        ],
        respostaCorreta: 2,
        explicacao: 'O nome completo era "São Salvador da Bahia de Todos os Santos".',
        dica: 'Nome bem longo com "Santos"',
        nivel: 'difícil'
      },
      {
        id: 'sal-3',
        pergunta: 'Por quantos anos Salvador foi capital?',
        opcoes: ['100 anos', '150 anos', '214 anos', '300 anos'],
        respostaCorreta: 2,
        explicacao: 'Salvador foi capital de 1549 até 1763, totalizando 214 anos.',
        dica: 'Mais de 200 anos',
        nivel: 'difícil'
      },
      {
        id: 'sal-4',
        pergunta: 'Quem fundou a cidade de Salvador?',
        opcoes: ['Pedro Álvares Cabral', 'Martim Afonso', 'Tomé de Souza', 'José de Anchieta'],
        respostaCorreta: 2,
        explicacao: 'Tomé de Souza, o primeiro Governador-Geral, fundou Salvador.',
        dica: 'O mesmo do Governo-Geral',
        nivel: 'fácil'
      },
      {
        id: 'sal-5',
        pergunta: 'Onde fica Salvador?',
        opcoes: ['São Paulo', 'Rio de Janeiro', 'Bahia', 'Pernambuco'],
        respostaCorreta: 2,
        explicacao: 'Salvador é a capital do estado da Bahia.',
        dica: 'Estado do Nordeste',
        nivel: 'fácil'
      }
    ]
  },

  // MISSÃO 7: Fundação de São Paulo
  {
    id: 'missao-sao-paulo',
    numero: 7,
    titulo: '⛪ O Colégio dos Jesuítas',
    descricao: 'Em 25 de janeiro de 1554, os padres José de Anchieta e Manuel da Nóbrega fundaram o Colégio dos Jesuítas em Piratininga, dando origem à cidade de São Paulo.',
    eventoId: 'fundacao-sao-paulo',
    npcResponsavel: 'José de Anchieta',
    recompensaXP: 300,
    recompensaMoedas: 150,
    concluida: false,
    desbloqueada: false,
    questoes: [
      {
        id: 'sp-1',
        pergunta: 'Em que ano foi fundada São Paulo?',
        opcoes: ['1532', '1548', '1554', '1560'],
        respostaCorreta: 2,
        explicacao: 'São Paulo foi fundada em 25 de janeiro de 1554 pelos jesuítas.',
        dica: 'Meados da década de 1550',
        nivel: 'médio'
      },
      {
        id: 'sp-2',
        pergunta: 'Quem fundou São Paulo?',
        opcoes: [
          'Pedro Álvares Cabral',
          'José de Anchieta e Manuel da Nóbrega',
          'Tomé de Souza',
          'Martim Afonso'
        ],
        respostaCorreta: 1,
        explicacao: 'Os padres jesuítas José de Anchieta e Manuel da Nóbrega fundaram São Paulo.',
        dica: 'Dois padres jesuítas',
        nivel: 'médio'
      },
      {
        id: 'sp-3',
        pergunta: 'O que foi fundado em Piratininga?',
        opcoes: ['Uma fazenda', 'Um forte', 'Um colégio jesuíta', 'Um porto'],
        respostaCorreta: 2,
        explicacao: 'Foi fundado o Colégio dos Jesuítas para catequizar os índios.',
        dica: 'Escola religiosa',
        nivel: 'fácil'
      },
      {
        id: 'sp-4',
        pergunta: 'Qual era o objetivo dos jesuítas?',
        opcoes: [
          'Encontrar ouro',
          'Catequizar os índios',
          'Plantar café',
          'Construir navios'
        ],
        respostaCorreta: 1,
        explicacao: 'O objetivo principal era catequizar (ensinar o cristianismo) aos índios.',
        dica: 'Ensinar religião',
        nivel: 'fácil'
      },
      {
        id: 'sp-5',
        pergunta: 'Como era chamada a região antes?',
        opcoes: ['São Vicente', 'Piratininga', 'Salvador', 'Porto Seguro'],
        respostaCorreta: 1,
        explicacao: 'A região era chamada de Piratininga (planalto) pelos índios.',
        dica: 'Nome indígena',
        nivel: 'médio'
      }
    ]
  }

  // Continuarei com mais 10+ missões no próximo bloco...
];

export function obterMissaoPorId(id: string): MissaoHistoria | undefined {
  return missoesHistoria.find(m => m.id === id);
}

export function obterProximaMissao(): MissaoHistoria | null {
  return missoesHistoria.find(m => m.desbloqueada && !m.concluida) || null;
}

export function desbloquearProximaMissao() {
  const proximaBloqueada = missoesHistoria.find(m => !m.desbloqueada);
  if (proximaBloqueada) {
    proximaBloqueada.desbloqueada = true;
  }
}

export function concluirMissao(missaoId: string) {
  const missao = obterMissaoPorId(missaoId);
  if (missao) {
    missao.concluida = true;
    desbloquearProximaMissao();
  }
}

export function obterProgressoMissoes(): { total: number; concluidas: number; porcentagem: number } {
  const total = missoesHistoria.length;
  const concluidas = missoesHistoria.filter(m => m.concluida).length;
  const porcentagem = (concluidas / total) * 100;
  return { total, concluidas, porcentagem };
}
