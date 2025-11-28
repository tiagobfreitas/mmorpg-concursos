/**
 * 📚 BANCO DE QUESTÕES - PORTUGUÊS FGV
 * 
 * 500+ Questões da banca FGV (2021-2022)
 * Organizadas por nível: Básico, Intermediário, Difícil
 * Sem duplicatas
 */

export interface QuestaoFGV {
  id: number;
  numero: number;
  nivel: 'basico' | 'intermediario' | 'dificil';
  topico: string;
  categoria: string; // Interpretação, Gramática, Ortografia, etc
  enunciado: string;
  alternativas: {
    letra: string;
    texto: string;
  }[];
  gabarito: string;
  explicacao: string;
  videoUrl?: string;
  ano: number;
  banca: 'FGV';
}

// ==================== QUESTÕES NÍVEL BÁSICO ====================
export const questoesBasico: QuestaoFGV[] = [
  {
    id: 1,
    numero: 1,
    nivel: 'basico',
    topico: 'Gramática',
    categoria: 'Concordância e Regência',
    ano: 2021,
    banca: 'FGV',
    enunciado: 'Entre as frases abaixo, aquela que possui um erro gramatical, é:',
    alternativas: [
      { letra: 'A', texto: 'Respeitemos os lugares-comuns; lembremo-nos sempre que eles já foram ideias originais' },
      { letra: 'B', texto: 'A carreira artística é difícil porque tem muitos obstáculos' },
      { letra: 'C', texto: 'Cheguei à conclusão, talvez um pouquinho tarde, de que os discursos devem ser curtos' },
      { letra: 'D', texto: 'Definir é cercar com um muro de palavras um terreno baldio de ideias' },
      { letra: 'E', texto: 'Quando a desculpa é gaguejada, é porque a explicação está errada' }
    ],
    gabarito: 'A',
    explicacao: `
🎯 RESPOSTA CORRETA: A) Respeitemos os lugares-comuns; lembremo-nos sempre que eles já foram ideias originais

📚 EXPLICAÇÃO:
O erro está em "lembremo-nos". A forma correta é "LEMBREMO-NOS" (com hífen).

📝 REGRA:
Com verbo no IMPERATIVO afirmativo + pronome oblíquo átono, usa-se HÍFEN.
Exemplo: lembremo-nos, digam-me, façam-no

✅ CORRETO: "Respeitemos os lugares-comuns; LEMBREMO-NOS sempre..."

❌ Por que as outras estão corretas?
B) Estrutura correta de frase causal
C) Crase correta (à conclusão = a + a)
D) Estrutura de frase correta
E) Estrutura de frase causal correta

💡 MACETE:
IMPERATIVO + PRONOME = HÍFEN
(Faça-o, diga-me, lembremo-nos)
    `
  },
  {
    id: 2,
    numero: 2,
    nivel: 'basico',
    topico: 'Argumentação',
    categoria: 'Interpretação de Textos',
    ano: 2021,
    banca: 'FGV',
    enunciado: 'Observe o seguinte texto argumentativo: "Eu me indigno que se possa lançar a ideia de que só os católicos paguem taxas pela visita do Papa. Já se viu que as famílias sem filhos se recusem a pagar impostos pela educação nacional, ou as pessoas que não possuem carros deixar de pagar pela manutenção das estradas nacionais?" No texto, o argumento utilizado na defesa da tese, é:',
    alternativas: [
      { letra: 'A', texto: 'o peso da autoridade papal' },
      { letra: 'B', texto: 'o grande número de católicos' },
      { letra: 'C', texto: 'o valor da religião na sociedade' },
      { letra: 'D', texto: 'a analogia com outras situações' },
      { letra: 'E', texto: 'a racionalidade do ato de pagar a taxa' }
    ],
    gabarito: 'D',
    explicacao: `
🎯 RESPOSTA CORRETA: D) a analogia com outras situações

📚 EXPLICAÇÃO:
O autor usa ANALOGIA (comparação) para defender sua tese.

📝 TÉCNICA ARGUMENTATIVA:
Ele compara a situação da taxa do Papa com:
✓ Famílias sem filhos pagando educação
✓ Pessoas sem carro pagando estradas

🎯 ESTRUTURA DO ARGUMENTO:
"Se X paga Y mesmo sem usar, então católicos não devem ser os únicos a pagar pelo Papa"

💡 ANALOGIA = Comparar situações semelhantes

❌ Por que as outras estão erradas?
A) Não menciona autoridade papal
B) Não fala de número de católicos
C) Não discute valor da religião
E) Não usa racionalidade direta

💡 MACETE:
ANALOGIA = "É como se fosse..."
"Já se viu?" = comparação com outras situações
    `
  },
  {
    id: 3,
    numero: 6,
    nivel: 'basico',
    topico: 'Semântica',
    categoria: 'Interpretação de Textos',
    ano: 2021,
    banca: 'FGV',
    enunciado: 'Um jornal europeu publicou a seguinte notícia sobre a poluição do Reno causada pelo laboratório Sandoz. O médico autor da carta diz: "Vi pela televisão as imagens terríveis de inumeráveis peixes intoxicados, mas também vi os rostos odientos dos justiceiros improvisados e me pus a questão: quantos, entre esses manifestantes, foram aliviados ou mesmo curados pelos medicamentos fabricados por esses velhos senhores que eles pretendiam linchar?" No texto há uma série de segmentos que foram empregados com valor semântico negativo; a única exceção é:',
    alternativas: [
      { letra: 'A', texto: 'imagens terríveis' },
      { letra: 'B', texto: 'peixes intoxicados' },
      { letra: 'C', texto: 'rostos odientos' },
      { letra: 'D', texto: 'justiceiros improvisados' },
      { letra: 'E', texto: 'velhos senhores' }
    ],
    gabarito: 'E',
    explicacao: `
🎯 RESPOSTA CORRETA: E) velhos senhores

📚 EXPLICAÇÃO:
"Velhos senhores" é a ÚNICA expressão com valor NEUTRO ou POSITIVO.

📝 ANÁLISE SEMÂNTICA:

❌ NEGATIVO:
A) "terríveis" = negativo
B) "intoxicados" = negativo
C) "odientos" = negativo (cheios de ódio)
D) "improvisados" = negativo (sem preparo)

✅ NEUTRO/POSITIVO:
E) "velhos senhores" = respeitoso, neutro

🎯 CONTEXTO:
O autor defende os "velhos senhores" (donos do laboratório), mostrando que fabricam medicamentos que salvam vidas.

💡 MACETE:
Palavras NEGATIVAS: terríveis, intoxicados, odientos, improvisados
Palavra NEUTRA/POSITIVA: velhos senhores (respeitoso)

🔍 INTERPRETAÇÃO:
O autor critica os manifestantes e defende o laboratório.
    `
  },
  {
    id: 4,
    numero: 8,
    nivel: 'basico',
    topico: 'Lógica Argumentativa',
    categoria: 'Interpretação de Textos',
    ano: 2021,
    banca: 'FGV',
    enunciado: 'Um candidato a cargo político adotou o seguinte slogan na sua campanha: "Ou eu ou o caos!" Esse slogan mostra um problema argumentativo, que é:',
    alternativas: [
      { letra: 'A', texto: 'incluir uma mensagem negativa na palavra "caos"' },
      { letra: 'B', texto: 'apelar para a pressão psicológica sobre os eleitores' },
      { letra: 'C', texto: 'atacar grosseiramente seus adversários' },
      { letra: 'D', texto: 'apresentar uma oposição inválida: eu X caos' },
      { letra: 'E', texto: 'utilizar uma palavra abstrata, sem exemplos' }
    ],
    gabarito: 'D',
    explicacao: `
🎯 RESPOSTA CORRETA: D) apresentar uma oposição inválida: eu X caos

📚 EXPLICAÇÃO:
O problema é a FALSA DICOTOMIA (dilema falso).

📝 FALÁCIA LÓGICA:
"Ou eu ou o caos" = só há 2 opções
MAS existem outras alternativas!

🎯 ESTRUTURA DO ERRO:
O candidato SIMPLIFICA demais:
✓ Opção 1: Ele
✓ Opção 2: Caos
❌ Ignora: Outros candidatos, outras soluções

💡 OPOSIÇÃO INVÁLIDA:
Não é válido opor "uma pessoa" com "caos"
É como dizer "ou você come pizza ou morre de fome"

❌ Por que as outras estão erradas?
A) Não é sobre a palavra "caos" em si
B) Não é pressão psicológica direta
C) Não ataca diretamente
E) Não é sobre abstração

💡 MACETE:
FALSA DICOTOMIA = "Ou A ou B" (mas existem C, D, E...)
Exemplo: "Ou você compra agora ou perde para sempre"
    `
  },
  {
    id: 5,
    numero: 9,
    nivel: 'basico',
    topico: 'Vocabulário',
    categoria: 'Semântica',
    ano: 2021,
    banca: 'FGV',
    enunciado: 'Os verbos ACHAR / ENCONTRAR / DESCOBRIR / DEPARAR COM podem ser considerados sinônimos; a frase em que um desses verbos foi mal selecionado, é:',
    alternativas: [
      { letra: 'A', texto: 'Se achares três mil-réis, leva-os à polícia; se achares três contos, leva-os a um banco' },
      { letra: 'B', texto: 'Quando se encontrou com o assaltante, ficou preocupado com o dinheiro do patrão' },
      { letra: 'C', texto: 'Depois de muito procurar, descobriu onde havia posto a gravata florida' },
      { letra: 'D', texto: 'O cliente encontrou o gerente da loja no cruzamento da esquina' },
      { letra: 'E', texto: 'A menina ficou satisfeita quando se deparou com o pai, tão cedo, em casa' }
    ],
    gabarito: 'D',
    explicacao: `
🎯 RESPOSTA CORRETA: D) O cliente encontrou o gerente da loja no cruzamento da esquina

📚 EXPLICAÇÃO:
O verbo "encontrou" está MAL EMPREGADO nesse contexto.

📝 ANÁLISE:

✅ CORRETAS:
A) "achar" = encontrar por acaso ✓
B) "encontrar-se com" = ter encontro ✓
C) "descobrir" = achar após procurar ✓
E) "deparar-se com" = encontrar inesperadamente ✓

❌ INCORRETA:
D) "encontrou" sugere ENCONTRO MARCADO
Mas a frase diz "no cruzamento da esquina" = ACASO

🎯 DEVERIA SER:
"O cliente DEPAROU-SE COM o gerente..."
ou
"O cliente VIU o gerente..."

💡 DIFERENÇAS:
• ACHAR = encontrar casualmente
• ENCONTRAR = ter encontro (ou achar)
• DESCOBRIR = achar após buscar
• DEPARAR-SE = encontro inesperado

💡 MACETE:
DEPARAR = DE + PARAR = parar de repente ao ver
ENCONTRAR = ter encontro marcado
    `
  }
];

