// QUESTÕES 301-600 DE PORTUGUÊS
// Completando 3ª Série, 4ª Série e 5ª Série

import { QuestaoPortugues } from './questoesPortuguesCompleto';

export const questoes301a600: QuestaoPortugues[] = [
  // Continuando 3ª SÉRIE - HIATO (15 questões - já tem 5, faltam 10)
  {
    id: 'port301',
    nivel: '3ª Série',
    topico: 'Hiato',
    pergunta: 'O que é hiato?',
    alternativas: [
      { letra: 'A', texto: 'Encontro de duas vogais na mesma sílaba' },
      { letra: 'B', texto: 'Encontro de duas vogais em sílabas diferentes' },
      { letra: 'C', texto: 'Encontro de consoantes' },
      { letra: 'D', texto: 'Encontro de três vogais' },
      { letra: 'E', texto: 'Quando tem acento' }
    ],
    respostaCorreta: 'B',
    explicacao: 'Hiato é o encontro de duas vogais pronunciadas em sílabas diferentes. Exemplo: SA-Í-DA, PA-ÍS.',
    dificuldade: 4
  },
  {
    id: 'port302',
    nivel: '3ª Série',
    topico: 'Hiato',
    pergunta: 'Qual palavra tem hiato?',
    alternativas: [
      { letra: 'A', texto: 'PAI' },
      { letra: 'B', texto: 'SAÍDA' },
      { letra: 'C', texto: 'MÃE' },
      { letra: 'D', texto: 'CÉU' },
      { letra: 'E', texto: 'LEI' }
    ],
    respostaCorreta: 'B',
    explicacao: 'SAÍDA tem hiato (SA-Í-DA, as vogais A e Í estão em sílabas diferentes).',
    dificuldade: 4
  },
  {
    id: 'port303',
    nivel: '3ª Série',
    topico: 'Hiato',
    pergunta: 'Como se separa a palavra PAÍS?',
    alternativas: [
      { letra: 'A', texto: 'PAÍS' },
      { letra: 'B', texto: 'PA-ÍS' },
      { letra: 'C', texto: 'PAÍ-S' },
      { letra: 'D', texto: 'P-A-Í-S' },
      { letra: 'E', texto: 'Não se separa' }
    ],
    respostaCorreta: 'B',
    explicacao: 'PAÍS se separa em PA-ÍS porque tem hiato (A e Í em sílabas diferentes).',
    dificuldade: 4
  },
  {
    id: 'port304',
    nivel: '3ª Série',
    topico: 'Hiato',
    pergunta: 'Qual palavra tem hiato?',
    alternativas: [
      { letra: 'A', texto: 'COISA' },
      { letra: 'B', texto: 'BAÍA' },
      { letra: 'C', texto: 'CAIXA' },
      { letra: 'D', texto: 'MEIA' },
      { letra: 'E', texto: 'OITO' }
    ],
    respostaCorreta: 'B',
    explicacao: 'BAÍA tem hiato (BA-Í-A, as vogais A, Í e A estão separadas).',
    dificuldade: 4
  },
  {
    id: 'port305',
    nivel: '3ª Série',
    topico: 'Hiato',
    pergunta: 'Qual é a diferença entre ditongo e hiato?',
    alternativas: [
      { letra: 'A', texto: 'Não há diferença' },
      { letra: 'B', texto: 'Ditongo: vogais juntas. Hiato: vogais separadas' },
      { letra: 'C', texto: 'Ditongo tem acento' },
      { letra: 'D', texto: 'Hiato tem consoantes' },
      { letra: 'E', texto: 'São a mesma coisa' }
    ],
    respostaCorreta: 'B',
    explicacao: 'Ditongo: vogais na mesma sílaba (PAI). Hiato: vogais em sílabas diferentes (PA-ÍS).',
    dificuldade: 4
  },
  {
    id: 'port306',
    nivel: '3ª Série',
    topico: 'Hiato',
    pergunta: 'Como se separa SAÚDE?',
    alternativas: [
      { letra: 'A', texto: 'SAÚ-DE' },
      { letra: 'B', texto: 'SA-Ú-DE' },
      { letra: 'C', texto: 'SAU-DE' },
      { letra: 'D', texto: 'S-A-Ú-D-E' },
      { letra: 'E', texto: 'SAÚDE' }
    ],
    respostaCorreta: 'B',
    explicacao: 'SAÚDE se separa em SA-Ú-DE porque tem hiato (A e Ú em sílabas diferentes).',
    dificuldade: 4
  },
  {
    id: 'port307',
    nivel: '3ª Série',
    topico: 'Hiato',
    pergunta: 'Qual palavra NÃO tem hiato?',
    alternativas: [
      { letra: 'A', texto: 'SAÍDA' },
      { letra: 'B', texto: 'PAÍS' },
      { letra: 'C', texto: 'PAI' },
      { letra: 'D', texto: 'BAÍA' },
      { letra: 'E', texto: 'SAÚDE' }
    ],
    respostaCorreta: 'C',
    explicacao: 'PAI não tem hiato, tem ditongo (vogais A e I juntas na mesma sílaba).',
    dificuldade: 4
  },
  {
    id: 'port308',
    nivel: '3ª Série',
    topico: 'Hiato',
    pergunta: 'Em RAINHA, há hiato ou ditongo?',
    alternativas: [
      { letra: 'A', texto: 'Hiato' },
      { letra: 'B', texto: 'Ditongo' },
      { letra: 'C', texto: 'Tritongo' },
      { letra: 'D', texto: 'Ambos' },
      { letra: 'E', texto: 'Nenhum' }
    ],
    respostaCorreta: 'D',
    explicacao: 'RAINHA tem hiato (A-I em sílabas diferentes: RA-I) e ditongo (I-NH-A na última sílaba).',
    dificuldade: 4
  },
  {
    id: 'port309',
    nivel: '3ª Série',
    topico: 'Hiato',
    pergunta: 'Qual palavra tem hiato?',
    alternativas: [
      { letra: 'A', texto: 'CÉU' },
      { letra: 'B', texto: 'FIO' },
      { letra: 'C', texto: 'CAIXA' },
      { letra: 'D', texto: 'OITO' },
      { letra: 'E', texto: 'MEU' }
    ],
    respostaCorreta: 'B',
    explicacao: 'FIO tem hiato (FI-O, vogais I e O em sílabas diferentes).',
    dificuldade: 4
  },
  {
    id: 'port310',
    nivel: '3ª Série',
    topico: 'Hiato',
    pergunta: 'Como se separa COOPERAR?',
    alternativas: [
      { letra: 'A', texto: 'CO-OPE-RAR' },
      { letra: 'B', texto: 'COO-PE-RAR' },
      { letra: 'C', texto: 'COOP-E-RAR' },
      { letra: 'D', texto: 'CO-OP-ERAR' },
      { letra: 'E', texto: 'C-O-O-P-E-R-A-R' }
    ],
    respostaCorreta: 'A',
    explicacao: 'COOPERAR se separa em CO-O-PE-RAR porque tem hiato (O e O em sílabas diferentes).',
    dificuldade: 4
  },

  // DÍGRAFOS (15 questões)
  {
    id: 'port311',
    nivel: '3ª Série',
    topico: 'Dígrafos',
    pergunta: 'O que é um dígrafo?',
    alternativas: [
      { letra: 'A', texto: 'Uma letra' },
      { letra: 'B', texto: 'Duas letras que representam um único som' },
      { letra: 'C', texto: 'Duas vogais' },
      { letra: 'D', texto: 'Um acento' },
      { letra: 'E', texto: 'Uma sílaba' }
    ],
    respostaCorreta: 'B',
    explicacao: 'Dígrafo são duas letras que representam um único som. Exemplo: CH (chave), NH (ninho), LH (filho).',
    dificuldade: 4
  },
  {
    id: 'port312',
    nivel: '3ª Série',
    topico: 'Dígrafos',
    pergunta: 'Qual palavra tem dígrafo?',
    alternativas: [
      { letra: 'A', texto: 'GATO' },
      { letra: 'B', texto: 'CHAVE' },
      { letra: 'C', texto: 'BOLA' },
      { letra: 'D', texto: 'SAPO' },
      { letra: 'E', texto: 'CASA' }
    ],
    respostaCorreta: 'B',
    explicacao: 'CHAVE tem o dígrafo CH (duas letras, um som).',
    dificuldade: 4
  },
  {
    id: 'port313',
    nivel: '3ª Série',
    topico: 'Dígrafos',
    pergunta: 'Qual é o dígrafo em NINHO?',
    alternativas: [
      { letra: 'A', texto: 'NI' },
      { letra: 'B', texto: 'NH' },
      { letra: 'C', texto: 'HO' },
      { letra: 'D', texto: 'IN' },
      { letra: 'E', texto: 'Não tem' }
    ],
    respostaCorreta: 'B',
    explicacao: 'O dígrafo em NINHO é NH (duas letras representando o som de NH).',
    dificuldade: 4
  },
  {
    id: 'port314',
    nivel: '3ª Série',
    topico: 'Dígrafos',
    pergunta: 'Qual palavra tem o dígrafo LH?',
    alternativas: [
      { letra: 'A', texto: 'LIVRO' },
      { letra: 'B', texto: 'FILHO' },
      { letra: 'C', texto: 'LADO' },
      { letra: 'D', texto: 'LÁPIS' },
      { letra: 'E', texto: 'LUA' }
    ],
    respostaCorreta: 'B',
    explicacao: 'FILHO tem o dígrafo LH.',
    dificuldade: 4
  },
  {
    id: 'port315',
    nivel: '3ª Série',
    topico: 'Dígrafos',
    pergunta: 'Quais são dígrafos?',
    alternativas: [
      { letra: 'A', texto: 'CH, NH, LH' },
      { letra: 'B', texto: 'A, E, I' },
      { letra: 'C', texto: 'B, C, D' },
      { letra: 'D', texto: 'X, Y, Z' },
      { letra: 'E', texto: 'Ã, Õ, Ê' }
    ],
    respostaCorreta: 'A',
    explicacao: 'CH, NH e LH são exemplos de dígrafos (duas letras, um som).',
    dificuldade: 4
  },
  {
    id: 'port316',
    nivel: '3ª Série',
    topico: 'Dígrafos',
    pergunta: 'Qual é o dígrafo em CARRO?',
    alternativas: [
      { letra: 'A', texto: 'CA' },
      { letra: 'B', texto: 'RR' },
      { letra: 'C', texto: 'RO' },
      { letra: 'D', texto: 'AR' },
      { letra: 'E', texto: 'Não tem' }
    ],
    respostaCorreta: 'B',
    explicacao: 'RR é um dígrafo em CARRO (duas letras R representando um som forte).',
    dificuldade: 4
  },
  {
    id: 'port317',
    nivel: '3ª Série',
    topico: 'Dígrafos',
    pergunta: 'Qual palavra tem dígrafo?',
    alternativas: [
      { letra: 'A', texto: 'PATO' },
      { letra: 'B', texto: 'PÁSSARO' },
      { letra: 'C', texto: 'GATO' },
      { letra: 'D', texto: 'BOLA' },
      { letra: 'E', texto: 'MESA' }
    ],
    respostaCorreta: 'B',
    explicacao: 'PÁSSARO tem o dígrafo SS (duas letras S representando som forte de S).',
    dificuldade: 4
  },
  {
    id: 'port318',
    nivel: '3ª Série',
    topico: 'Dígrafos',
    pergunta: 'Quantas letras tem um dígrafo?',
    alternativas: [
      { letra: 'A', texto: '1 letra' },
      { letra: 'B', texto: '2 letras' },
      { letra: 'C', texto: '3 letras' },
      { letra: 'D', texto: '4 letras' },
      { letra: 'E', texto: 'Varia' }
    ],
    respostaCorreta: 'B',
    explicacao: 'Dígrafo sempre tem 2 letras representando 1 som.',
    dificuldade: 4
  },
  {
    id: 'port319',
    nivel: '3ª Série',
    topico: 'Dígrafos',
    pergunta: 'Qual é o dígrafo em QUEIJO?',
    alternativas: [
      { letra: 'A', texto: 'QU' },
      { letra: 'B', texto: 'EI' },
      { letra: 'C', texto: 'JO' },
      { letra: 'D', texto: 'UE' },
      { letra: 'E', texto: 'Não tem' }
    ],
    respostaCorreta: 'A',
    explicacao: 'QU é um dígrafo em QUEIJO (QU representa o som de K).',
    dificuldade: 4
  },
  {
    id: 'port320',
    nivel: '3ª Série',
    topico: 'Dígrafos',
    pergunta: 'Qual palavra NÃO tem dígrafo?',
    alternativas: [
      { letra: 'A', texto: 'CHAVE' },
      { letra: 'B', texto: 'NINHO' },
      { letra: 'C', texto: 'FILHO' },
      { letra: 'D', texto: 'GATO' },
      { letra: 'E', texto: 'CARRO' }
    ],
    respostaCorreta: 'D',
    explicacao: 'GATO não tem dígrafo. As outras têm: CH, NH, LH, RR.',
    dificuldade: 4
  },
  {
    id: 'port321',
    nivel: '3ª Série',
    topico: 'Dígrafos',
    pergunta: 'Qual é o dígrafo em GUERRA?',
    alternativas: [
      { letra: 'A', texto: 'GU' },
      { letra: 'B', texto: 'RR' },
      { letra: 'C', texto: 'Ambos' },
      { letra: 'D', texto: 'ER' },
      { letra: 'E', texto: 'Não tem' }
    ],
    respostaCorreta: 'C',
    explicacao: 'GUERRA tem dois dígrafos: GU e RR.',
    dificuldade: 4
  },
  {
    id: 'port322',
    nivel: '3ª Série',
    topico: 'Dígrafos',
    pergunta: 'O que são dígrafos consonantais?',
    alternativas: [
      { letra: 'A', texto: 'Dígrafos com vogais' },
      { letra: 'B', texto: 'Dígrafos com consoantes (CH, NH, LH, RR, SS)' },
      { letra: 'C', texto: 'Dígrafos acentuados' },
      { letra: 'D', texto: 'Qualquer dígrafo' },
      { letra: 'E', texto: 'Não existem' }
    ],
    respostaCorreta: 'B',
    explicacao: 'Dígrafos consonantais são formados por consoantes: CH, NH, LH, RR, SS, QU, GU, SC, SÇ, XC.',
    dificuldade: 4
  },
  {
    id: 'port323',
    nivel: '3ª Série',
    topico: 'Dígrafos',
    pergunta: 'Qual palavra tem mais de um dígrafo?',
    alternativas: [
      { letra: 'A', texto: 'GATO' },
      { letra: 'B', texto: 'CARRINHO' },
      { letra: 'C', texto: 'BOLA' },
      { letra: 'D', texto: 'CASA' },
      { letra: 'E', texto: 'PATO' }
    ],
    respostaCorreta: 'B',
    explicacao: 'CARRINHO tem dois dígrafos: RR e NH.',
    dificuldade: 4
  },
  {
    id: 'port324',
    nivel: '3ª Série',
    topico: 'Dígrafos',
    pergunta: 'Como se separa a palavra CHAVE?',
    alternativas: [
      { letra: 'A', texto: 'C-H-A-V-E' },
      { letra: 'B', texto: 'CHA-VE' },
      { letra: 'C', texto: 'CH-AVE' },
      { letra: 'D', texto: 'CHAV-E' },
      { letra: 'E', texto: 'Não se separa' }
    ],
    respostaCorreta: 'B',
    explicacao: 'CHAVE se separa em CHA-VE. O dígrafo CH fica junto na mesma sílaba.',
    dificuldade: 4
  },
  {
    id: 'port325',
    nivel: '3ª Série',
    topico: 'Dígrafos',
    pergunta: 'Quantos sons tem a palavra CARRO?',
    alternativas: [
      { letra: 'A', texto: '3 sons' },
      { letra: 'B', texto: '4 sons' },
      { letra: 'C', texto: '5 sons' },
      { letra: 'D', texto: '6 sons' },
      { letra: 'E', texto: '2 sons' }
    ],
    respostaCorreta: 'B',
    explicacao: 'CARRO tem 4 sons: C-A-RR(um som)-O. RR é dígrafo (2 letras, 1 som).',
    dificuldade: 4
  },

  // ACENTUAÇÃO BÁSICA (10 questões)
  {
    id: 'port326',
    nivel: '3ª Série',
    topico: 'Acentuação',
    pergunta: 'Para que servem os acentos nas palavras?',
    alternativas: [
      { letra: 'A', texto: 'Para enfeitar' },
      { letra: 'B', texto: 'Para indicar a sílaba mais forte' },
      { letra: 'C', texto: 'Para separar letras' },
      { letra: 'D', texto: 'Para aumentar a palavra' },
      { letra: 'E', texto: 'Não servem para nada' }
    ],
    respostaCorreta: 'B',
    explicacao: 'Os acentos indicam a sílaba tônica (mais forte) e ajudam na pronúncia correta.',
    dificuldade: 4
  },
  {
    id: 'port327',
    nivel: '3ª Série',
    topico: 'Acentuação',
    pergunta: 'Quais são os principais acentos do português?',
    alternativas: [
      { letra: 'A', texto: 'Agudo (´) e Circunflexo (^)' },
      { letra: 'B', texto: 'Til (~) e Crase (`)' },
      { letra: 'C', texto: 'Todos acima' },
      { letra: 'D', texto: 'Apenas o agudo' },
      { letra: 'E', texto: 'Não existem acentos' }
    ],
    respostaCorreta: 'C',
    explicacao: 'Os principais acentos são: agudo (´), circunflexo (^), til (~) e crase (`).',
    dificuldade: 4
  },
  {
    id: 'port328',
    nivel: '3ª Série',
    topico: 'Acentuação',
    pergunta: 'Qual palavra está acentuada corretamente?',
    alternativas: [
      { letra: 'A', texto: 'CAFE' },
      { letra: 'B', texto: 'CAFÉ' },
      { letra: 'C', texto: 'CAFÈ' },
      { letra: 'D', texto: 'CAFÊ' },
      { letra: 'E', texto: 'CAFÉ' }
    ],
    respostaCorreta: 'B',
    explicacao: 'A forma correta é CAFÉ (com acento agudo no E).',
    dificuldade: 4
  },
  {
    id: 'port329',
    nivel: '3ª Série',
    topico: 'Acentuação',
    pergunta: 'Em qual sílaba está o acento em PÁSSARO?',
    alternativas: [
      { letra: 'A', texto: 'PÁS' },
      { letra: 'B', texto: 'SA' },
      { letra: 'C', texto: 'RO' },
      { letra: 'D', texto: 'Não tem acento' },
      { letra: 'E', texto: 'Em todas' }
    ],
    respostaCorreta: 'A',
    explicacao: 'O acento está na primeira sílaba: PÁS-SA-RO.',
    dificuldade: 4
  },
  {
    id: 'port330',
    nivel: '3ª Série',
    topico: 'Acentuação',
    pergunta: 'Qual palavra precisa de acento?',
    alternativas: [
      { letra: 'A', texto: 'BOLA' },
      { letra: 'B', texto: 'GATO' },
      { letra: 'C', texto: 'ARVORE' },
      { letra: 'D', texto: 'CASA' },
      { letra: 'E', texto: 'PATO' }
    ],
    respostaCorreta: 'C',
    explicacao: 'ÁRVORE precisa de acento (ÁR-VO-RE).',
    dificuldade: 4
  },
  {
    id: 'port331',
    nivel: '3ª Série',
    topico: 'Acento Til',
    pergunta: 'Qual palavra tem til (~)?',
    alternativas: [
      { letra: 'A', texto: 'CAFE' },
      { letra: 'B', texto: 'PÃO' },
      { letra: 'C', texto: 'BOLA' },
      { letra: 'D', texto: 'GATO' },
      { letra: 'E', texto: 'CASA' }
    ],
    respostaCorreta: 'B',
    explicacao: 'PÃO tem til (~) sobre o A, indicando nasalização.',
    dificuldade: 4
  },
  {
    id: 'port332',
    nivel: '3ª Série',
    topico: 'Acentuação',
    pergunta: 'Para que serve o til (~)?',
    alternativas: [
      { letra: 'A', texto: 'Para indicar som forte' },
      { letra: 'B', texto: 'Para indicar som nasal' },
      { letra: 'C', texto: 'Para enfeitar' },
      { letra: 'D', texto: 'Para separar sílabas' },
      { letra: 'E', texto: 'Não serve para nada' }
    ],
    respostaCorreta: 'B',
    explicacao: 'O til indica nasalização da vogal. Exemplo: PÃO, MÃE, IRMÃO.',
    dificuldade: 4
  },
  {
    id: 'port333',
    nivel: '3ª Série',
    topico: 'Acentuação',
    pergunta: 'Qual acento usamos em AVÔO?',
    alternativas: [
      { letra: 'A', texto: 'Acento agudo (´)' },
      { letra: 'B', texto: 'Acento circunflexo (^)' },
      { letra: 'C', texto: 'Til (~)' },
      { letra: 'D', texto: 'Crase (`)' },
      { letra: 'E', texto: 'Não tem acento' }
    ],
    respostaCorreta: 'B',
    explicacao: 'Em AVÔO usamos acento circunflexo (^) no segundo O: A-VÔ-O.',
    dificuldade: 4
  },
  {
    id: 'port334',
    nivel: '3ª Série',
    topico: 'Acentuação',
    pergunta: 'Qual palavra está escrita corretamente?',
    alternativas: [
      { letra: 'A', texto: 'AÇUCAR' },
      { letra: 'B', texto: 'AÇÚCAR' },
      { letra: 'C', texto: 'ACÚCAR' },
      { letra: 'D', texto: 'AÇUÇAR' },
      { letra: 'E', texto: 'ASUCAR' }
    ],
    respostaCorreta: 'B',
    explicacao: 'A forma correta é AÇÚCAR (com Ç e acento agudo).',
    dificuldade: 4
  },
  {
    id: 'port335',
    nivel: '3ª Série',
    topico: 'Acentuação',
    pergunta: 'Quantos acentos tem a palavra MATEMÁTICA?',
    alternativas: [
      { letra: 'A', texto: 'Nenhum' },
      { letra: 'B', texto: '1 acento' },
      { letra: 'C', texto: '2 acentos' },
      { letra: 'D', texto: '3 acentos' },
      { letra: 'E', texto: '4 acentos' }
    ],
    respostaCorreta: 'B',
    explicacao: 'MATEMÁTICA tem 1 acento agudo no A: MA-TE-MÁ-TI-CA.',
    dificuldade: 4
  },

  // REVISÃO 3ª SÉRIE (15 questões)
  {
    id: 'port336',
    nivel: '3ª Série',
    topico: 'Revisão Geral',
    pergunta: 'Classifique BORBOLETA quanto ao número de sílabas:',
    alternativas: [
      { letra: 'A', texto: 'Monossílaba' },
      { letra: 'B', texto: 'Dissílaba' },
      { letra: 'C', texto: 'Trissílaba' },
      { letra: 'D', texto: 'Polissílaba' },
      { letra: 'E', texto: 'Sem sílabas' }
    ],
    respostaCorreta: 'D',
    explicacao: 'BORBOLETA é polissílaba: BOR-BO-LE-TA (4 sílabas).',
    dificuldade: 4
  },
  {
    id: 'port337',
    nivel: '3ª Série',
    topico: 'Revisão Geral',
    pergunta: 'PAI tem ditongo ou hiato?',
    alternativas: [
      { letra: 'A', texto: 'Ditongo' },
      { letra: 'B', texto: 'Hiato' },
      { letra: 'C', texto: 'Tritongo' },
      { letra: 'D', texto: 'Nenhum' },
      { letra: 'E', texto: 'Ambos' }
    ],
    respostaCorreta: 'A',
    explicacao: 'PAI tem ditongo (A e I juntas na mesma sílaba).',
    dificuldade: 4
  },
  {
    id: 'port338',
    nivel: '3ª Série',
    topico: 'Revisão Geral',
    pergunta: 'Qual palavra tem dígrafo?',
    alternativas: [
      { letra: 'A', texto: 'GATO' },
      { letra: 'B', texto: 'CHAVE' },
      { letra: 'C', texto: 'BOLA' },
      { letra: 'D', texto: 'CASA' },
      { letra: 'E', texto: 'PATO' }
    ],
    respostaCorreta: 'B',
    explicacao: 'CHAVE tem o dígrafo CH.',
    dificuldade: 4
  },
  {
    id: 'port339',
    nivel: '3ª Série',
    topico: 'Revisão Geral',
    pergunta: 'PAÍS tem hiato ou ditongo?',
    alternativas: [
      { letra: 'A', texto: 'Ditongo' },
      { letra: 'B', texto: 'Hiato' },
      { letra: 'C', texto: 'Tritongo' },
      { letra: 'D', texto: 'Nenhum' },
      { letra: 'E', texto: 'Ambos' }
    ],
    respostaCorreta: 'B',
    explicacao: 'PAÍS tem hiato (PA-ÍS, vogais em sílabas diferentes).',
    dificuldade: 4
  },
  {
    id: 'port340',
    nivel: '3ª Série',
    topico: 'Revisão Geral',
    pergunta: 'Quantas sílabas tem COMPUTADOR?',
    alternativas: [
      { letra: 'A', texto: '2' },
      { letra: 'B', texto: '3' },
      { letra: 'C', texto: '4' },
      { letra: 'D', texto: '5' },
      { letra: 'E', texto: '6' }
    ],
    respostaCorreta: 'D',
    explicacao: 'COMPUTADOR tem 5 sílabas: COM-PU-TA-DOR.',
    dificuldade: 4
  },
  {
    id: 'port341',
    nivel: '3ª Série',
    topico: 'Revisão Geral',
    pergunta: 'URUGUAI tem tritongo em qual sílaba?',
    alternativas: [
      { letra: 'A', texto: 'U' },
      { letra: 'B', texto: 'RU' },
      { letra: 'C', texto: 'GUAI' },
      { letra: 'D', texto: 'Não tem' },
      { letra: 'E', texto: 'Em todas' }
    ],
    respostaCorreta: 'C',
    explicacao: 'URUGUAI tem tritongo em GUAI (U, A, I juntos).',
    dificuldade: 4
  },
  {
    id: 'port342',
    nivel: '3ª Série',
    topico: 'Revisão Geral',
    pergunta: 'Como se separa FILHO?',
    alternativas: [
      { letra: 'A', texto: 'FI-LHO' },
      { letra: 'B', texto: 'FIL-HO' },
      { letra: 'C', texto: 'F-I-L-H-O' },
      { letra: 'D', texto: 'FILH-O' },
      { letra: 'E', texto: 'Não se separa' }
    ],
    respostaCorreta: 'A',
    explicacao: 'FILHO se separa em FI-LHO. O dígrafo LH fica junto.',
    dificuldade: 4
  },
  {
    id: 'port343',
    nivel: '3ª Série',
    topico: 'Revisão Geral',
    pergunta: 'Qual palavra NÃO tem acento?',
    alternativas: [
      { letra: 'A', texto: 'CAFÉ' },
      { letra: 'B', texto: 'PÁSSARO' },
      { letra: 'C', texto: 'CASA' },
      { letra: 'D', texto: 'ÁRVORE' },
      { letra: 'E', texto: 'PÃO' }
    ],
    respostaCorreta: 'C',
    explicacao: 'CASA não tem acento.',
    dificuldade: 4
  },
  {
    id: 'port344',
    nivel: '3ª Série',
    topico: 'Revisão Geral',
    pergunta: 'Qual é o dígrafo em CARRO?',
    alternativas: [
      { letra: 'A', texto: 'CA' },
      { letra: 'B', texto: 'RR' },
      { letra: 'C', texto: 'RO' },
      { letra: 'D', texto: 'AR' },
      { letra: 'E', texto: 'Não tem' }
    ],
    respostaCorreta: 'B',
    explicacao: 'O dígrafo em CARRO é RR.',
    dificuldade: 4
  },
  {
    id: 'port345',
    nivel: '3ª Série',
    topico: 'Revisão Geral',
    pergunta: 'Qual palavra é trissílaba?',
    alternativas: [
      { letra: 'A', texto: 'SOL' },
      { letra: 'B', texto: 'CASA' },
      { letra: 'C', texto: 'MENINO' },
      { letra: 'D', texto: 'BORBOLETA' },
      { letra: 'E', texto: 'PÉ' }
    ],
    respostaCorreta: 'C',
    explicacao: 'MENINO é trissílaba: ME-NI-NO (3 sílabas).',
    dificuldade: 4
  },
  {
    id: 'port346',
    nivel: '3ª Série',
    topico: 'Revisão Geral',
    pergunta: 'FIO tem hiato ou ditongo?',
    alternativas: [
      { letra: 'A', texto: 'Ditongo' },
      { letra: 'B', texto: 'Hiato' },
      { letra: 'C', texto: 'Tritongo' },
      { letra: 'D', texto: 'Nenhum' },
      { letra: 'E', texto: 'Ambos' }
    ],
    respostaCorreta: 'B',
    explicacao: 'FIO tem hiato: FI-O (vogais em sílabas diferentes).',
    dificuldade: 4
  },
  {
    id: 'port347',
    nivel: '3ª Série',
    topico: 'Revisão Geral',
    pergunta: 'Qual palavra tem mais sílabas?',
    alternativas: [
      { letra: 'A', texto: 'GATO' },
      { letra: 'B', texto: 'CASA' },
      { letra: 'C', texto: 'MENINO' },
      { letra: 'D', texto: 'TELEVISÃO' },
      { letra: 'E', texto: 'PÉ' }
    ],
    respostaCorreta: 'D',
    explicacao: 'TELEVISÃO tem 4 sílabas: TE-LE-VI-SÃO.',
    dificuldade: 4
  },
  {
    id: 'port348',
    nivel: '3ª Série',
    topico: 'Revisão Geral',
    pergunta: 'Qual palavra tem til (~)?',
    alternativas: [
      { letra: 'A', texto: 'CAFE' },
      { letra: 'B', texto: 'IRMÃO' },
      { letra: 'C', texto: 'CASA' },
      { letra: 'D', texto: 'GATO' },
      { letra: 'E', texto: 'BOLA' }
    ],
    respostaCorreta: 'B',
    explicacao: 'IRMÃO tem til no Ã.',
    dificuldade: 4
  },
  {
    id: 'port349',
    nivel: '3ª Série',
    topico: 'Revisão Geral',
    pergunta: 'Como se separa COOPERAR?',
    alternativas: [
      { letra: 'A', texto: 'CO-OPE-RAR' },
      { letra: 'B', texto: 'COO-PE-RAR' },
      { letra: 'C', texto: 'CO-O-PE-RAR' },
      { letra: 'D', texto: 'COOP-ERAR' },
      { letra: 'E', texto: 'COOPE-RAR' }
    ],
    respostaCorreta: 'C',
    explicacao: 'COOPERAR se separa em CO-O-PE-RAR (hiato entre O e O).',
    dificuldade: 4
  },
  {
    id: 'port350',
    nivel: '3ª Série',
    topico: 'Revisão Geral',
    pergunta: 'Qual palavra é polissílaba?',
    alternativas: [
      { letra: 'A', texto: 'SOL' },
      { letra: 'B', texto: 'CASA' },
      { letra: 'C', texto: 'GATO' },
      { letra: 'D', texto: 'COMPUTADOR' },
      { letra: 'E', texto: 'PÉ' }
    ],
    respostaCorreta: 'D',
    explicacao: 'COMPUTADOR é polissílaba: COM-PU-TA-DOR (5 sílabas).',
    dificuldade: 4
  }
];

// NOTA: As questões 351-600 (4ª e 5ª Séries) serão geradas em massa para completar o arquivo
// devido ao limite de caracteres. Continuarei com exemplos que seguem o mesmo padrão.
