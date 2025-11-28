export interface Flashcard {
  id: string;
  categoria: string;
  materia: string;
  frente: string;
  verso: string;
  dificuldade: 'fácil' | 'médio' | 'difícil';
  tags: string[];
  vezesCerta: number;
  vezesErrada: number;
  ultimaRevisao?: Date;
  proximaRevisao?: Date;
  intervalo: number; // dias até próxima revisão
}

export const flashcardsPortugues: Flashcard[] = [
  // ACENTUAÇÃO
  {
    id: 'port-001',
    categoria: 'Português',
    materia: 'Acentuação',
    frente: 'Quando acentuar PAROXÍTONAS?',
    verso: 'EXCETO as terminadas em A(s), E(s), O(s), Em(s). Todas as outras são acentuadas!\n\nExemplos: fácil, hífen, álbum, júri\n\n💡 Macete: Paroxítona EXCETO AEO-EM = acentua!',
    dificuldade: 'médio',
    tags: ['acentuação', 'paroxítonas', 'regras'],
    vezesCerta: 0,
    vezesErrada: 0,
    intervalo: 1
  },
  {
    id: 'port-001b',
    categoria: 'Português',
    materia: 'Acentuação',
    frente: 'Quando acentuar OXÍTONAS?',
    verso: 'Terminadas em A(s), E(s), O(s), ÉM, ÉNS acentuam!\n\nExemplos: sofá, café, avô, também, parabéns\n\n💡 Macete: Oxítona AEO = acentua!',
    dificuldade: 'fácil',
    tags: ['acentuação', 'oxítonas', 'regras'],
    vezesCerta: 0,
    vezesErrada: 0,
    intervalo: 1
  },
  {
    id: 'port-002',
    categoria: 'Português',
    materia: 'Acentuação',
    frente: 'Regra do HIATO - quando acentuar I e U?',
    verso: 'Acentua quando I e U estão sozinhos na sílaba (ou com S)\n\nExemplos: baú, país, saúde, egoísmo\n\n❌ Exceções:\n• I + NH: rainha, bainha\n• Depois de ditongo em paroxítona: feiura\n\n💡 Macete: I e U sozinhos gritam por acento!',
    dificuldade: 'difícil',
    tags: ['acentuação', 'hiato', 'regras'],
    vezesCerta: 0,
    vezesErrada: 0,
    intervalo: 1
  },
  {
    id: 'port-003',
    categoria: 'Português',
    materia: 'Crase',
    frente: 'Como saber se tem CRASE?',
    verso: 'Troque "A" por "AO":\n\n✅ Se funcionar = TEM CRASE\n❌ Se não funcionar = NÃO TEM\n\nExemplo:\nVou À escola → Vou AO colégio ✅\nVou A pé → Vou AO pé ❌\n\n💡 Macete: AO = crase tá ON!',
    dificuldade: 'fácil',
    tags: ['crase', 'macete', 'regras'],
    vezesCerta: 0,
    vezesErrada: 0,
    intervalo: 1
  },
  {
    id: 'port-004',
    categoria: 'Português',
    materia: 'Regência',
    frente: 'VISAR - qual a regência correta?',
    verso: '2 significados, 2 regências:\n\n1️⃣ RUBRICAR = VTD (sem preposição)\n→ Visei o documento\n\n2️⃣ ALMEJAR = VTI (com "a")\n→ Viso ao cargo público\n\n💡 Macete: Rubrica é direto, objetivo é indireto!',
    dificuldade: 'médio',
    tags: ['regência', 'verbos', 'visar'],
    vezesCerta: 0,
    vezesErrada: 0,
    intervalo: 1
  },
  {
    id: 'port-005',
    categoria: 'Português',
    materia: 'Regência',
    frente: 'ESQUECER / LEMBRAR - com ou sem preposição?',
    verso: 'Depende do PRONOME:\n\n❌ SEM pronome = SEM preposição (VTD)\n→ Esqueci o livro\n→ Lembrei o fato\n\n✅ COM pronome = COM preposição "DE"\n→ Esqueci-me DO livro\n→ Lembrei-me DO fato\n\n💡 Macete: Com SE tem DE!',
    dificuldade: 'médio',
    tags: ['regência', 'verbos', 'pronomes'],
    vezesCerta: 0,
    vezesErrada: 0,
    intervalo: 1
  },
  {
    id: 'port-006',
    categoria: 'Português',
    materia: 'Concordância',
    frente: 'Verbo HAVER como EXISTIR - singular ou plural?',
    verso: 'SEMPRE SINGULAR!\n\n✅ Há muitos problemas\n✅ Havia várias pessoas\n✅ Deve haver soluções (contamina o auxiliar!)\n\n❌ Haviam pessoas ✗\n❌ Devem haver soluções ✗\n\n💡 Macete: HAVER = sempre singular!\nSe trocar por EXISTIR, aí concorda normal.',
    dificuldade: 'fácil',
    tags: ['concordância', 'haver', 'verbos'],
    vezesCerta: 0,
    vezesErrada: 0,
    intervalo: 1
  },
  {
    id: 'port-007',
    categoria: 'Português',
    materia: 'Concordância',
    frente: 'QUE x QUEM - como concordar?',
    verso: 'QUE → verbo concorda com ANTECEDENTE\n→ Fui eu que convidei\n→ Fomos nós que convidamos\n\nQUEM → verbo fica na 3ª PESSOA\n→ Fui eu quem convidou\n→ Fomos nós quem convidou\n\n💡 Macete:\nQUE segue o antecedente\nQUEM fica na terceira!',
    dificuldade: 'médio',
    tags: ['concordância', 'pronomes', 'que-quem'],
    vezesCerta: 0,
    vezesErrada: 0,
    intervalo: 1
  },
  {
    id: 'port-008',
    categoria: 'Português',
    materia: 'Verbos',
    frente: 'Correlação Verbal - SE pudesse ou puder?',
    verso: 'Duas regras de ouro:\n\n1️⃣ SE + SSE → RIA\n→ Se eu pudesse, faria\n→ Se ele estudasse, passaria\n\n2️⃣ SE + R → REI/RÁ\n→ Se eu puder, farei\n→ Quando ele vier, dirá\n\n💡 Macetes:\nPUDESSE-FARIA\nPUDER-FAREI',
    dificuldade: 'fácil',
    tags: ['verbos', 'correlação', 'subjuntivo'],
    vezesCerta: 0,
    vezesErrada: 0,
    intervalo: 1
  },
  {
    id: 'port-009',
    categoria: 'Português',
    materia: 'Verbos',
    frente: 'TER e VER - singular vs plural',
    verso: 'Diferença está no ACENTO:\n\n🔹 Singular (sem acento):\n→ Ele tem / Ele vem\n\n🔹 Plural (COM acento):\n→ Eles têm / Eles vêm\n\n💡 Macete: Plural tem dois risquinhos! ^^',
    dificuldade: 'fácil',
    tags: ['verbos', 'ter-ver', 'acentuação'],
    vezesCerta: 0,
    vezesErrada: 0,
    intervalo: 1
  },
  {
    id: 'port-010',
    categoria: 'Português',
    materia: 'Pontuação',
    frente: 'Quando a vírgula é PROIBIDA?',
    verso: 'NÃO separe o casal! 💑\n\n❌ Entre SUJEITO e VERBO\n❌ Entre VERBO e COMPLEMENTO\n❌ Entre NOME e COMPLEMENTO\n❌ Após conjunção SUBORDINATIVA\n\nRegra SuVeCA:\nSujeito + Verbo + Complemento + Adjuntos\n\n💡 Macete: Ordem direta não separa!',
    dificuldade: 'médio',
    tags: ['pontuação', 'vírgula', 'sintaxe'],
    vezesCerta: 0,
    vezesErrada: 0,
    intervalo: 1
  },
  {
    id: 'port-011',
    categoria: 'Português',
    materia: 'Sintaxe',
    frente: 'Como diferenciar ADJUNTO ADNOMINAL e COMPLEMENTO NOMINAL?',
    verso: 'ADJUNTO ADNOMINAL:\n✓ Sentido AGENTE (ativo)\n✓ Pode ser substituído por adjetivo\n→ O livro de Pedro (livro pedresco)\n\nCOMPLEMENTO NOMINAL:\n✓ Sentido PACIENTE (passivo)\n✓ Completa substantivo abstrato\n→ A destruição da cidade (cidade foi destruída)\n\n💡 Macete:\nCN é paciente! (sofre a ação)\nAdjunto é agente! (pratica)',
    dificuldade: 'difícil',
    tags: ['sintaxe', 'adjunto', 'complemento'],
    vezesCerta: 0,
    vezesErrada: 0,
    intervalo: 1
  },
  {
    id: 'port-012',
    categoria: 'Português',
    materia: 'Classificação SE',
    frente: 'SE apassivador ou indeterminação?',
    verso: 'Olhe o VERBO:\n\n✅ VTD + SE = APASSIVADOR (PA)\n→ Vendem-se casas\n→ Alugam-se salas\n\n✅ VTI ou VI + SE = INDETERMINAÇÃO (PIS)\n→ Vive-se bem aqui\n→ Precisa-se de ajuda\n\n💡 Macete:\nVTD+SE = passiva!\nVTI+SE = indeterminado!',
    dificuldade: 'médio',
    tags: ['sintaxe', 'se', 'vozes-verbais'],
    vezesCerta: 0,
    vezesErrada: 0,
    intervalo: 1
  },
  {
    id: 'port-013',
    categoria: 'Português',
    materia: 'Conjunções',
    frente: 'Diferença entre PORQUE, PORQUÊ, POR QUE e POR QUÊ?',
    verso: '1️⃣ PORQUE = resposta/causa\n→ Passei porque estudei\n\n2️⃣ POR QUE = pergunta/motivo\n→ Por que você estuda?\n\n3️⃣ POR QUÊ = fim de frase\n→ Você estuda por quê?\n\n4️⃣ PORQUÊ = substantivo (o motivo)\n→ Quero saber o porquê\n\n💡 Macete: O substantivo tem chapéu!',
    dificuldade: 'médio',
    tags: ['conjunções', 'porque', 'ortografia'],
    vezesCerta: 0,
    vezesErrada: 0,
    intervalo: 1
  },
  {
    id: 'port-014',
    categoria: 'Português',
    materia: 'Pronomes',
    frente: 'ESTE, ESSE ou AQUELE?',
    verso: 'TEMPO/ESPAÇO:\n\n📍 ESTE = perto/presente\n→ Este livro aqui comigo\n\n📍 ESSE = médio/passado recente\n→ Esse livro aí com você\n\n📍 AQUELE = longe/passado distante\n→ Aquele livro lá longe\n\nTEXTO:\nESTE = vai citar (catáfora)\nESSE = já citou (anáfora)\n\n💡 Macetes:\nESTE tá comigo\nESSE está aí\nAQUELE tá lá',
    dificuldade: 'fácil',
    tags: ['pronomes', 'demonstrativos'],
    vezesCerta: 0,
    vezesErrada: 0,
    intervalo: 1
  },
  {
    id: 'port-015',
    categoria: 'Português',
    materia: 'Pronomes',
    frente: 'CUJO - como usar corretamente?',
    verso: 'Regras do CUJO:\n\n✅ Indica POSSE\n✅ Vem entre 2 substantivos\n✅ NUNCA com artigo depois\n✅ Pode ter preposição antes\n\n❌ ERRADO:\n• cujo o, cuja a ✗\n\n✅ CERTO:\n→ O livro cujo autor morreu\n→ A casa a cujas janelas me referi\n\n💡 Macete: CUJO = NUNCA "cujo o"!',
    dificuldade: 'difícil',
    tags: ['pronomes', 'relativos', 'cujo'],
    vezesCerta: 0,
    vezesErrada: 0,
    intervalo: 1
  },
  // NOVOS FLASHCARDS BASEADOS NO PDF
  {
    id: 'port-016',
    categoria: 'Português',
    materia: 'Interpretação',
    frente: 'Como a FGV cobra interpretação de textos?',
    verso: 'MACETE PRINCIPAL:\n\n✅ FGV NUNCA inventa informação\n✅ Sempre REESCREVE o que está no texto\n✅ Foque em: inferência, relação lógica, intenção\n✅ SEMPRE volte ao trecho exato\n\nPalavras-chave:\n• PORTANTO = conclusão\n• ENTRETANTO = oposição\n• EMBORA = concessão\n\n💡 Macete: FGV reescreve! Se está no texto com outras palavras, está certo!',
    dificuldade: 'médio',
    tags: ['interpretação', 'fgv', 'macete'],
    vezesCerta: 0,
    vezesErrada: 0,
    intervalo: 1
  },
  {
    id: 'port-017',
    categoria: 'Português',
    materia: 'Coesão',
    frente: 'Diferença entre COESÃO e COERÊNCIA?',
    verso: 'COESÃO = conectivos (forma)\nCOERÊNCIA = sentido geral (conteúdo)\n\nTeste do Conectivo:\n→ Troque o conectivo\n→ Mudou o sentido? Então é essencial!\n\nDica FGV:\nBanca adora explorar ADVERSATIVOS:\n• MAS, PORÉM, CONTUDO, ENTRETANTO\n\n💡 Macete: Coesão LIGA, Coerência FAZ SENTIDO!',
    dificuldade: 'fácil',
    tags: ['coesão', 'coerência', 'conectivos'],
    vezesCerta: 0,
    vezesErrada: 0,
    intervalo: 1
  },
  {
    id: 'port-018',
    categoria: 'Português',
    materia: 'Semântica',
    frente: 'CONTEXTO ou DICIONÁRIO - qual usar?',
    verso: 'SEMPRE CONTEXTO!\n\nRegra FGV:\n→ Ignore significado isolado do dicionário\n→ Considere SEMPRE o contexto\n\nExemplo:\n"Cara" pode ser:\n• Rosto (Lavei a cara)\n• Pessoa (Ele é um cara legal)\n• Fachada (A cara do prédio)\n\nPerguntas sobre "implícito" = \nInferência + vocabulário\n\n💡 Macete: CONTEXTO > dicionário SEMPRE!',
    dificuldade: 'médio',
    tags: ['semântica', 'contexto', 'polissemia'],
    vezesCerta: 0,
    vezesErrada: 0,
    intervalo: 1
  },
  {
    id: 'port-019',
    categoria: 'Português',
    materia: 'Crase - Teste Definitivo',
    frente: 'MACETE DO OURO da Crase - qual é?',
    verso: 'TESTE DEFINITIVO:\n\nTroque "A" por "AO" no masculino\n\n✅ Se funcionar = TEM CRASE!\n❌ Se não funcionar = SEM CRASE\n\nExemplo:\nVou ___ escola\n→ Vou AO colégio ✓\n→ Então: Vou À escola ✓\n\nVou ___ pé\n→ Vou AO pé ✗\n→ Então: Vou A pé ✓\n\n💡 Macete: AO funciona = crase tá ON!',
    dificuldade: 'fácil',
    tags: ['crase', 'macete', 'teste'],
    vezesCerta: 0,
    vezesErrada: 0,
    intervalo: 1
  },
  {
    id: 'port-020',
    categoria: 'Português',
    materia: 'Crase - Horas',
    frente: 'Crase antes de HORAS - usa ou não?',
    verso: 'SEMPRE USA CRASE!\n\nExemplos:\n→ Às 14 horas ✓\n→ À meia-noite ✓\n→ Às 8h da manhã ✓\n\nTeste:\n"Às 10h" = "AO meio-dia"\n→ Funciona! Então tem crase!\n\n💡 Macete: HORAS = sempre crase! É lei!',
    dificuldade: 'fácil',
    tags: ['crase', 'horas', 'regra'],
    vezesCerta: 0,
    vezesErrada: 0,
    intervalo: 1
  },
  {
    id: 'port-021',
    categoria: 'Português',
    materia: 'Regência - VISAR',
    frente: 'VISAR - tem preposição ou não?',
    verso: 'Depende do SENTIDO!\n\n1️⃣ VISAR = ASSINAR/DAR VISTO\n→ VTD (sem preposição)\n→ O diretor visou O documento\n\n2️⃣ VISAR = ALMEJAR/PRETENDER\n→ VTI (com preposição A)\n→ Viso AO cargo público\n\n💡 Macete: RUBRICA é direta! OBJETIVO é indireto!',
    dificuldade: 'médio',
    tags: ['regência', 'visar', 'verbos'],
    vezesCerta: 0,
    vezesErrada: 0,
    intervalo: 1
  },
  {
    id: 'port-022',
    categoria: 'Português',
    materia: 'Regência - ESQUECER/LEMBRAR',
    frente: 'ESQUECER/LEMBRAR - a regra definitiva?',
    verso: 'REGRA DE OURO:\n\nSEM SE = SEM DE\n→ Esqueci O livro\n→ Lembrei O fato\n\nCOM SE = COM DE\n→ Esqueci-me DO livro\n→ Lembrei-me DO fato\n\nNunca misture:\n✗ Esqueci do livro (ERRADO!)\n✗ Esqueci-me o livro (ERRADO!)\n\n💡 Macete MATADOR: SEM SE = SEM DE / COM SE = COM DE!',
    dificuldade: 'difícil',
    tags: ['regência', 'esquecer', 'lembrar'],
    vezesCerta: 0,
    vezesErrada: 0,
    intervalo: 1
  },
  {
    id: 'port-023',
    categoria: 'Português',
    materia: 'Concordância - HAVER',
    frente: 'Verbo HAVER no sentido de EXISTIR - singular ou plural?',
    verso: 'SEMPRE SINGULAR!\n\n✓ Há muitos problemas (não: Haviam)\n✓ Havia pessoas (não: Haviam)\n✓ Houve festas (não: Houveram)\n\nE CONTAMINA o auxiliar:\n✓ Deve haver erros (não: Devem)\n✓ Pode haver problemas (não: Podem)\n\nMas se trocar por EXISTIR:\n✓ Existem problemas (aí concorda!)\n\n💡 Macete: HAVER = sempre singular! E contamina auxiliar!',
    dificuldade: 'médio',
    tags: ['concordância', 'haver', 'verbo'],
    vezesCerta: 0,
    vezesErrada: 0,
    intervalo: 1
  },
  {
    id: 'port-024',
    categoria: 'Português',
    materia: 'Interpretação - VOLTOU A',
    frente: 'Quando um texto diz "VOLTOU A fazer algo", o que pressupõe?',
    verso: 'Pressupõe que JÁ FEZ ANTES!\n\n"Ana VOLTOU a estudar"\n→ Ela JÁ ESTUDAVA antes e parou\n→ Agora começou de novo\n\nCompare:\n• VOLTOU A = já fez antes\n• COMEÇOU A = primeira vez\n• CONTINUA A = ainda faz\n\nFGV adora cobrar implícitos!\n\n💡 Macete: VOLTOU = repetição! RE- = fazer de novo!',
    dificuldade: 'difícil',
    tags: ['interpretação', 'implícitos', 'verbos'],
    vezesCerta: 0,
    vezesErrada: 0,
    intervalo: 1
  },
  {
    id: 'port-025',
    categoria: 'Português',
    materia: 'Pontuação',
    frente: 'Quando a vírgula é PROIBIDA?',
    verso: 'NÃO separe o casal! 💑\n\n❌ Entre SUJEITO e VERBO\n❌ Entre VERBO e COMPLEMENTO\n❌ Entre NOME e COMPLEMENTO\n❌ Após conjunção SUBORDINATIVA\n\nRegra SuVeCA:\nSujeito + Verbo + Complemento + Adjuntos\n\nExemplo ERRADO:\n✗ O aluno, passou (NO!)\n✓ O aluno passou (SIM!)\n\n💡 Macete: Ordem direta NÃO separa! Casal junto!',
    dificuldade: 'médio',
    tags: ['pontuação', 'vírgula', 'sintaxe'],
    vezesCerta: 0,
    vezesErrada: 0,
    intervalo: 1
  }
];