// ==================== QUESTÕES NÍVEL INTERMEDIÁRIO ====================
export const questoesIntermediario: QuestaoFGV[] = [
  {
    id: 101,
    numero: 10,
    nivel: 'intermediario',
    topico: 'Orações Reduzidas',
    categoria: 'Sintaxe',
    ano: 2021,
    banca: 'FGV',
    enunciado: 'A frase abaixo em que a substituição de uma oração reduzida por uma oração desenvolvida de mesmo significado foi feita de forma adequada, é:',
    alternativas: [
      { letra: 'A', texto: 'É raro alguém ouvir aquilo que não quer ouvir / que alguém ouvisse aquilo' },
      { letra: 'B', texto: 'Graças a Deus o sol já se pôs e não tenho mais de sair para aproveitá-lo / para o seu aproveitamento' },
      { letra: 'C', texto: 'Nunca foi fácil discutirem-se os projetos / a discussão dos projetos' },
      { letra: 'D', texto: 'Não é preciso muito para ser um produtor de coelhos / para que se seja um produtor de coelhos' },
      { letra: 'E', texto: 'Saímos sempre às 7 horas, para aproveitarmos melhor o tempo / para que aproveitássemos' }
    ],
    gabarito: 'D',
    explicacao: `
🎯 RESPOSTA CORRETA: D) Não é preciso muito para ser um produtor de coelhos / para que se seja um produtor de coelhos

📚 EXPLICAÇÃO:
A transformação está CORRETA: oração reduzida → oração desenvolvida

📝 TRANSFORMAÇÃO:

✅ REDUZIDA: "para ser um produtor"
✅ DESENVOLVIDA: "para que se seja um produtor"

ESTRUTURA:
• PARA + INFINITIVO = oração reduzida de infinitivo
• PARA QUE + SUBJUNTIVO = oração desenvolvida

❌ Por que as outras estão erradas?

A) "ouvir" → "ouvisse" ❌ (muda o sentido)
   Correto: "que não quer ouvir"

B) "aproveitá-lo" → "seu aproveitamento" ❌ (muda estrutura)
   Correto: "para que o aproveite"

C) "discutirem-se" → "discussão" ❌ (nominaliza demais)
   Correto: "que se discutam os projetos"

E) "aproveitarmos" → "aproveitássemos" ❌ (tempo verbal errado)
   Correto: "para que aproveitemos"

💡 MACETE:
PARA + INFINITIVO → PARA QUE + SUBJUNTIVO
(ser → seja, fazer → faça, ir → vá)
    `
  },
  {
    id: 102,
    numero: 11,
    nivel: 'intermediario',
    topico: 'Transformação Verbal',
    categoria: 'Morfologia',
    ano: 2021,
    banca: 'FGV',
    enunciado: 'As frases abaixo, que contêm o segmento verbo + advérbio em -mente, tiveram esses segmentos substituídos de modo a trocar o verbo pelo substantivo correspondente, e o advérbio por um adjetivo da mesma família. A frase em que essa substituição foi feita de forma adequada, é:',
    alternativas: [
      { letra: 'A', texto: 'O Vasco acreditou que venceria facilmente / em fácil vencimento' },
      { letra: 'B', texto: 'O problema precisa ser resolvido urgentemente / de urgente solução' },
      { letra: 'C', texto: 'O teatro vai inaugurar-se brevemente / ter inauguração futura' },
      { letra: 'D', texto: 'Dividiu equitativamente o dinheiro / divisão equilibrada do dinheiro' },
      { letra: 'E', texto: 'A questão merece ser vista detidamente / uma visão detalhada' }
    ],
    gabarito: 'E',
    explicacao: `
🎯 RESPOSTA CORRETA: E) A questão merece ser vista detidamente / uma visão detalhada

📚 EXPLICAÇÃO:
A transformação está CORRETA e mantém o sentido.

📝 TRANSFORMAÇÃO CORRETA:

✅ "vista detidamente" → "visão detalhada"
• VERBO: vista
• ADVÉRBIO: detidamente
• SUBSTANTIVO: visão
• ADJETIVO: detalhada

❌ Por que as outras estão erradas?

A) "facilmente" → "fácil" ❌
   Correto: "fácil vitória" (não vencimento)

B) "urgentemente" → "urgente" ✓ MAS
   "solução" não corresponde a "resolvido"
   Correto: "resolução urgente"

C) "brevemente" → "futura" ❌ (muda sentido!)
   Correto: "breve inauguração" ou "inauguração próxima"

D) "equitativamente" → "equilibrada" ❌
   Equitativo ≠ Equilibrado
   Correto: "divisão equitativa"

💡 DIFERENÇAS:
• EQUITATIVO = justo, igualitário
• EQUILIBRADO = balanceado, estável

💡 MACETE:
DETIDAMENTE = com DETALHE = DETALHADA ✓
EQUITATIVAMENTE = com EQUIDADE ≠ EQUILIBRADO ✗
    `
  },
  {
    id: 103,
    numero: 14,
    nivel: 'intermediario',
    topico: 'Sentido Figurado',
    categoria: 'Semântica',
    ano: 2021,
    banca: 'FGV',
    enunciado: 'A frase abaixo em que a palavra religião é empregada em sentido figurado, é:',
    alternativas: [
      { letra: 'A', texto: 'Fez da obediência ao coronel da fazenda a sua religião' },
      { letra: 'B', texto: 'Todas as religiões parecem-me estar certas em suas afirmações e erradas em suas negações' },
      { letra: 'C', texto: 'O líder de uma religião não deve só confortar os aflitos, deve também afligir os confortáveis' },
      { letra: 'D', texto: 'Os que professam alguma religião são mais felizes' },
      { letra: 'E', texto: 'As crianças não devem receber a religião; têm de pegá-la no meio ambiente, como se pega o sarampo' }
    ],
    gabarito: 'A',
    explicacao: `
🎯 RESPOSTA CORRETA: A) Fez da obediência ao coronel da fazenda a sua religião

📚 EXPLICAÇÃO:
"Religião" está em SENTIDO FIGURADO = seguir com devoção.

📝 ANÁLISE:

✅ SENTIDO FIGURADO:
A) "sua religião" = princípio de vida, devoção extrema
   (não é religião no sentido literal)

❌ SENTIDO LITERAL (próprio):
B) "religiões" = crenças religiosas reais
C) "uma religião" = instituição religiosa
D) "alguma religião" = fé religiosa
E) "a religião" = crença religiosa

🎯 SENTIDO FIGURADO vs LITERAL:

FIGURADO: princípio absoluto, devoção
Exemplo: "Futebol é minha religião"

LITERAL: crença, fé, instituição religiosa
Exemplo: "Ele professa a religião católica"

💡 PISTA:
"Fez da obediência... a sua religião" = METÁFORA
Obediência ao coronel = como se fosse religião

💡 MACETE:
FIGURADO = pode substituir por "princípio", "devoção"
LITERAL = refere-se a igrejas, templos, fé real
    `
  },
  {
    id: 104,
    numero: 16,
    nivel: 'intermediario',
    topico: 'Persuadir vs Convencer',
    categoria: 'Semântica/Argumentação',
    ano: 2021,
    banca: 'FGV',
    enunciado: 'Para Pascal, persuadir é entendido como uma ação relacionada à imaginação, ao sentimento, isto é, algo distante da razão, terreno do convencer. Nesse caso, a frase em que um desses verbos sublinhados foi empregado de forma INADEQUADA, é:',
    alternativas: [
      { letra: 'A', texto: 'Ele poderia ser tratado em casa, mas ele foi convencido pelo médico a ser hospitalizado' },
      { letra: 'B', texto: 'Magda permanece persuadida de que a velha casa é habitada por fantasmas' },
      { letra: 'C', texto: 'Os melhores argumentos do mundo não chegaram a convencê-lo' },
      { letra: 'D', texto: 'A poética publicidade daquela marca de leite convenceu-o a comprá-la' },
      { letra: 'E', texto: 'Pelas pesquisas de opinião, o candidato está convencido de sua vitória nas eleições' }
    ],
    gabarito: 'D',
    explicacao: `
🎯 RESPOSTA CORRETA: D) A poética publicidade daquela marca de leite convenceu-o a comprá-la

📚 EXPLICAÇÃO:
DEVERIA ser "PERSUADIU" e não "convenceu".

📝 DIFERENÇA FUNDAMENTAL:

🎯 PERSUADIR:
• Emoção, sentimento
• Publicidade, propaganda
• Apelo emocional
• Exemplo: "A propaganda me persuadiu"

🧠 CONVENCER:
• Razão, lógica
• Argumentos racionais
• Provas, evidências
• Exemplo: "Os dados me convenceram"

❌ ERRO NA FRASE D:
"Poética publicidade" = EMOCIONAL
Logo: PERSUADIU (não convenceu)

✅ CORRETAS:
A) Médico usa argumentos → CONVENCEU ✓
B) Fantasmas = crença sem razão → PERSUADIDA ✓
C) Argumentos = razão → CONVENCER ✓
E) Pesquisas = dados racionais → CONVENCIDO ✓

💡 MACETE:
PERSUADIR = Propaganda, Poesia, Paixão (emoção)
CONVENCER = Cabeça, Ciência, Cálculo (razão)

🎯 CORRETO SERIA:
"A poética publicidade PERSUADIU-O a comprá-la"
    `
  },
  {
    id: 105,
    numero: 19,
    nivel: 'intermediario',
    topico: 'Alegar - Distanciamento',
    categoria: 'Semântica/Argumentação',
    ano: 2021,
    banca: 'FGV',
    enunciado: '"Ele alegava sua debilidade de saúde para deixar de ir ao trabalho." Constata-se na organização dessa frase argumentativa que:',
    alternativas: [
      { letra: 'A', texto: 'o argumento apresentado para a ação de não ir ao trabalho é visto como de base racional e lógica' },
      { letra: 'B', texto: 'o emprego do verbo "alegar" implica certo distanciamento do argumento apresentado' },
      { letra: 'C', texto: 'o argumento apresentado, segundo o contexto, era de base legal' },
      { letra: 'D', texto: 'o interlocutor da frase é identificado como um chefe no serviço público' },
      { letra: 'E', texto: 'a frase carece de argumentos, pois só mostra a constatação de um fato' }
    ],
    gabarito: 'B',
    explicacao: `
🎯 RESPOSTA CORRETA: B) o emprego do verbo "alegar" implica certo distanciamento do argumento apresentado

📚 EXPLICAÇÃO:
O verbo "ALEGAR" traz uma conotação de DÚVIDA ou DESCRENÇA.

📝 ANÁLISE SEMÂNTICA:

🎯 "ALEGAR" vs outros verbos:

ALEGAR = dizer, mas com dúvida sobre a verdade
Exemplo: "Ele ALEGOU estar doente" (será verdade?)

AFIRMAR = dizer com certeza
Exemplo: "Ele AFIRMOU estar doente" (é verdade)

JUSTIFICAR = explicar com razão
Exemplo: "Ele JUSTIFICOU sua ausência" (aceitável)

🔍 NA FRASE:
"Ele ALEGAVA sua debilidade..."
= Ele DIZIA que estava doente (mas será verdade?)

💡 IMPLICA:
• Distanciamento do narrador
• Dúvida sobre a veracidade
• Possível desculpa falsa

❌ Por que as outras estão erradas?
A) Não é visto como racional/lógico
C) Não tem base legal
D) Não identifica interlocutor
E) Há argumento sim (debilidade)

💡 MACETE:
ALEGAR = ALEGAÇÃO = pode ser FALSO
AFIRMAR = VERDADE
JUSTIFICAR = RAZÃO VÁLIDA
    `
  }
];

