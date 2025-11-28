/**
 * 📜 MISSÕES DE HISTÓRIA DO BRASIL - PARTE 3
 * 
 * Missões 13-20+ (Império, Revoltas, Tratados)
 */

import { MissaoHistoria } from './missoesHistoria';

export const missoesHistoriaParte3: MissaoHistoria[] = [
  // MISSÃO 13: Constituição de 1824
  {
    id: 'missao-constituicao-1824',
    numero: 13,
    titulo: '📖 A Primeira Constituição',
    descricao: 'Em 1824, D. Pedro I outorgou (impôs) a primeira Constituição brasileira, estabelecendo o Poder Moderador exclusivo do imperador.',
    eventoId: 'constituicao-1824',
    npcResponsavel: 'D. Pedro I',
    recompensaXP: 350,
    recompensaMoedas: 175,
    concluida: false,
    desbloqueada: false,
    questoes: [
      {
        id: 'const-1',
        pergunta: 'Em que ano foi a 1ª Constituição?',
        opcoes: ['1822', '1823', '1824', '1825'],
        respostaCorreta: 2,
        explicacao: 'A primeira Constituição brasileira foi outorgada em 1824.',
        dica: 'Dois anos após a Independência',
        nivel: 'médio'
      },
      {
        id: 'const-2',
        pergunta: 'O que significa "outorgada"?',
        opcoes: ['Votada pelo povo', 'Imposta pelo imperador', 'Copiada de outro país', 'Discutida no parlamento'],
        respostaCorreta: 1,
        explicacao: 'Outorgada significa imposta pelo governante, sem participação popular.',
        dica: 'Imposto de cima para baixo',
        nivel: 'médio'
      },
      {
        id: 'const-3',
        pergunta: 'Quantos poderes tinha a Constituição de 1824?',
        opcoes: ['2 poderes', '3 poderes', '4 poderes', '5 poderes'],
        respostaCorreta: 2,
        explicacao: 'Tinha 4 poderes: Executivo, Legislativo, Judiciário e Moderador (exclusivo do imperador).',
        dica: 'Mais de três',
        nivel: 'difícil'
      },
      {
        id: 'const-4',
        pergunta: 'O que era o Poder Moderador?',
        opcoes: [
          'Poder do povo',
          'Poder exclusivo do imperador',
          'Poder dos juízes',
          'Poder do parlamento'
        ],
        respostaCorreta: 1,
        explicacao: 'O Poder Moderador era exclusivo do imperador, que podia dissolver a Câmara e demitir ministros.',
        dica: 'Só o imperador tinha',
        nivel: 'médio'
      },
      {
        id: 'const-5',
        pergunta: 'Quem podia votar?',
        opcoes: ['Todos', 'Apenas ricos (voto censitário)', 'Apenas nobres', 'Ninguém'],
        respostaCorreta: 1,
        explicacao: 'Apenas homens livres e ricos podiam votar (voto censitário baseado em renda).',
        dica: 'Baseado em dinheiro',
        nivel: 'difícil'
      }
    ]
  },

  // MISSÃO 14: Abdicação e Período Regencial
  {
    id: 'missao-abdicacao',
    numero: 14,
    titulo: '👶 O Período Regencial',
    descricao: 'Em 1831, D. Pedro I abdicou em favor de seu filho D. Pedro II (5 anos). Regentes governaram até 1840, período marcado por revoltas.',
    eventoId: 'abdicacao',
    npcResponsavel: 'D. Pedro II (criança)',
    recompensaXP: 350,
    recompensaMoedas: 175,
    concluida: false,
    desbloqueada: false,
    questoes: [
      {
        id: 'abd-1',
        pergunta: 'Em que ano D. Pedro I abdicou?',
        opcoes: ['1824', '1831', '1840', '1850'],
        respostaCorreta: 1,
        explicacao: 'D. Pedro I abdicou em 7 de abril de 1831.',
        dica: 'Entre Constituição e Golpe da Maioridade',
        nivel: 'médio'
      },
      {
        id: 'abd-2',
        pergunta: 'Quantos anos tinha D. Pedro II?',
        opcoes: ['2 anos', '5 anos', '10 anos', '15 anos'],
        respostaCorreta: 1,
        explicacao: 'D. Pedro II tinha apenas 5 anos quando seu pai abdicou.',
        dica: 'Idade de criança pequena',
        nivel: 'médio'
      },
      {
        id: 'abd-3',
        pergunta: 'O que é um regente?',
        opcoes: [
          'Um soldado',
          'Quem governa no lugar do rei menor de idade',
          'Um padre',
          'Um escravo'
        ],
        respostaCorreta: 1,
        explicacao: 'Regente é quem governa no lugar de um monarca que ainda é menor de idade.',
        dica: 'Governante temporário',
        nivel: 'médio'
      },
      {
        id: 'abd-4',
        pergunta: 'Por que D. Pedro I abdicou?',
        opcoes: [
          'Estava velho',
          'Pressão política e crises',
          'Queria viajar',
          'Morreu'
        ],
        respostaCorreta: 1,
        explicacao: 'Pressões políticas, perda da Guerra da Cisplatina e insatisfação popular forçaram a abdicação.',
        dica: 'Problemas políticos',
        nivel: 'difícil'
      },
      {
        id: 'abd-5',
        pergunta: 'Como foi o Período Regencial?',
        opcoes: ['Muito pacífico', 'Cheio de revoltas e instabilidade', 'Época de ouro', 'Sem mudanças'],
        respostaCorreta: 1,
        explicacao: 'O Período Regencial (1831-1840) foi marcado por muitas revoltas regionais e instabilidade.',
        dica: 'Período difícil e conturbado',
        nivel: 'médio'
      }
    ]
  },

  // MISSÃO 15: Revolução Farroupilha
  {
    id: 'missao-farroupilha',
    numero: 15,
    titulo: '🐎 A Guerra dos Farrapos',
    descricao: 'Entre 1835-1845, ocorreu a Revolução Farroupilha no Rio Grande do Sul e Santa Catarina, a guerra civil mais longa do Brasil (10 anos).',
    eventoId: 'revolucao-farroupilha',
    npcResponsavel: 'Bento Gonçalves',
    recompensaXP: 400,
    recompensaMoedas: 200,
    concluida: false,
    desbloqueada: false,
    questoes: [
      {
        id: 'far-1',
        pergunta: 'Por quantos anos durou a Farroupilha?',
        opcoes: ['5 anos', '10 anos', '15 anos', '20 anos'],
        respostaCorreta: 1,
        explicacao: 'A Revolução Farroupilha durou 10 anos (1835-1845), a mais longa guerra civil do Brasil.',
        dica: 'Uma década inteira',
        nivel: 'médio'
      },
      {
        id: 'far-2',
        pergunta: 'Onde aconteceu a Farroupilha?',
        opcoes: ['São Paulo', 'Minas Gerais', 'Rio Grande do Sul', 'Bahia'],
        respostaCorreta: 2,
        explicacao: 'Aconteceu principalmente no Rio Grande do Sul e parte de Santa Catarina.',
        dica: 'Estado do Sul do Brasil',
        nivel: 'fácil'
      },
      {
        id: 'far-3',
        pergunta: 'Quem liderou os farroupilhas?',
        opcoes: ['D. Pedro II', 'Bento Gonçalves', 'Duque de Caxias', 'Tiradentes'],
        respostaCorreta: 1,
        explicacao: 'Bento Gonçalves da Silva foi o principal líder da Revolução Farroupilha.',
        dica: 'Nome tem "Gonçalves"',
        nivel: 'médio'
      },
      {
        id: 'far-4',
        pergunta: 'O que os farroupilhas queriam?',
        opcoes: [
          'Independência total',
          'Redução de impostos e mais autonomia',
          'Ser colônia portuguesa',
          'Ouro'
        ],
        respostaCorreta: 1,
        explicacao: 'Queriam redução de impostos abusivos sobre o charque e mais autonomia regional.',
        dica: 'Menos impostos',
        nivel: 'médio'
      },
      {
        id: 'far-5',
        pergunta: 'Quem negociou a paz?',
        opcoes: ['D. Pedro I', 'Bento Gonçalves', 'Duque de Caxias', 'José Bonifácio'],
        respostaCorreta: 2,
        explicacao: 'O Duque de Caxias negociou a paz, concedendo anistia aos revoltosos.',
        dica: 'Militar famoso brasileiro',
        nivel: 'difícil'
      }
    ]
  },

  // MISSÃO 16: Golpe da Maioridade
  {
    id: 'missao-golpe-maioridade',
    numero: 16,
    titulo: '👑 O Golpe da Maioridade',
    descricao: 'Em 1840, o parlamento antecipou a maioridade de D. Pedro II (14 anos) para acabar com as revoltas do Período Regencial.',
    eventoId: 'golpe-maioridade',
    npcResponsavel: 'D. Pedro II',
    recompensaXP: 350,
    recompensaMoedas: 175,
    concluida: false,
    desbloqueada: false,
    questoes: [
      {
        id: 'golpe-1',
        pergunta: 'Em que ano foi o Golpe da Maioridade?',
        opcoes: ['1831', '1835', '1840', '1845'],
        respostaCorreta: 2,
        explicacao: 'O Golpe da Maioridade ocorreu em 23 de julho de 1840.',
        dica: 'Final do Período Regencial',
        nivel: 'médio'
      },
      {
        id: 'golpe-2',
        pergunta: 'Quantos anos tinha D. Pedro II?',
        opcoes: ['10 anos', '14 anos', '18 anos', '21 anos'],
        respostaCorreta: 1,
        explicacao: 'D. Pedro II tinha apenas 14 anos, mas foi declarado maior de idade.',
        dica: 'Adolescente',
        nivel: 'médio'
      },
      {
        id: 'golpe-3',
        pergunta: 'Por que foi chamado de "golpe"?',
        opcoes: [
          'Houve luta',
          'Foi uma manobra política para antecipar',
          'Foi violento',
          'Não foi golpe'
        ],
        respostaCorreta: 1,
        explicacao: 'Foi uma manobra política (golpe branco) para antecipar a maioridade e estabilizar o país.',
        dica: 'Manobra política',
        nivel: 'difícil'
      },
      {
        id: 'golpe-4',
        pergunta: 'Qual era o objetivo do golpe?',
        opcoes: [
          'Iniciar guerra',
          'Acabar com instabilidade regencial',
          'Expulsar D. Pedro',
          'Criar república'
        ],
        respostaCorreta: 1,
        explicacao: 'O objetivo era acabar com a instabilidade e revoltas do Período Regencial.',
        dica: 'Trazer estabilidade',
        nivel: 'médio'
      },
      {
        id: 'golpe-5',
        pergunta: 'O que começou após o Golpe?',
        opcoes: ['Período Regencial', 'Segundo Reinado', 'República', 'Ditadura'],
        respostaCorreta: 1,
        explicacao: 'Começou o Segundo Reinado (1840-1889), período mais longo e estável do Império.',
        dica: 'Reinado de D. Pedro II',
        nivel: 'médio'
      }
    ]
  },

  // MISSÃO 17: Lei Eusébio de Queiroz
  {
    id: 'missao-lei-eusebio',
    numero: 17,
    titulo: '⛓️ Fim do Tráfico Negreiro',
    descricao: 'Em 1850, a Lei Eusébio de Queiroz proibiu o tráfico de escravos africanos para o Brasil, sob pressão inglesa (Bill Aberdeen).',
    eventoId: 'lei-eusebio',
    npcResponsavel: 'Eusébio de Queiroz',
    recompensaXP: 350,
    recompensaMoedas: 175,
    concluida: false,
    desbloqueada: false,
    questoes: [
      {
        id: 'eus-1',
        pergunta: 'Em que ano foi a Lei Eusébio de Queiroz?',
        opcoes: ['1822', '1840', '1850', '1888'],
        respostaCorreta: 2,
        explicacao: 'A Lei Eusébio de Queiroz foi aprovada em 1850.',
        dica: 'Meados do século XIX',
        nivel: 'médio'
      },
      {
        id: 'eus-2',
        pergunta: 'O que a lei proibiu?',
        opcoes: [
          'Escravidão',
          'Tráfico de escravos africanos',
          'Plantação de cana',
          'Comércio com Portugal'
        ],
        respostaCorreta: 1,
        explicacao: 'A lei proibiu o tráfico (comércio) de escravos africanos para o Brasil.',
        dica: 'Comércio de pessoas',
        nivel: 'fácil'
      },
      {
        id: 'eus-3',
        pergunta: 'Quem pressionou o Brasil?',
        opcoes: ['França', 'Espanha', 'Inglaterra', 'Estados Unidos'],
        respostaCorreta: 2,
        explicacao: 'A Inglaterra pressionou o Brasil com a Bill Aberdeen, permitindo apreender navios negreiros.',
        dica: 'Potência europeia',
        nivel: 'médio'
      },
      {
        id: 'eus-4',
        pergunta: 'A lei acabou com a escravidão?',
        opcoes: [
          'Sim, imediatamente',
          'Não, só com o tráfico',
          'Sim, em 10 anos',
          'Não mudou nada'
        ],
        respostaCorreta: 1,
        explicacao: 'NÃO acabou com a escravidão, apenas proibiu trazer mais africanos. Escravidão continuou até 1888.',
        dica: 'Foi só um primeiro passo',
        nivel: 'médio'
      },
      {
        id: 'eus-5',
        pergunta: 'O que foi a Bill Aberdeen?',
        opcoes: [
          'Uma cidade',
          'Lei inglesa que permitia apreender navios negreiros',
          'Um navio',
          'Um tratado comercial'
        ],
        respostaCorreta: 1,
        explicacao: 'Bill Aberdeen era uma lei inglesa de 1845 que autorizava apreender navios brasileiros com escravos.',
        dica: 'Lei de pressão inglesa',
        nivel: 'difícil'
      }
    ]
  },

  // MISSÃO 18: Tratado de Tordesilhas
  {
    id: 'missao-tordesilhas',
    numero: 18,
    titulo: '🗺️ O Tratado que Definiu o Brasil',
    descricao: 'Em 1494, Portugal e Espanha assinaram o Tratado de Tordesilhas, dividindo as terras do Novo Mundo. O Brasil ficou do lado português.',
    eventoId: 'tratado-tordesilhas',
    npcResponsavel: 'D. João II',
    recompensaXP: 300,
    recompensaMoedas: 150,
    concluida: false,
    desbloqueada: false,
    questoes: [
      {
        id: 'tor-1',
        pergunta: 'Em que ano foi o Tratado de Tordesilhas?',
        opcoes: ['1492', '1494', '1500', '1502'],
        respostaCorreta: 1,
        explicacao: 'O Tratado de Tordesilhas foi assinado em 7 de junho de 1494.',
        dica: 'Antes do descobrimento',
        nivel: 'médio'
      },
      {
        id: 'tor-2',
        pergunta: 'Quem assinou o tratado?',
        opcoes: ['Portugal e Inglaterra', 'Portugal e Espanha', 'Brasil e Portugal', 'França e Espanha'],
        respostaCorreta: 1,
        explicacao: 'Portugal e Espanha assinaram o tratado para dividir as terras descobertas.',
        dica: 'Duas potências ibéricas',
        nivel: 'fácil'
      },
      {
        id: 'tor-3',
        pergunta: 'O que o tratado dividia?',
        opcoes: ['Ouro', 'As terras do Novo Mundo', 'Escravos', 'Navios'],
        respostaCorreta: 1,
        explicacao: 'O tratado dividia as terras descobertas e a serem descobertas.',
        dica: 'Territórios',
        nivel: 'fácil'
      },
      {
        id: 'tor-4',
        pergunta: 'Como foi feita a divisão?',
        opcoes: [
          'Por sorteio',
          'Linha imaginária 370 léguas a oeste de Cabo Verde',
          'Rio Amazonas',
          'Metade para cada'
        ],
        respostaCorreta: 1,
        explicacao: 'Foi traçada uma linha imaginária 370 léguas (cerca de 2.000 km) a oeste das ilhas de Cabo Verde.',
        dica: 'Linha vertical no mapa',
        nivel: 'difícil'
      },
      {
        id: 'tor-5',
        pergunta: 'Onde foi assinado?',
        opcoes: ['Lisboa', 'Madrid', 'Tordesilhas (Espanha)', 'Roma'],
        respostaCorreta: 2,
        explicacao: 'Foi assinado na cidade de Tordesilhas, na Espanha.',
        dica: 'Nome da cidade deu nome ao tratado',
        nivel: 'médio'
      }
    ]
  },

  // MISSÃO 19: Guerra dos Mascates
  {
    id: 'missao-mascates',
    numero: 19,
    titulo: '🏪 A Guerra dos Mascates',
    descricao: 'Entre 1710-1711, ocorreu a Guerra dos Mascates, conflito entre comerciantes portugueses de Recife e aristocracia rural de Olinda.',
    eventoId: 'guerra-mascates',
    npcResponsavel: 'Comerciante de Recife',
    recompensaXP: 300,
    recompensaMoedas: 150,
    concluida: false,
    desbloqueada: false,
    questoes: [
      {
        id: 'masc-1',
        pergunta: 'Quando foi a Guerra dos Mascates?',
        opcoes: ['1650-1660', '1710-1711', '1800-1810', '1850-1860'],
        respostaCorreta: 1,
        explicacao: 'A Guerra dos Mascates ocorreu entre 1710 e 1711 em Pernambuco.',
        dica: 'Início do século XVIII',
        nivel: 'médio'
      },
      {
        id: 'masc-2',
        pergunta: 'Quem eram os "mascates"?',
        opcoes: [
          'Índios',
          'Comerciantes portugueses',
          'Escravos',
          'Soldados'
        ],
        respostaCorreta: 1,
        explicacao: 'Mascates eram comerciantes portugueses que vendiam produtos de porta em porta.',
        dica: 'Vendedores ambulantes',
        nivel: 'médio'
      },
      {
        id: 'masc-3',
        pergunta: 'Entre quais cidades foi o conflito?',
        opcoes: ['Rio e São Paulo', 'Salvador e Recife', 'Recife e Olinda', 'São Paulo e Minas'],
        respostaCorreta: 2,
        explicacao: 'O conflito foi entre os comerciantes de Recife e os senhores rurais de Olinda.',
        dica: 'Duas cidades de Pernambuco',
        nivel: 'fácil'
      },
      {
        id: 'masc-4',
        pergunta: 'Qual cidade venceu?',
        opcoes: ['Olinda', 'Recife', 'Empate', 'Nenhuma'],
        respostaCorreta: 1,
        explicacao: 'Recife venceu e conquistou autonomia, tornando-se vila e depois capital.',
        dica: 'A cidade dos comerciantes',
        nivel: 'médio'
      },
      {
        id: 'masc-5',
        pergunta: 'Por que Recife queria autonomia?',
        opcoes: [
          'Era mais rica mas dependia de Olinda',
          'Queria ser colônia',
          'Tinha ouro',
          'Ordem do rei'
        ],
        respostaCorreta: 0,
        explicacao: 'Recife era economicamente mais importante, mas politicamente subordinada a Olinda.',
        dica: 'Questão de poder político',
        nivel: 'difícil'
      }
    ]
  },

  // MISSÃO 20: Guerra da Cisplatina
  {
    id: 'missao-cisplatina',
    numero: 20,
    titulo: '⚔️ A Guerra da Cisplatina',
    descricao: 'Entre 1825-1828, Brasil e Argentina lutaram pela Província Cisplatina (atual Uruguai). O Brasil perdeu, e o Uruguai tornou-se independente.',
    eventoId: 'guerra-cisplatina',
    npcResponsavel: 'Marquês de Barbacena',
    recompensaXP: 350,
    recompensaMoedas: 175,
    concluida: false,
    desbloqueada: false,
    questoes: [
      {
        id: 'cisp-1',
        pergunta: 'Quando foi a Guerra da Cisplatina?',
        opcoes: ['1810-1815', '1822-1825', '1825-1828', '1850-1855'],
        respostaCorreta: 2,
        explicacao: 'A Guerra da Cisplatina ocorreu entre 1825 e 1828.',
        dica: 'Logo após a Independência',
        nivel: 'médio'
      },
      {
        id: 'cisp-2',
        pergunta: 'Quais países lutaram?',
        opcoes: ['Brasil e Portugal', 'Brasil e Argentina', 'Brasil e Paraguai', 'Brasil e Espanha'],
        respostaCorreta: 1,
        explicacao: 'O conflito foi entre o Brasil (Império) e as Províncias Unidas do Rio da Prata (Argentina).',
        dica: 'Vizinho ao sul',
        nivel: 'fácil'
      },
      {
        id: 'cisp-3',
        pergunta: 'Pelo que lutavam?',
        opcoes: ['Ouro', 'Província Cisplatina', 'Salvador', 'Amazônia'],
        respostaCorreta: 1,
        explicacao: 'Disputavam o controle da Província Cisplatina (atual Uruguai).',
        dica: 'Um território específico',
        nivel: 'fácil'
      },
      {
        id: 'cisp-4',
        pergunta: 'Quem venceu a guerra?',
        opcoes: ['Brasil', 'Argentina', 'Ninguém (empate)', 'Inglaterra'],
        respostaCorreta: 2,
        explicacao: 'Com mediação inglesa, a Cisplatina tornou-se independente (Uruguai). Brasil e Argentina perderam.',
        dica: 'Solução diplomática',
        nivel: 'médio'
      },
      {
        id: 'cisp-5',
        pergunta: 'Qual país surgiu da guerra?',
        opcoes: ['Paraguai', 'Chile', 'Uruguai', 'Bolívia'],
        respostaCorreta: 2,
        explicacao: 'O Uruguai surgiu como país independente após a guerra.',
        dica: 'Entre Brasil e Argentina',
        nivel: 'médio'
      }
    ]
  },

  // MISSÃO 21: Balaiada
  {
    id: 'missao-balaiada',
    numero: 21,
    titulo: '🧺 A Revolta da Balaiada',
    descricao: 'Entre 1838-1841, ocorreu a Balaiada no Maranhão, revolta popular com participação de sertanejos, escravos e vaqueiros contra a elite.',
    eventoId: 'balaiada',
    npcResponsavel: 'Balaio',
    recompensaXP: 300,
    recompensaMoedas: 150,
    concluida: false,
    desbloqueada: false,
    questoes: [
      {
        id: 'bal-1',
        pergunta: 'Quando ocorreu a Balaiada?',
        opcoes: ['1820-1825', '1838-1841', '1850-1855', '1860-1865'],
        respostaCorreta: 1,
        explicacao: 'A Balaiada ocorreu entre 1838 e 1841, durante o Período Regencial.',
        dica: 'Período Regencial',
        nivel: 'médio'
      },
      {
        id: 'bal-2',
        pergunta: 'Onde aconteceu a Balaiada?',
        opcoes: ['São Paulo', 'Minas Gerais', 'Maranhão', 'Bahia'],
        respostaCorreta: 2,
        explicacao: 'A Balaiada aconteceu no Maranhão, principalmente em Caxias.',
        dica: 'Estado do Nordeste',
        nivel: 'fácil'
      },
      {
        id: 'bal-3',
        pergunta: 'Por que chamou "Balaiada"?',
        opcoes: [
          'Faziam cestos',
          'Nome do líder: Manuel Francisco (Balaio)',
          'Usavam balaios como armas',
          'Vendiam balaios'
        ],
        respostaCorreta: 1,
        explicacao: 'O nome vem de Manuel Francisco dos Anjos Ferreira, apelidado de "Balaio" por fazer cestos.',
        dica: 'Apelido do líder',
        nivel: 'médio'
      },
      {
        id: 'bal-4',
        pergunta: 'Quem participou da revolta?',
        opcoes: [
          'Apenas escravos',
          'Sertanejos, escravos e vaqueiros pobres',
          'Apenas ricos',
          'Apenas soldados'
        ],
        respostaCorreta: 1,
        explicacao: 'Foi uma revolta popular com participação de sertanejos, escravos e vaqueiros contra a elite.',
        dica: 'Povo pobre',
        nivel: 'médio'
      },
      {
        id: 'bal-5',
        pergunta: 'Como terminou a Balaiada?',
        opcoes: [
          'Revoltosos venceram',
          'Reprimida violentamente',
          'Acordo de paz',
          'Virou independente'
        ],
        respostaCorreta: 1,
        explicacao: 'Foi reprimida violentamente pelo Duque de Caxias em 1841.',
        dica: 'Repressão militar',
        nivel: 'médio'
      }
    ]
  }
];
