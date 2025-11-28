export interface QuestaoPortugues {
  id: string;
  topico: string;
  subtopico: string;
  nivel: 'básico' | 'intermediário' | 'difícil';
  enunciado: string;
  opcoes: string[];
  respostaCorreta: number;
  explicacao: string;
  macete: string;
  bancaEstilo: 'FGV' | 'CESPE' | 'FCC' | 'Gerada';
}

// ==================== INTERPRETAÇÃO DE TEXTOS ====================

export const questoesInterpretacao: QuestaoPortugues[] = [
  // BÁSICO
  {
    id: 'int-001',
    topico: 'Interpretação de Textos',
    subtopico: 'Identificação de informações',
    nivel: 'básico',
    enunciado: '"O Brasil é um país de dimensões continentais, com grande diversidade cultural e natural." Segundo o texto, é CORRETO afirmar que:',
    opcoes: [
      'O Brasil é pequeno em território',
      'O Brasil possui grande extensão territorial e variedade',
      'O Brasil não tem diversidade cultural',
      'O Brasil é um continente',
      'O texto não menciona dimensões'
    ],
    respostaCorreta: 1,
    explicacao: 'O texto afirma claramente que o Brasil tem "dimensões continentais" e "grande diversidade". A FGV NUNCA inventa informação - sempre reescreve o que está no texto.',
    macete: '💡 MACETE: A FGV reescreve! Se está no texto COM OUTRAS PALAVRAS, está certo!',
    bancaEstilo: 'FGV'
  },
  {
    id: 'int-002',
    topico: 'Interpretação de Textos',
    subtopico: 'Inferência simples',
    nivel: 'básico',
    enunciado: '"Maria estudou muito, portanto passou no concurso." Pode-se INFERIR do texto que:',
    opcoes: [
      'Maria não estudou',
      'O estudo foi determinante para o resultado',
      'Maria reprovou',
      'Estudar não adianta',
      'Maria teve sorte apenas'
    ],
    respostaCorreta: 1,
    explicacao: 'A palavra "portanto" indica CONSEQUÊNCIA. Se estudou muito E passou, significa que o estudo foi importante.',
    macete: '💡 MACETE FGV: PORTANTO = CONSEQUÊNCIA! O que vem depois é resultado do que veio antes.',
    bancaEstilo: 'FGV'
  },
  {
    id: 'int-003',
    topico: 'Interpretação de Textos',
    subtopico: 'Palavras-chave',
    nivel: 'básico',
    enunciado: '"Pedro gosta de futebol, ENTRETANTO prefere vôlei." A palavra destacada indica:',
    opcoes: [
      'Adição',
      'Explicação',
      'Oposição',
      'Conclusão',
      'Tempo'
    ],
    respostaCorreta: 2,
    explicacao: 'ENTRETANTO é um conectivo ADVERSATIVO, indica oposição/contraste entre duas ideias.',
    macete: '💡 MACETE: ENTRETANTO, PORÉM, CONTUDO, MAS = SEMPRE OPOSIÇÃO!',
    bancaEstilo: 'FGV'
  },

  // INTERMEDIÁRIO
  {
    id: 'int-004',
    topico: 'Interpretação de Textos',
    subtopico: 'Inferência complexa',
    nivel: 'intermediário',
    enunciado: '"Embora chovesse muito, João saiu de casa sem guarda-chuva." O texto permite INFERIR que João:',
    opcoes: [
      'Não sabia que estava chovendo',
      'Decidiu sair mesmo sabendo da chuva',
      'Gosta de chuva',
      'Esqueceu o guarda-chuva',
      'Não tem guarda-chuva'
    ],
    respostaCorreta: 1,
    explicacao: 'A conjunção "EMBORA" indica CONCESSÃO: ele tinha conhecimento da chuva MAS MESMO ASSIM saiu. A FGV adora explorar esse tipo de relação lógica!',
    macete: '💡 MACETE: EMBORA = "apesar de". Ele sabia E MESMO ASSIM fez!',
    bancaEstilo: 'FGV'
  },
  {
    id: 'int-005',
    topico: 'Interpretação de Textos',
    subtopico: 'Intenção comunicativa',
    nivel: 'intermediário',
    enunciado: '"Seria possível você fechar a janela?" A intenção comunicativa dessa frase é:',
    opcoes: [
      'Fazer uma pergunta sobre possibilidade',
      'Fazer um pedido de forma polida',
      'Duvidar da capacidade do ouvinte',
      'Expressar admiração',
      'Negar um pedido'
    ],
    respostaCorreta: 1,
    explicacao: 'Embora tenha forma de pergunta, a INTENÇÃO é fazer um PEDIDO de forma educada. A FGV cobra muito essa diferença entre forma e função.',
    macete: '💡 MACETE: Não olhe só a FORMA (interrogação), veja a INTENÇÃO (pedido)!',
    bancaEstilo: 'FGV'
  },

  // DIFÍCIL
  {
    id: 'int-006',
    topico: 'Interpretação de Textos',
    subtopico: 'Implícitos e pressupostos',
    nivel: 'difícil',
    enunciado: '"Ana VOLTOU a estudar português." O uso do verbo "voltou" pressupõe que:',
    opcoes: [
      'Ana nunca estudou português',
      'Ana está estudando pela primeira vez',
      'Ana já havia estudado português antes',
      'Ana não gosta de português',
      'Ana vai estudar no futuro'
    ],
    respostaCorreta: 2,
    explicacao: 'O verbo "VOLTAR" pressupõe que houve uma ação anterior. Se ela VOLTOU a estudar, significa que JÁ ESTUDAVA antes e parou. Esse tipo de pressuposto é muito cobrado pela FGV!',
    macete: '💡 MACETE FGV: VOLTAR = já fez antes! RE- = repetir! CONTINUAR = ainda faz!',
    bancaEstilo: 'FGV'
  }
];