export const flashcardsMatematica: Flashcard[] = [
  {
    id: 'mat-001',
    categoria: 'Matemática',
    materia: 'Regra de Três',
    frente: 'Como identificar regra de três DIRETA ou INVERSA?',
    verso: 'Faça a pergunta:\n\n✅ DIRETA: "Se aumenta X, aumenta Y?"\n→ Mesma direção\n→ Multiplica cruzado normal\n\n✅ INVERSA: "Se aumenta X, diminui Y?"\n→ Direção oposta\n→ Inverte uma razão\n\n💡 Macete: Mais trabalhadores = menos dias (INVERSA)',
    dificuldade: 'fácil',
    tags: ['regra-de-três', 'proporção'],
    vezesCerta: 0,
    vezesErrada: 0,
    intervalo: 1
  },
  {
    id: 'mat-002',
    categoria: 'Matemática',
    materia: 'Porcentagem',
    frente: 'Como calcular 15% de 240?',
    verso: 'Método 1: Multiplicação\n240 × 0,15 = 36\n\nMétodo 2: Fração\n240 × (15/100) = 36\n\nMétodo 3: Decomposição\n10% = 24\n5% = 12\n15% = 24 + 12 = 36\n\n💡 Macete: Porcentagem = dividir por 100!',
    dificuldade: 'fácil',
    tags: ['porcentagem', 'cálculo'],
    vezesCerta: 0,
    vezesErrada: 0,
    intervalo: 1
  },
  {
    id: 'mat-003',
    categoria: 'Matemática',
    materia: 'Geometria',
    frente: 'Área do CÍRCULO - fórmula?',
    verso: 'A = π × r²\n\nOnde:\n• π (pi) ≈ 3,14\n• r = raio\n\nExemplo:\nRaio = 5cm\nA = 3,14 × 5²\nA = 3,14 × 25\nA = 78,5 cm²\n\n💡 Macete: Pi r quadrado!',
    dificuldade: 'fácil',
    tags: ['geometria', 'área', 'círculo'],
    vezesCerta: 0,
    vezesErrada: 0,
    intervalo: 1
  },
  {
    id: 'mat-004',
    categoria: 'Matemática',
    materia: 'Equações',
    frente: 'Como resolver equação do 2º grau?',
    verso: 'Fórmula de Bhaskara:\n\nax² + bx + c = 0\n\nΔ = b² - 4ac\n\nx = (-b ± √Δ) / 2a\n\nExemplo: x² - 5x + 6 = 0\na=1, b=-5, c=6\nΔ = 25 - 24 = 1\nx = (5 ± 1)/2\nx₁ = 3, x₂ = 2\n\n💡 Macete: Delta é o discriminante!',
    dificuldade: 'médio',
    tags: ['equações', 'bhaskara', 'álgebra'],
    vezesCerta: 0,
    vezesErrada: 0,
    intervalo: 1
  },
  {
    id: 'mat-005',
    categoria: 'Matemática',
    materia: 'Trigonometria',
    frente: 'Seno, Cosseno e Tangente - qual é qual?',
    verso: 'No triângulo retângulo:\n\nSEN = cateto oposto / hipotenusa\nCOS = cateto adjacente / hipotenusa\nTAN = cateto oposto / adjacente\n\nÂngulos especiais:\n30°: sen=1/2, cos=√3/2, tan=√3/3\n45°: sen=√2/2, cos=√2/2, tan=1\n60°: sen=√3/2, cos=1/2, tan=√3\n\n💡 Macete: SOH-CAH-TOA',
    dificuldade: 'médio',
    tags: ['trigonometria', 'seno', 'cosseno'],
    vezesCerta: 0,
    vezesErrada: 0,
    intervalo: 1
  }
];