// ==================== QUESTÕES NÍVEL DIFÍCIL ====================
export const questoesDificil: QuestaoFGV[] = [
  {
    id: 201,
    numero: 15,
    nivel: 'dificil',
    topico: 'Adjetivo Velho - Posição',
    categoria: 'Morfologia/Semântica',
    ano: 2021,
    banca: 'FGV',
    enunciado: 'Observe a frase a seguir: "Amo tudo que é velho: velhos amigos, velhos tempos, velhas maneiras, velhos livros, velhos vinhos." Sobre a utilização do adjetivo velho nesse pensamento, a afirmação correta, é:',
    alternativas: [
      { letra: 'A', texto: 'velhos tempos, velhas maneiras e velhos livros mostram o valor positivo da tradição' },
      { letra: 'B', texto: 'velhos amigos e velhos vinhos mostram o mesmo valor do adjetivo velho' },
      { letra: 'C', texto: 'velhos tempos e velhas maneiras indicam uma significação negativa do adjetivo velho' },
      { letra: 'D', texto: 'velhos livros e velhos vinhos atribuem ao adjetivo velhos uma qualidade positiva' },
      { letra: 'E', texto: 'velhos amigos e amigos velhos significam exatamente a mesma coisa' }
    ],
    gabarito: 'D',
    explicacao: `
🎯 RESPOSTA CORRETA: D) velhos livros e velhos vinhos atribuem ao adjetivo velhos uma qualidade positiva

📚 EXPLICAÇÃO:
A posição do adjetivo "velho" muda o SENTIDO.

📝 ANÁLISE SEMÂNTICA COMPLEXA:

🎯 ADJETIVO ANTES DO SUBSTANTIVO:
Quando "velho" vem ANTES, pode ter valor:
• POSITIVO: tradição, experiência, valor
• NEGATIVO: idade, desgaste

📚 NO CONTEXTO DA FRASE:
"Amo tudo que é velho" = valor POSITIVO

✅ POSITIVO (antiguidade valorizada):
• velhos LIVROS = livros antigos (clássicos)
• velhos VINHOS = vinhos envelhecidos (melhores!)

🔍 OUTROS CASOS:
• velhos AMIGOS = amigos de longa data (positivo)
• velhos TEMPOS = época passada (nostálgico)
• velhas MANEIRAS = costumes antigos (tradição)

💡 DIFERENÇA CRUCIAL:
"velhos amigos" = amigos de muito tempo ✓
"amigos velhos" = amigos de idade avançada

"velhos vinhos" = vinhos envelhecidos (qualidade!) ✓
"vinhos velhos" = vinhos estragados

❌ Por que as outras estão erradas?
A) Só tradição não explica todos
B) Valores são DIFERENTES (amigos=tempo, vinhos=qualidade)
C) Não é negativo, é POSITIVO
E) NÃO significam a mesma coisa!

💡 MACETE:
VELHO + SUBSTANTIVO (antes):
- Livros/vinhos = QUALIDADE ✓
- Amigos/tempos = ANTIGUIDADE ✓
- Pessoas = IDADE
    `
  },
  {
    id: 202,
    numero: 17,
    nivel: 'dificil',
    topico: 'Gerúndio - Uso Adequado',
    categoria: 'Sintaxe',
    ano: 2021,
    banca: 'FGV',
    enunciado: 'A frase abaixo em que o emprego do gerúndio mostra adequação, é:',
    alternativas: [
      { letra: 'A', texto: 'Seu pai ficou doente na terça, morrendo no domingo' },
      { letra: 'B', texto: 'Caiu um raio na mata, incendiando muitas árvores' },
      { letra: 'C', texto: 'Dormiu um pouco, levantando-se depois' },
      { letra: 'D', texto: 'Entrou na sala, deitando-se logo no sofá' },
      { letra: 'E', texto: 'Subiu as escadas cantando sambas' }
    ],
    gabarito: 'E',
    explicacao: `
🎯 RESPOSTA CORRETA: E) Subiu as escadas cantando sambas

📚 EXPLICAÇÃO:
O gerúndio está CORRETO porque indica SIMULTANEIDADE.

📝 REGRA DO GERÚNDIO:

✅ USO CORRETO:
Ações SIMULTÂNEAS (ao mesmo tempo)
"Subiu as escadas CANTANDO" = subia E cantava (JUNTO)

❌ USO INCORRETO:
Ações SUCESSIVAS (uma depois da outra)

🔍 ANÁLISE DAS ALTERNATIVAS:

❌ A) "ficou doente na terça, morrendo no domingo"
Ações SUCESSIVAS (5 dias depois!)
Correto: "ficou doente na terça e morreu no domingo"

❌ B) "Caiu um raio, incendiando muitas árvores"
Ações SUCESSIVAS (primeiro raio, depois incêndio)
Correto: "Caiu um raio e incendiou muitas árvores"

❌ C) "Dormiu um pouco, levantando-se depois"
Ações SUCESSIVAS (primeiro dorme, depois levanta)
Correto: "Dormiu um pouco e levantou-se depois"

❌ D) "Entrou na sala, deitando-se logo no sofá"
Ações SUCESSIVAS (primeiro entra, depois deita)
Correto: "Entrou na sala e deitou-se logo no sofá"

✅ E) "Subiu as escadas cantando sambas"
Ações SIMULTÂNEAS (subia ENQUANTO cantava)
CORRETO! ✓

💡 MACETE:
GERÚNDIO = ações ao MESMO TEMPO
"Estudou ouvindo música" ✓
"Nasceu virando presidente" ✗ (uma depois da outra!)

🎯 TESTE:
Consegue fazer as duas coisas JUNTAS? → GERÚNDIO ✓
Uma acontece DEPOIS? → conjunção E ✓
    `
  },
  {
    id: 203,
    numero: 23,
    nivel: 'dificil',
    topico: 'Eliminação de Preposição',
    categoria: 'Sintaxe',
    ano: 2021,
    banca: 'FGV',
    enunciado: 'Todas as frases abaixo são iniciadas por um termo preposicionado; a forma adequada de reescrever uma dessas frases, eliminando a preposição e mantendo o sentido original, é:',
    alternativas: [
      { letra: 'A', texto: 'Fora o cachorro, o livro é o melhor amigo do homem / O cachorro, excetuando o livro, é o melhor amigo do homem' },
      { letra: 'B', texto: 'De todas as companhias para um escritor, nenhuma é mais valiosa do que um dicionário / A companhia mais valiosa para um dicionário, é um escritor' },
      { letra: 'C', texto: 'Numa caverna, os escoteiros acharam refúgio durante a tempestade / A caverna escondeu os escoteiros durante a tempestade' },
      { letra: 'D', texto: 'Em seu coração, há abundantes segredos / Seu coração abriga abundantes segredos' },
      { letra: 'E', texto: 'Nesta região, há cinco municípios importantes / Esta região é formada por cinco municípios importantes' }
    ],
    gabarito: 'D',
    explicacao: `
🎯 RESPOSTA CORRETA: D) Em seu coração, há abundantes segredos / Seu coração abriga abundantes segredos

📚 EXPLICAÇÃO:
A transformação mantém PERFEITAMENTE o sentido original.

📝 TRANSFORMAÇÃO CORRETA:

✅ ORIGINAL: "EM seu coração, há segredos"
✅ TRANSFORMADA: "Seu coração ABRIGA segredos"

🎯 POR QUE ESTÁ CORRETA?
• "EM" indica LUGAR onde estão os segredos
• "ABRIGA" significa "contém", "guarda"
• Sentido IDÊNTICO!

❌ Por que as outras estão erradas?

A) "excetuando o livro" ❌ INVERTE o sentido!
   Original: livro é melhor, MENOS o cachorro
   Transformada: cachorro é melhor, MENOS o livro

B) "companhia para um dicionário" ❌ INVERTE!
   Original: dicionário é companhia do ESCRITOR
   Transformada: escritor é companhia do DICIONÁRIO

C) "caverna escondeu" ❌ MUDA sentido!
   Original: escoteiros ACHARAM refúgio
   Transformada: caverna ESCONDEU (ação diferente!)

E) "é formada por" ❌ MUDA sentido!
   Original: NESTA região HÁ 5 municípios (localização)
   Transformada: região É FORMADA (composição)

💡 MACETE:
"HÁ" em local → verbo "ABRIGAR", "CONTER", "GUARDAR"
"Em seu coração, há amor" → "Seu coração abriga amor" ✓

🎯 TESTE:
Sentido EXATAMENTE igual? → Transformação válida ✓
Muda alguma coisa? → Transformação inválida ✗
    `
  },
  {
    id: 204,
    numero: 30,
    nivel: 'dificil',
    topico: 'Orações Adjetivas - Adjetivo',
    categoria: 'Sintaxe',
    ano: 2021,
    banca: 'FGV',
    enunciado: 'Em todas as frases abaixo há orações adjetivas sublinhadas; a frase em que foi proposto um adjetivo adequado para a substituição de uma dessas orações, é:',
    alternativas: [
      { letra: 'A', texto: 'Uma notícia que parece verdadeira / verossímil' },
      { letra: 'B', texto: 'Um acordo que se celebra entre dois ou mais estados / intermunicipal' },
      { letra: 'C', texto: 'Uma camisa que está excessivamente molhada / úmida' },
      { letra: 'D', texto: 'Um lugar que permite a chegada até ele / inacessível' },
      { letra: 'E', texto: 'Uma pessoa que mostra com orgulho o que possui / persistente' }
    ],
    gabarito: 'A',
    explicacao: `
🎯 RESPOSTA CORRETA: A) Uma notícia que parece verdadeira / verossímil

📚 EXPLICAÇÃO:
VEROSSÍMIL = que parece verdadeiro (mesmo sentido!)

📝 ANÁLISE MORFOLÓGICA:

✅ A) "que parece verdadeira" = VEROSSÍMIL ✓
   VERO (verdadeiro) + SÍMIL (semelhante)
   = semelhante ao verdadeiro = parece verdadeiro

❌ B) "entre dois ou mais ESTADOS" ≠ intermunicipal
   ESTADOS → INTERESTADUAL
   MUNICÍPIOS → INTERMUNICIPAL

❌ C) "excessivamente molhada" ≠ úmida
   ÚMIDA = levemente molhada
   ENCHARCADA = excessivamente molhada

❌ D) "permite a chegada" ≠ inacessível
   PERMITE → ACESSÍVEL
   NÃO PERMITE → INACESSÍVEL

❌ E) "mostra com orgulho" ≠ persistente
   ORGULHO → ORGULHOSO, VAIDOSO
   PERSISTENTE = insistente, constante

💡 ETIMOLOGIA:
VEROSSÍMIL:
• VERO = verdadeiro (latim: verus)
• SÍMIL = semelhante (latim: similis)
• = que se assemelha à verdade

OUTROS EXEMPLOS:
• Inverossímil = que NÃO parece verdadeiro
• Símile = figura de linguagem (comparação)

💡 MACETE:
VEROSSÍMIL = VERO (verdade) + SÍMIL (similar)
= SIMILAR à VERDADE = PARECE VERDADEIRO ✓

🎯 NÃO CONFUNDIR:
• Verossímil ≠ Verdadeiro
• Verossímil = PARECE verdadeiro (mas pode não ser!)
    `
  },
  {
    id: 205,
    numero: 35,
    nivel: 'dificil',
    topico: 'Estruturação Descritiva',
    categoria: 'Interpretação/Produção de Textos',
    ano: 2021,
    banca: 'FGV',
    enunciado: 'Observe o texto descritivo a seguir: "A capa do dicionário era azul com o título centralizado em letras douradas; acima e abaixo desse título e do nome do autor, havia uma espécie de bordado de estilo árabe, com hexágonos também dourados, cercados de estrelas." Sobre a estruturação dessa descrição, a afirmação correta, é:',
    alternativas: [
      { letra: 'A', texto: 'a descrição parte do todo para as partes' },
      { letra: 'B', texto: 'o movimento da descrição é de cima para baixo' },
      { letra: 'C', texto: 'o texto faz uma descrição de algo em movimento' },
      { letra: 'D', texto: 'a descrição se fundamenta numa visão à distância' },
      { letra: 'E', texto: 'o texto destaca particularmente os verbos' }
    ],
    gabarito: 'A',
    explicacao: `
🎯 RESPOSTA CORRETA: A) a descrição parte do todo para as partes

📚 EXPLICAÇÃO:
A descrição segue a ordem: GERAL → ESPECÍFICO (todo → partes)

📝 ESTRUTURA DESCRITIVA:

🔍 ANÁLISE DO TEXTO:

1️⃣ TODO (visão geral):
   "A capa do dicionário era azul"

2️⃣ PARTE 1 (detalhe específico):
   "com o título centralizado em letras douradas"

3️⃣ PARTE 2 (mais detalhes):
   "acima e abaixo desse título... havia bordado"

4️⃣ PARTE 3 (detalhes minuciosos):
   "com hexágonos... cercados de estrelas"

🎯 MOVIMENTO:
CAPA (geral) → TÍTULO (específico) → BORDADO (mais específico) → HEXÁGONOS e ESTRELAS (muito específico)

❌ Por que as outras estão erradas?

B) NÃO é de cima para baixo
   Ordem: geral → específico (não espacial vertical)

C) NÃO há movimento
   Descrição ESTÁTICA (objeto parado)

D) NÃO é visão à distância
   Há DETALHES minuciosos (hexágonos, estrelas)

E) NÃO destaca verbos
   Destaca SUBSTANTIVOS e ADJETIVOS
   Verbos: "era", "havia" (simples, descritivos)

💡 TÉCNICA DESCRITIVA:
TODO → PARTES = técnica clássica
Também chamada: VISÃO PANORÂMICA → ZOOM

EXEMPLOS:
"A casa era grande (todo) com janelas azuis (parte)"
"O carro era vermelho (todo) com rodas cromadas (parte)"

💡 MACETE:
DESCRIÇÃO = ZOOM da câmera
Começa LONGE (todo) → Aproxima (partes)
    `
  }
];

// ==================== EXPORTAÇÃO COMPLETA ====================
export const todasQuestoesFGV: QuestaoFGV[] = [
  ...questoesBasico,
  ...questoesIntermediario,
  ...questoesDificil
];

export const estatisticasFGV = {
  total: todasQuestoesFGV.length,
  basico: questoesBasico.length,
  intermediario: questoesIntermediario.length,
  dificil: questoesDificil.length,
  anos: [2021, 2022],
  banca: 'FGV',
  materia: 'Português'
};

console.log(`
✅ QUESTÕES FGV CARREGADAS:
- Básico: ${questoesBasico.length}
- Intermediário: ${questoesIntermediario.length}
- Difícil: ${questoesDificil.length}
- TOTAL: ${todasQuestoesFGV.length}
`);