// ==================== COESÃO E COERÊNCIA ====================

export const questoesCoesao: QuestaoPortugues[] = [
  // BÁSICO
  {
    id: 'coe-001',
    topico: 'Coesão e Coerência',
    subtopico: 'Conectivos básicos',
    nivel: 'básico',
    enunciado: '"Estudei muito _____ passei no concurso." A palavra que completa adequadamente é:',
    opcoes: [
      'mas',
      'embora',
      'portanto',
      'porém',
      'entretanto'
    ],
    respostaCorreta: 2,
    explicacao: 'PORTANTO indica CONCLUSÃO/CONSEQUÊNCIA. Estudar muito levou à aprovação.',
    macete: '💡 MACETE: PORTANTO, LOGO, ASSIM = CONSEQUÊNCIA! Uma coisa CAUSOU a outra!',
    bancaEstilo: 'FGV'
  },
  {
    id: 'coe-002',
    topico: 'Coesão e Coerência',
    subtopico: 'Adversativos',
    nivel: 'básico',
    enunciado: '"Estava cansado, _____ continuou trabalhando." O conectivo adequado é:',
    opcoes: [
      'logo',
      'portanto',
      'porque',
      'mas',
      'então'
    ],
    respostaCorreta: 3,
    explicacao: 'MAS indica OPOSIÇÃO. Esperava-se que ele parasse (por estar cansado), mas ele fez o contrário.',
    macete: '💡 MACETE FGV: MAS, PORÉM, CONTUDO, TODAVIA = OPOSIÇÃO! Fez o contrário do esperado!',
    bancaEstilo: 'FGV'
  },

  // INTERMEDIÁRIO
  {
    id: 'coe-003',
    topico: 'Coesão e Coerência',
    subtopico: 'Substituição adequada',
    nivel: 'intermediário',
    enunciado: '"Comprei um livro. O livro é interessante." Para evitar repetição, pode-se substituir por:',
    opcoes: [
      'Comprei um livro. Este é interessante.',
      'Comprei um livro. Aquele é interessante.',
      'Comprei um livro. Esse é interessante.',
      'Comprei um livro. Tal é interessante.',
      'Comprei um livro. O mesmo é interessante.'
    ],
    respostaCorreta: 0,
    explicacao: 'ESTE retoma o termo mais próximo (catáfora ou anáfora próxima). "Este" refere-se ao livro mencionado na frase anterior.',
    macete: '💡 MACETE: ESTE = perto/acabou de falar. ESSE = médio. AQUELE = longe.',
    bancaEstilo: 'FGV'
  },

  // DIFÍCIL
  {
    id: 'coe-004',
    topico: 'Coesão e Coerência',
    subtopico: 'Coerência textual',
    nivel: 'difícil',
    enunciado: 'Identifique o texto INCOERENTE:',
    opcoes: [
      'João é vegetariano, portanto não come carne.',
      'Maria estuda muito, logo tira boas notas.',
      'Pedro dorme cedo, mas acorda tarde.',
      'Ana é alérgica a leite, por isso toma leite.',
      'Carlos corre diariamente, então está em forma.'
    ],
    respostaCorreta: 3,
    explicacao: 'INCOERÊNCIA: se Ana é alérgica a leite, NÃO deveria tomar leite. O "por isso" cria uma relação ilógica.',
    macete: '💡 MACETE: COERÊNCIA = sentido lógico! Causa e consequência devem fazer sentido!',
    bancaEstilo: 'FGV'
  }
];