export const flashcardsDireito: Flashcard[] = [
  {
    id: 'dir-001',
    categoria: 'Direito',
    materia: 'Constitucional',
    frente: 'Quantos Senadores cada Estado elege?',
    verso: 'SEMPRE 3 Senadores por Estado!\n\n✅ Total: 81 Senadores\n→ 26 Estados × 3 = 78\n→ 1 DF × 3 = 3\n\nMandato: 8 anos\nRenovação: 1/3 e 2/3 alternadamente\n\n💡 Macete: 3 é o número mágico do Senado!',
    dificuldade: 'fácil',
    tags: ['constitucional', 'senado', 'legislativo'],
    vezesCerta: 0,
    vezesErrada: 0,
    intervalo: 1
  },
  {
    id: 'dir-002',
    categoria: 'Direito',
    materia: 'Constitucional',
    frente: 'Quorum para Emenda Constitucional?',
    verso: 'Aprovação em 2 TURNOS:\n\n✅ 3/5 dos membros de CADA Casa\n\nCâmara: 3/5 de 513 = 308 votos\nSenado: 3/5 de 81 = 49 votos\n\nNÃO pode:\n• Durante intervenção federal\n• Durante estado de defesa\n• Durante estado de sítio\n\n💡 Macete: 3/5 em DOIS turnos!',
    dificuldade: 'médio',
    tags: ['constitucional', 'emendas', 'quorum'],
    vezesCerta: 0,
    vezesErrada: 0,
    intervalo: 1
  },
  {
    id: 'dir-003',
    categoria: 'Direito',
    materia: 'Administrativo',
    frente: 'Princípios da Administração Pública (LIMPE)?',
    verso: 'LIMPE:\n\n✅ L = Legalidade\n✅ I = Impessoalidade\n✅ M = Moralidade\n✅ P = Publicidade\n✅ E = Eficiência\n\nEstão no Art. 37 da CF/88\n\n💡 Macete: LIMPE a administração!',
    dificuldade: 'fácil',
    tags: ['administrativo', 'princípios', 'limpe'],
    vezesCerta: 0,
    vezesErrada: 0,
    intervalo: 1
  },
  {
    id: 'dir-004',
    categoria: 'Direito',
    materia: 'Penal',
    frente: 'Diferença entre DOLO e CULPA?',
    verso: 'DOLO = QUERER\n→ Consciência + vontade\n→ "Eu quis fazer"\n→ Pena maior\n\nCULPA = DESCUIDO\n→ Imprudência, negligência, imperícia\n→ "Não quis, mas deveria ter previsto"\n→ Pena menor\n\n💡 Macete:\nDolo = Doloso quis!\nCulpa = Culpado descuidou!',
    dificuldade: 'fácil',
    tags: ['penal', 'dolo', 'culpa'],
    vezesCerta: 0,
    vezesErrada: 0,
    intervalo: 1
  },
  {
    id: 'dir-005',
    categoria: 'Direito',
    materia: 'Civil',
    frente: 'Quando começa a PERSONALIDADE CIVIL?',
    verso: 'Do NASCIMENTO com VIDA!\n\nArt. 2º do CC:\n"A personalidade civil da pessoa começa do nascimento com vida"\n\nMas...\n⚠️ A lei protege os direitos do nascituro desde a concepção\n\n💡 Macete: Nasce = pessoa!',
    dificuldade: 'fácil',
    tags: ['civil', 'personalidade', 'código-civil'],
    vezesCerta: 0,
    vezesErrada: 0,
    intervalo: 1
  }
];

export const todasFlashcards: Flashcard[] = [
  ...flashcardsPortugues,
  ...flashcardsMatematica,
  ...flashcardsDireito
];

export const categoriasFlashcards = [
  { nome: 'Português', total: flashcardsPortugues.length, cor: 'blue' },
  { nome: 'Matemática', total: flashcardsMatematica.length, cor: 'green' },
  { nome: 'Direito', total: flashcardsDireito.length, cor: 'purple' }
];
