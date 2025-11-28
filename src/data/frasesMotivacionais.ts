// Banco de Frases Motivacionais para Concurseiros Ninja

export interface FraseMotivacional {
  id: number;
  texto: string;
  autor?: string;
  categoria: 'luta' | 'sabedoria' | 'persistencia' | 'estudo' | 'vitoria' | 'disciplina' | 'foco' | 'superacao';
  emoji: string;
}

export const frasesMotivacionais: FraseMotivacional[] = [
  // LUTA E VITÓRIA
  {
    id: 1,
    texto: 'Sem luta não há vitória.',
    categoria: 'luta',
    emoji: '⚔️'
  },
  {
    id: 2,
    texto: 'O que seria de um vencedor sem suas guerras para lutar?',
    categoria: 'luta',
    emoji: '🏆'
  },
  {
    id: 3,
    texto: 'Como eu teria chegado no topo se não tivesse dado o primeiro passo?',
    categoria: 'luta',
    emoji: '🚀'
  },
  {
    id: 4,
    texto: 'Cada batalha vencida é uma conquista para toda a vida.',
    categoria: 'vitoria',
    emoji: '👑'
  },
  {
    id: 5,
    texto: 'O guerreiro não nasce pronto, ele se forja na luta diária.',
    categoria: 'luta',
    emoji: '⚡'
  },

  // SABEDORIA E CONHECIMENTO
  {
    id: 6,
    texto: 'O que sabemos é uma gota; o que ignoramos é um oceano.',
    autor: 'Isaac Newton',
    categoria: 'sabedoria',
    emoji: '🌊'
  },
  {
    id: 7,
    texto: 'Não há ninguém tão sábio que não possa aprender, nem alguém tão burro que não possa ensinar.',
    categoria: 'sabedoria',
    emoji: '📚'
  },
  {
    id: 8,
    texto: 'A sabedoria não vem do acerto, mas do erro transformado em aprendizado.',
    categoria: 'sabedoria',
    emoji: '💡'
  },
  {
    id: 9,
    texto: 'Conhecimento é poder, mas só se você o aplicar.',
    categoria: 'sabedoria',
    emoji: '🧠'
  },
  {
    id: 10,
    texto: 'Aprenda como se fosse viver para sempre, viva como se fosse morrer amanhã.',
    autor: 'Mahatma Gandhi',
    categoria: 'sabedoria',
    emoji: '🌟'
  },

  // PERSISTÊNCIA E DISCIPLINA
  {
    id: 11,
    texto: 'A disciplina é a ponte entre metas e conquistas.',
    autor: 'Jim Rohn',
    categoria: 'disciplina',
    emoji: '🌉'
  },
  {
    id: 12,
    texto: 'Não é sobre ter tempo, é sobre fazer do tempo uma prioridade.',
    categoria: 'disciplina',
    emoji: '⏰'
  },
  {
    id: 13,
    texto: 'O sucesso é a soma de pequenos esforços repetidos dia após dia.',
    autor: 'Robert Collier',
    categoria: 'persistencia',
    emoji: '📈'
  },
  {
    id: 14,
    texto: 'Desistir é fácil. Continuar quando tudo parece impossível, isso é coragem.',
    categoria: 'persistencia',
    emoji: '💪'
  },
  {
    id: 15,
    texto: 'A diferença entre o possível e o impossível está na sua determinação.',
    categoria: 'persistencia',
    emoji: '🔥'
  },

  // ESTUDO E CONCURSOS
  {
    id: 16,
    texto: 'Cada questão resolvida hoje é um passo mais perto da aprovação.',
    categoria: 'estudo',
    emoji: '✍️'
  },
  {
    id: 17,
    texto: 'Não estude para passar, estude para aprender. Passar será consequência.',
    categoria: 'estudo',
    emoji: '🎓'
  },
  {
    id: 18,
    texto: 'Enquanto você descansa, seu concorrente está estudando.',
    categoria: 'estudo',
    emoji: '⚠️'
  },
  {
    id: 19,
    texto: 'O edital não se preocupa com seus problemas pessoais. Estude!',
    categoria: 'estudo',
    emoji: '📖'
  },
  {
    id: 20,
    texto: 'Seu futuro eu agradece cada hora de estudo do presente.',
    categoria: 'estudo',
    emoji: '⏳'
  },

  // FOCO E CONCENTRAÇÃO
  {
    id: 21,
    texto: 'Foco é a arte de saber o que ignorar.',
    categoria: 'foco',
    emoji: '🎯'
  },
  {
    id: 22,
    texto: 'Onde está sua atenção, está sua energia. Foque no que importa.',
    categoria: 'foco',
    emoji: '👁️'
  },
  {
    id: 23,
    texto: 'Distrações são ladrões de sonhos. Proteja seu foco como um tesouro.',
    categoria: 'foco',
    emoji: '🛡️'
  },
  {
    id: 24,
    texto: 'Um minuto de concentração vale mais que uma hora de distração.',
    categoria: 'foco',
    emoji: '⚡'
  },
  {
    id: 25,
    texto: 'Concentre-se tanto no seu objetivo que o resto vire ruído.',
    categoria: 'foco',
    emoji: '🔇'
  },

  // SUPERAÇÃO
  {
    id: 26,
    texto: 'Você é mais forte do que pensa, mais capaz do que imagina.',
    categoria: 'superacao',
    emoji: '💪'
  },
  {
    id: 27,
    texto: 'A dor de hoje é a força de amanhã.',
    categoria: 'superacao',
    emoji: '🔥'
  },
  {
    id: 28,
    texto: 'Não importa quantas vezes você caia, importa quantas vezes você levanta.',
    categoria: 'superacao',
    emoji: '⬆️'
  },
  {
    id: 29,
    texto: 'Suas limitações são apenas ilusões criadas pela sua mente.',
    categoria: 'superacao',
    emoji: '🧠'
  },
  {
    id: 30,
    texto: 'Superar a si mesmo é a maior das vitórias.',
    categoria: 'superacao',
    emoji: '🏆'
  },

  // MAIS FRASES DE LUTA
  {
    id: 31,
    texto: 'O ninja não teme a luta, ele treina para ela todos os dias.',
    categoria: 'luta',
    emoji: '🥷'
  },
  {
    id: 32,
    texto: 'Cada "não" recebido é um degrau para o "sim" que virá.',
    categoria: 'luta',
    emoji: '🪜'
  },
  {
    id: 33,
    texto: 'A aprovação não é sorte, é trabalho árduo disfarçado de destino.',
    categoria: 'luta',
    emoji: '🎲'
  },
  {
    id: 34,
    texto: 'Você não está competindo com ninguém, está superando quem você era ontem.',
    categoria: 'luta',
    emoji: '📊'
  },
  {
    id: 35,
    texto: 'O caminho é difícil, mas a recompensa vale cada lágrima.',
    categoria: 'luta',
    emoji: '💎'
  },

  // MAIS SABEDORIA
  {
    id: 36,
    texto: 'Quem estuda sem pensar está perdendo tempo. Quem pensa sem estudar está em perigo.',
    autor: 'Confúcio',
    categoria: 'sabedoria',
    emoji: '🤔'
  },
  {
    id: 37,
    texto: 'A mente que se abre a uma nova ideia jamais voltará ao seu tamanho original.',
    autor: 'Albert Einstein',
    categoria: 'sabedoria',
    emoji: '🧩'
  },
  {
    id: 38,
    texto: 'Não é o mais forte que sobrevive, mas o que melhor se adapta.',
    autor: 'Charles Darwin',
    categoria: 'sabedoria',
    emoji: '🦎'
  },
  {
    id: 39,
    texto: 'O único lugar onde sucesso vem antes de trabalho é no dicionário.',
    autor: 'Vidal Sassoon',
    categoria: 'sabedoria',
    emoji: '📚'
  },
  {
    id: 40,
    texto: 'Erros são provas de que você está tentando.',
    categoria: 'sabedoria',
    emoji: '✅'
  },

  // MAIS PERSISTÊNCIA
  {
    id: 41,
    texto: 'Caia sete vezes, levante oito.',
    autor: 'Provérbio Japonês',
    categoria: 'persistencia',
    emoji: '🎌'
  },
  {
    id: 42,
    texto: 'Não conte os dias, faça os dias contarem.',
    autor: 'Muhammad Ali',
    categoria: 'persistencia',
    emoji: '🥊'
  },
  {
    id: 43,
    texto: 'Persistência é irmã gêmea da excelência.',
    categoria: 'persistencia',
    emoji: '👯'
  },
  {
    id: 44,
    texto: 'Desistir? Jamais! Essa não é a linguagem ninja.',
    categoria: 'persistencia',
    emoji: '🥷'
  },
  {
    id: 45,
    texto: 'O impossível é só questão de opinião.',
    categoria: 'persistencia',
    emoji: '🚀'
  },

  // MAIS ESTUDO
  {
    id: 46,
    texto: 'Estude como se a prova fosse amanhã, planeje como se fosse daqui a um ano.',
    categoria: 'estudo',
    emoji: '📅'
  },
  {
    id: 47,
    texto: 'Revisão é a mãe da aprovação.',
    categoria: 'estudo',
    emoji: '🔄'
  },
  {
    id: 48,
    texto: 'Cada questão errada hoje é uma questão acertada amanhã.',
    categoria: 'estudo',
    emoji: '✅'
  },
  {
    id: 49,
    texto: 'Não espere inspiração, crie disciplina.',
    categoria: 'estudo',
    emoji: '⚙️'
  },
  {
    id: 50,
    texto: 'Seu caderno de erros é seu mapa do tesouro.',
    categoria: 'estudo',
    emoji: '🗺️'
  },

  // MAIS VITÓRIA
  {
    id: 51,
    texto: 'A vitória ama a preparação.',
    categoria: 'vitoria',
    emoji: '🎖️'
  },
  {
    id: 52,
    texto: 'Quando você quiser desistir, lembre-se porque começou.',
    categoria: 'vitoria',
    emoji: '💭'
  },
  {
    id: 53,
    texto: 'Vencedores não são pessoas que nunca falham, mas que nunca desistem.',
    categoria: 'vitoria',
    emoji: '🏅'
  },
  {
    id: 54,
    texto: 'O pódio é para quem sobe degrau por degrau, não para quem espera o elevador.',
    categoria: 'vitoria',
    emoji: '🥇'
  },
  {
    id: 55,
    texto: 'A nomeação está mais perto do que você imagina. Continue!',
    categoria: 'vitoria',
    emoji: '📜'
  },

  // MAIS DISCIPLINA
  {
    id: 56,
    texto: 'Motivação te coloca em movimento, disciplina te mantém lá.',
    categoria: 'disciplina',
    emoji: '🔄'
  },
  {
    id: 57,
    texto: 'Acordar cedo não é sacrifício quando você tem um sonho grande.',
    categoria: 'disciplina',
    emoji: '🌅'
  },
  {
    id: 58,
    texto: 'Pequenas ações diárias criam grandes resultados.',
    categoria: 'disciplina',
    emoji: '🧱'
  },
  {
    id: 59,
    texto: 'Não negocie com preguiça, ela sempre te oferece menos do que você merece.',
    categoria: 'disciplina',
    emoji: '❌'
  },
  {
    id: 60,
    texto: 'A rotina de hoje é a vitória de amanhã.',
    categoria: 'disciplina',
    emoji: '📋'
  },

  // MAIS FOCO
  {
    id: 61,
    texto: 'Quem tem foco não vê obstáculos, vê desafios.',
    categoria: 'foco',
    emoji: '🧗'
  },
  {
    id: 62,
    texto: 'Redes sociais podem esperar, sua aprovação não.',
    categoria: 'foco',
    emoji: '📱'
  },
  {
    id: 63,
    texto: 'Concentração máxima, resultados extraordinários.',
    categoria: 'foco',
    emoji: '⚡'
  },
  {
    id: 64,
    texto: 'Elimine o desnecessário, amplifique o essencial.',
    categoria: 'foco',
    emoji: '🎯'
  },
  {
    id: 65,
    texto: 'Foco não é dom, é decisão.',
    categoria: 'foco',
    emoji: '🔐'
  },

  // MAIS SUPERAÇÃO
  {
    id: 66,
    texto: 'Sua história de superação começa agora, neste exato momento.',
    categoria: 'superacao',
    emoji: '⏱️'
  },
  {
    id: 67,
    texto: 'Transforme seu "eu não consigo" em "eu vou tentar de novo".',
    categoria: 'superacao',
    emoji: '🔄'
  },
  {
    id: 68,
    texto: 'Você já sobreviveu a 100% dos seus piores dias. Isso é incrível!',
    categoria: 'superacao',
    emoji: '💯'
  },
  {
    id: 69,
    texto: 'O fracasso é apenas um atalho disfarçado para o sucesso.',
    categoria: 'superacao',
    emoji: '🛤️'
  },
  {
    id: 70,
    texto: 'Sua resiliência é sua maior arma.',
    categoria: 'superacao',
    emoji: '🗡️'
  },

  // FRASES ESPECÍFICAS PARA CONCURSEIROS
  {
    id: 71,
    texto: 'Hoje pode ser o dia que mudará sua vida inteira. Estude!',
    categoria: 'estudo',
    emoji: '🌟'
  },
  {
    id: 72,
    texto: 'Aquele que se prepara tem 50% da vitória garantida.',
    categoria: 'estudo',
    emoji: '📊'
  },
  {
    id: 73,
    texto: 'Não existe atalho para o sucesso em concursos. Existe método.',
    categoria: 'disciplina',
    emoji: '🎯'
  },
  {
    id: 74,
    texto: 'Cada simulado é um ensaio da sua futura posse.',
    categoria: 'estudo',
    emoji: '🎭'
  },
  {
    id: 75,
    texto: 'O edital não perdoa, mas recompensa quem estuda.',
    categoria: 'estudo',
    emoji: '📑'
  },
  {
    id: 76,
    texto: 'Gabarito errado hoje, gabarito certo na prova.',
    categoria: 'estudo',
    emoji: '✔️'
  },
  {
    id: 77,
    texto: 'Concurseiro de verdade estuda até nas férias.',
    categoria: 'disciplina',
    emoji: '🏖️'
  },
  {
    id: 78,
    texto: 'Sua nomeação está escrita nas horas que você dedica agora.',
    categoria: 'vitoria',
    emoji: '✍️'
  },
  {
    id: 79,
    texto: 'Não é sobre quantas horas você estuda, mas sobre quantas horas você aprende.',
    categoria: 'estudo',
    emoji: '🕐'
  },
  {
    id: 80,
    texto: 'O dia da prova chegará. A pergunta é: você estará pronto?',
    categoria: 'estudo',
    emoji: '❓'
  },

  // FRASES NINJA
  {
    id: 81,
    texto: 'Um ninja nunca desiste, ele apenas muda de estratégia.',
    categoria: 'persistencia',
    emoji: '🥷'
  },
  {
    id: 82,
    texto: 'Silencioso nos estudos, barulhento na aprovação.',
    categoria: 'estudo',
    emoji: '🤫'
  },
  {
    id: 83,
    texto: 'Treine duro nas sombras para brilhar no dia da prova.',
    categoria: 'disciplina',
    emoji: '🌙'
  },
  {
    id: 84,
    texto: 'O caminho do ninja é solitário, mas a recompensa é coletiva.',
    categoria: 'luta',
    emoji: '🛤️'
  },
  {
    id: 85,
    texto: 'Disciplina ninja: acordar cedo, estudar muito, conquistar tudo.',
    categoria: 'disciplina',
    emoji: '⚔️'
  },

  // FRASES SOBRE TEMPO
  {
    id: 86,
    texto: 'O tempo passa igual para todos. A diferença está no que você faz com ele.',
    categoria: 'disciplina',
    emoji: '⏰'
  },
  {
    id: 87,
    texto: 'Não há tempo perdido, há tempo mal aproveitado.',
    categoria: 'foco',
    emoji: '⌛'
  },
  {
    id: 88,
    texto: 'Amanhã é a desculpa favorita de quem nunca passa.',
    categoria: 'disciplina',
    emoji: '📅'
  },
  {
    id: 89,
    texto: 'Cada segundo que passa é um segundo que não volta. Use-o bem!',
    categoria: 'foco',
    emoji: '⏱️'
  },
  {
    id: 90,
    texto: 'O melhor momento para começar era ontem. O segundo melhor é agora.',
    categoria: 'persistencia',
    emoji: '🏃'
  },

  // FRASES INSPIRADORAS FINAIS
  {
    id: 91,
    texto: 'Você é capaz de coisas que nem imagina ainda.',
    categoria: 'superacao',
    emoji: '✨'
  },
  {
    id: 92,
    texto: 'O impossível é o possível que ninguém tentou o suficiente.',
    categoria: 'persistencia',
    emoji: '🚀'
  },
  {
    id: 93,
    texto: 'Sua jornada inspira mais pessoas do que você pensa.',
    categoria: 'luta',
    emoji: '👥'
  },
  {
    id: 94,
    texto: 'Acredite: você está mais perto da aprovação do que estava ontem.',
    categoria: 'vitoria',
    emoji: '📍'
  },
  {
    id: 95,
    texto: 'Sonhe grande, estude mais ainda, conquiste o impossível.',
    categoria: 'vitoria',
    emoji: '🌠'
  },
  {
    id: 96,
    texto: 'Não é sobre ser o melhor, é sobre ser melhor que você era.',
    categoria: 'superacao',
    emoji: '📈'
  },
  {
    id: 97,
    texto: 'Sua determinação é mais forte que qualquer obstáculo.',
    categoria: 'luta',
    emoji: '💪'
  },
  {
    id: 98,
    texto: 'Estude hoje para comemorar amanhã.',
    categoria: 'estudo',
    emoji: '🎉'
  },
  {
    id: 99,
    texto: 'A aprovação é doce porque o caminho foi amargo.',
    categoria: 'vitoria',
    emoji: '🍯'
  },
  {
    id: 100,
    texto: 'Você não está estudando por diversão, está construindo seu futuro.',
    categoria: 'estudo',
    emoji: '🏗️'
  }
];

// Função para pegar a frase do dia baseada na data
export const getFraseDoDia = (): FraseMotivacional => {
  const hoje = new Date();
  const diaDoAno = Math.floor((hoje.getTime() - new Date(hoje.getFullYear(), 0, 0).getTime()) / 86400000);
  const index = diaDoAno % frasesMotivacionais.length;
  return frasesMotivacionais[index];
};

// Função para pegar frase aleatória
export const getFraseAleatoria = (): FraseMotivacional => {
  const index = Math.floor(Math.random() * frasesMotivacionais.length);
  return frasesMotivacionais[index];
};

// Função para pegar frases por categoria
export const getFrasesPorCategoria = (categoria: FraseMotivacional['categoria']): FraseMotivacional[] => {
  return frasesMotivacionais.filter(frase => frase.categoria === categoria);
};

// Função para pegar todas as categorias
export const getCategorias = (): FraseMotivacional['categoria'][] => {
  return ['luta', 'sabedoria', 'persistencia', 'estudo', 'vitoria', 'disciplina', 'foco', 'superacao'];
};