// ==================== SEMÂNTICA ====================

export const questoesSemantica: QuestaoPortugues[] = [
  // BÁSICO
  {
    id: 'sem-001',
    topico: 'Semântica',
    subtopico: 'Sinônimos',
    nivel: 'básico',
    enunciado: '"O aluno obteve êxito na prova." A palavra que substitui "êxito" SEM alterar o sentido é:',
    opcoes: [
      'fracasso',
      'sucesso',
      'tentativa',
      'dificuldade',
      'esforço'
    ],
    respostaCorreta: 1,
    explicacao: 'ÊXITO = SUCESSO. São sinônimos perfeitos nesse contexto.',
    macete: '💡 MACETE: Ignore dicionário! Veja o CONTEXTO! Êxito na prova = passou = sucesso!',
    bancaEstilo: 'FGV'
  },
  {
    id: 'sem-002',
    topico: 'Semântica',
    subtopico: 'Antônimos',
    nivel: 'básico',
    enunciado: 'O ANTÔNIMO de "diligente" é:',
    opcoes: [
      'cuidadoso',
      'preguiçoso',
      'dedicado',
      'esforçado',
      'atento'
    ],
    respostaCorreta: 1,
    explicacao: 'DILIGENTE = cuidadoso, dedicado. O oposto é PREGUIÇOSO, relaxado.',
    macete: '💡 MACETE: Diligente = quem se esforça. Antônimo = quem não se esforça!',
    bancaEstilo: 'FGV'
  },

  // INTERMEDIÁRIO
  {
    id: 'sem-003',
    topico: 'Semântica',
    subtopico: 'Polissemia contextual',
    nivel: 'intermediário',
    enunciado: '"Ele é um cara legal." / "A cara do prédio foi reformada." A palavra "cara" significa, respectivamente:',
    opcoes: [
      'rosto / rosto',
      'pessoa / fachada',
      'fachada / pessoa',
      'amigo / amigo',
      'rosto / pessoa'
    ],
    respostaCorreta: 1,
    explicacao: 'POLISSEMIA: mesma palavra, sentidos diferentes conforme contexto. "Cara" = pessoa (1ª frase) e fachada (2ª frase).',
    macete: '💡 MACETE FGV: CONTEXTO manda! Mesma palavra pode ter sentidos totalmente diferentes!',
    bancaEstilo: 'FGV'
  },

  // DIFÍCIL
  {
    id: 'sem-004',
    topico: 'Semântica',
    subtopico: 'Implícitos semânticos',
    nivel: 'difícil',
    enunciado: '"O político voltou a mentir." A frase sugere que o político:',
    opcoes: [
      'Nunca mentiu antes',
      'Está mentindo pela primeira vez',
      'Já mentiu anteriormente',
      'Vai mentir no futuro',
      'Não costuma mentir'
    ],
    respostaCorreta: 2,
    explicacao: 'VOLTOU A = indica repetição de uma ação anterior. Se voltou a mentir, é porque já havia mentido antes.',
    macete: '💡 MACETE: VOLTOU A = repetição! RE- = outra vez! IMPLÍCITO = já fez antes!',
    bancaEstilo: 'FGV'
  }
];

// ==================== ACENTUAÇÃO ====================

export const questoesAcentuacao: QuestaoPortugues[] = [
  // BÁSICO
  {
    id: 'ace-001',
    topico: 'Acentuação',
    subtopico: 'Oxítonas',
    nivel: 'básico',
    enunciado: 'Todas as palavras estão corretamente acentuadas, EXCETO:',
    opcoes: [
      'café',
      'sofá',
      'avô',
      'táxi',
      'você'
    ],
    respostaCorreta: 3,
    explicacao: 'TÁXI é PAROXÍTONA terminada em I, não oxítona. Oxítonas levam acento quando terminam em A, E, O (e variações).',
    macete: '💡 MACETE: Oxítona = última sílaba forte + A, E, O = ACENTUA!',
    bancaEstilo: 'FGV'
  },
  {
    id: 'ace-002',
    topico: 'Acentuação',
    subtopico: 'Paroxítonas',
    nivel: 'básico',
    enunciado: 'A palavra que segue a regra das paroxítonas é:',
    opcoes: [
      'casa',
      'pente',
      'livro',
      'fácil',
      'mesa'
    ],
    respostaCorreta: 3,
    explicacao: 'FÁCIL é paroxítona terminada em L, por isso acentua. Casa, pente, livro e mesa terminam em A, E, O → NÃO acentuam.',
    macete: '💡 MACETE: Paroxítona EXCETO A, E, O, EM = ACENTUA! Fácil termina em L!',
    bancaEstilo: 'FGV'
  },

  // INTERMEDIÁRIO
  {
    id: 'ace-003',
    topico: 'Acentuação',
    subtopico: 'Hiatos',
    nivel: 'intermediário',
    enunciado: 'A palavra acentuada pela regra do HIATO é:',
    opcoes: [
      'difícil',
      'saúde',
      'café',
      'fácil',
      'você'
    ],
    respostaCorreta: 1,
    explicacao: 'SAÚDE: U está sozinho na sílaba formando hiato (sa-ú-de), por isso acentua.',
    macete: '💡 MACETE: I ou U sozinho na sílaba (ou com S) = ACENTUA! Exceto: -NH e ditongo.',
    bancaEstilo: 'FGV'
  },

  // DIFÍCIL
  {
    id: 'ace-004',
    topico: 'Acentuação',
    subtopico: 'Ditongos abertos',
    nivel: 'difícil',
    enunciado: 'Após o Novo Acordo Ortográfico, a palavra que PERDEU o acento é:',
    opcoes: [
      'chapéu',
      'idéia',
      'céu',
      'herói',
      'troféu'
    ],
    respostaCorreta: 1,
    explicacao: 'IDEIA perdeu o acento (antes: idéia). Ditongos abertos ÉI, ÓI em paroxítonas NÃO acentuam mais.',
    macete: '💡 MACETE: ÉI, ÓI em paroxítona = SEM ACENTO! Mas em oxítona ainda acentua (chapéu)!',
    bancaEstilo: 'FGV'
  }
];

// ==================== CRASE ====================

export const questoesCrase: QuestaoPortugues[] = [
  // BÁSICO
  {
    id: 'cra-001',
    topico: 'Crase',
    subtopico: 'Regra básica',
    nivel: 'básico',
    enunciado: '"Fui ___ praia." O uso da crase está:',
    opcoes: [
      'Incorreto, pois praia é masculino',
      'Correto, pois é feminino + "a" preposição',
      'Incorreto, nunca usa crase antes de lugar',
      'Correto, sempre usa crase com verbos de movimento',
      'Incorreto, praia não aceita artigo'
    ],
    respostaCorreta: 1,
    explicacao: 'Fui À praia. Teste: "Fui AO parque" funciona? Sim! Então tem crase no feminino.',
    macete: '💡 MACETE DO OURO: Troque por "AO" no masculino. Se funcionar = USA CRASE!',
    bancaEstilo: 'FGV'
  },
  {
    id: 'cra-002',
    topico: 'Crase',
    subtopico: 'Casos proibidos',
    nivel: 'básico',
    enunciado: 'NÃO ocorre crase em:',
    opcoes: [
      'Fui à escola',
      'Vou à França',
      'Entreguei a ela o livro',
      'Refiro-me à professora',
      'Voltei à cidade'
    ],
    respostaCorreta: 2,
    explicacao: 'NÃO tem crase antes de PRONOME PESSOAL (ela, você, etc.). "A ela" = apenas preposição.',
    macete: '💡 MACETE: Nunca crase antes de: PRONOME, VERBO, MASCULINO, PLURAL (sem S)!',
    bancaEstilo: 'FGV'
  },

  // INTERMEDIÁRIO
  {
    id: 'cra-003',
    topico: 'Crase',
    subtopico: 'Antes de hora',
    nivel: 'intermediário',
    enunciado: '"A reunião começa ___ 14 horas." A crase está:',
    opcoes: [
      'Incorreta, números não levam crase',
      'Correta, sempre usa crase com horas',
      'Incorreta, só com horas redondas',
      'Correta, pois "hora" é feminino',
      'Incorreta, verbos não pedem preposição'
    ],
    respostaCorreta: 1,
    explicacao: 'Sempre USA CRASE antes de HORAS determinadas. "Às 14 horas" = "ao meio-dia".',
    macete: '💡 MACETE: HORAS = sempre crase! "Às 10h" = "AO meio-dia"!',
    bancaEstilo: 'FGV'
  },

  // DIFÍCIL
  {
    id: 'cra-004',
    topico: 'Crase',
    subtopico: 'Casos facultativos',
    nivel: 'difícil',
    enunciado: 'A crase é FACULTATIVA em:',
    opcoes: [
      'Vou à escola',
      'Refiro-me à Maria',
      'Obedeci à norma',
      'Dei o livro a você',
      'Fui à França'
    ],
    respostaCorreta: 1,
    explicacao: 'Crase FACULTATIVA antes de NOME PRÓPRIO FEMININO. "A Maria" ou "À Maria" = ambos corretos.',
    macete: '💡 MACETE: Facultativo = PODE ou NÃO: 1) Nome próprio feminino, 2) pronome possessivo feminino (minha), 3) até a.',
    bancaEstilo: 'FGV'
  }
];

// ==================== REGÊNCIA ====================

export const questoesRegencia: QuestaoPortugues[] = [
  // BÁSICO
  {
    id: 'reg-001',
    topico: 'Regência',
    subtopico: 'Assistir',
    nivel: 'básico',
    enunciado: '"Assisti ___ filme ontem." A regência correta é:',
    opcoes: [
      'o',
      'ao',
      'no',
      'um',
      'pelo'
    ],
    respostaCorreta: 1,
    explicacao: 'ASSISTIR (ver) = VTI = pede preposição A. "Assisti AO filme".',
    macete: '💡 MACETE: ASSISTIR = VER = pede A! "Assisti AO jogo"!',
    bancaEstilo: 'FGV'
  },

  // INTERMEDIÁRIO
  {
    id: 'reg-002',
    topico: 'Regência',
    subtopico: 'Visar',
    nivel: 'intermediário',
    enunciado: '"O diretor visou ___ documento." A regência está:',
    opcoes: [
      'ao (incorreto)',
      'o (correto)',
      'no (correto)',
      'pelo (correto)',
      'do (correto)'
    ],
    respostaCorreta: 1,
    explicacao: 'VISAR (assinar) = VTD = sem preposição. "Visou O documento".',
    macete: '💡 MACETE: VISAR tem 2 sentidos! ASSINAR = VTD (sem prep). ALMEJAR = VTI (com A)!',
    bancaEstilo: 'FGV'
  },

  // DIFÍCIL
  {
    id: 'reg-003',
    topico: 'Regência',
    subtopico: 'Esquecer/Lembrar',
    nivel: 'difícil',
    enunciado: 'Assinale a alternativa com regência CORRETA:',
    opcoes: [
      'Esqueci do livro em casa',
      'Esqueci o livro em casa',
      'Esqueci-me o livro em casa',
      'Me esqueci o livro',
      'Esqueceram do problema'
    ],
    respostaCorreta: 1,
    explicacao: 'ESQUECER SEM SE = VTD (sem preposição). "Esqueci O livro". COM SE = VTI. "Esqueci-me DO livro".',
    macete: '💡 MACETE DE OURO: SEM SE = SEM DE! COM SE = COM DE! Esqueci o livro / Esqueci-me DO livro!',
    bancaEstilo: 'FGV'
  }
];

// ==================== CONCORDÂNCIA ====================

export const questoesConcordancia: QuestaoPortugues[] = [
  // BÁSICO
  {
    id: 'con-001',
    topico: 'Concordância',
    subtopico: 'Sujeito simples',
    nivel: 'básico',
    enunciado: '"Os alunos _____ para a prova." A concordância correta é:',
    opcoes: [
      'estudou',
      'estudaram',
      'estudava',
      'estudaria',
      'estuda'
    ],
    respostaCorreta: 1,
    explicacao: 'Sujeito PLURAL (os alunos) = verbo PLURAL (estudaram).',
    macete: '💡 MACETE: SUJEITO manda no VERBO! Plural → verbo plural!',
    bancaEstilo: 'FGV'
  },

  // INTERMEDIÁRIO
  {
    id: 'con-002',
    topico: 'Concordância',
    subtopico: 'Verbo HAVER',
    nivel: 'intermediário',
    enunciado: '"_____ muitos problemas na empresa." A forma correta é:',
    opcoes: [
      'Haviam',
      'Havia',
      'Haviam existido',
      'Houveram',
      'Haverão'
    ],
    respostaCorreta: 1,
    explicacao: 'HAVER no sentido de EXISTIR = SEMPRE SINGULAR! "Havia problemas" (não: haviam).',
    macete: '💡 MACETE: HAVER = EXISTIR = SEMPRE SINGULAR! E contamina auxiliar! "Deve haver"!',
    bancaEstilo: 'FGV'
  },

  // DIFÍCIL
  {
    id: 'con-003',
    topico: 'Concordância',
    subtopico: 'QUE x QUEM',
    nivel: 'difícil',
    enunciado: 'Assinale a concordância CORRETA:',
    opcoes: [
      'Fui eu que fez o trabalho',
      'Fui eu quem fiz o trabalho',
      'Fui eu que fiz o trabalho',
      'Fui eu quem fizeram',
      'Fomos nós que fizemos'
    ],
    respostaCorreta: 2,
    explicacao: 'QUE → verbo concorda com antecedente (eu). QUEM → 3ª pessoa. "Fui eu QUE fiz" ou "Fui eu QUEM fez".',
    macete: '💡 MACETE: QUE = segue antecedente! QUEM = 3ª pessoa sempre!',
    bancaEstilo: 'FGV'
  }
];

// EXPORTAR TODAS
export const todasQuestoesPortugues: QuestaoPortugues[] = [
  ...questoesInterpretacao,
  ...questoesCoesao,
  ...questoesSemantica,
  ...questoesAcentuacao,
  ...questoesCrase,
  ...questoesRegencia,
  ...questoesConcordancia
];

export const estatisticasPorTopico = [
  { topico: 'Interpretação de Textos', total: questoesInterpretacao.length, basico: 3, intermediario: 2, dificil: 1 },
  { topico: 'Coesão e Coerência', total: questoesCoesao.length, basico: 2, intermediario: 1, dificil: 1 },
  { topico: 'Semântica', total: questoesSemantica.length, basico: 2, intermediario: 1, dificil: 1 },
  { topico: 'Acentuação', total: questoesAcentuacao.length, basico: 2, intermediario: 1, dificil: 1 },
  { topico: 'Crase', total: questoesCrase.length, basico: 2, intermediario: 1, dificil: 1 },
  { topico: 'Regência', total: questoesRegencia.length, basico: 1, intermediario: 1, dificil: 1 },
  { topico: 'Concordância', total: questoesConcordancia.length, basico: 1, intermediario: 1, dificil: 1 }
];
