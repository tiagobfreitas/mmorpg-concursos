/**
 * 🧠 BANCO DE 100 QUESTÕES DE PSICOLOGIA EDUCACIONAL
 * Organizado em 4 categorias para missões diárias da Dra. Sofia
 */

export interface QuestaoPsicologia {
  id: number;
  categoria: 'concentracao-foco' | 'motivacao-animo' | 'tecnicas-estudo' | 'saude-mental';
  pergunta: string;
  alternativas: string[];
  respostaCorreta: number; // índice da resposta correta (0-4)
  explicacao: string;
}

export const questoesPsicologia: QuestaoPsicologia[] = [
  // QUESTÕES 1-25: CONCENTRAÇÃO E FOCO
  {
    id: 1,
    categoria: 'concentracao-foco',
    pergunta: 'Qual é o principal sintoma da falta de concentração nos estudos?',
    alternativas: [
      'Memória fotográfica',
      'Dificuldade em reter informações',
      'Aumento da velocidade de leitura',
      'Melhora na compreensão textual'
    ],
    respostaCorreta: 1,
    explicacao: 'A dificuldade em reter informações é o sintoma mais comum da falta de concentração. Quando não estamos focados, o cérebro não processa adequadamente as informações para a memória.'
  },
  {
    id: 2,
    categoria: 'concentracao-foco',
    pergunta: 'A técnica Pomodoro recomenda intervalos de:',
    alternativas: [
      '25 minutos de estudo e 5 minutos de pausa',
      '60 minutos de estudo e 10 minutos de pausa',
      '45 minutos de estudo e 15 minutos de pausa',
      '90 minutos de estudo e 30 minutos de pausa'
    ],
    respostaCorreta: 0,
    explicacao: 'O método Pomodoro clássico usa ciclos de 25 minutos de foco intenso + 5 minutos de pausa, otimizando a atenção e prevenindo fadiga mental.'
  },
  {
    id: 3,
    categoria: 'concentracao-foco',
    pergunta: 'O que caracteriza a procrastinação nos estudos?',
    alternativas: [
      'Adiantar todas as tarefas',
      'Postergar atividades importantes',
      'Estudar em grupo frequentemente',
      'Fazer resumos detalhados'
    ],
    respostaCorreta: 1,
    explicacao: 'Procrastinação é o ato de adiar ou postergar atividades importantes, geralmente substituindo-as por tarefas menos relevantes ou prazerosas.'
  },
  {
    id: 4,
    categoria: 'concentracao-foco',
    pergunta: 'Qual fator ambiental NÃO favorece a concentração?',
    alternativas: [
      'Iluminação adequada',
      'Silêncio ou ruído branco',
      'Televisão ligada',
      'Organização do material'
    ],
    respostaCorreta: 2,
    explicacao: 'A televisão ligada é uma fonte de distração que compete pela atenção do cérebro, prejudicando significativamente a concentração nos estudos.'
  },
  {
    id: 5,
    categoria: 'concentracao-foco',
    pergunta: 'A fadiga mental durante os estudos geralmente é causada por:',
    alternativas: [
      'Pausas regulares',
      'Sono de qualidade',
      'Longas jornadas sem descanso',
      'Alimentação balanceada'
    ],
    respostaCorreta: 2,
    explicacao: 'Longas jornadas de estudo sem pausas adequadas esgotam os recursos cognitivos do cérebro, levando à fadiga mental e redução da capacidade de concentração.'
  },
  {
    id: 6,
    categoria: 'concentracao-foco',
    pergunta: 'Qual técnica ajuda a manter o foco em tarefas complexas?',
    alternativas: [
      'Multitarefa',
      'Divisão em subtarefas menores',
      'Estudo noturno prolongado',
      'Evitar estabelecer metas'
    ],
    respostaCorreta: 1,
    explicacao: 'Dividir tarefas complexas em subtarefas menores (chunking) torna o trabalho mais gerenciável e mantém a motivação ao completar cada etapa.'
  },
  {
    id: 7,
    categoria: 'concentracao-foco',
    pergunta: 'O que é "flow" no contexto de estudos?',
    alternativas: [
      'Estado de distração constante',
      'Sensação de tédio profundo',
      'Estado de concentração total e imersão',
      'Dificuldade de compreensão'
    ],
    respostaCorreta: 2,
    explicacao: 'Flow é um estado mental de imersão total na atividade, caracterizado por foco intenso, perda da noção do tempo e alto desempenho.'
  },
  {
    id: 8,
    categoria: 'concentracao-foco',
    pergunta: 'Qual hábito prejudica a capacidade de concentração?',
    alternativas: [
      'Meditação regular',
      'Checagem constante do celular',
      'Prática de exercícios físicos',
      'Rotina de estudos estabelecida'
    ],
    respostaCorreta: 1,
    explicacao: 'A checagem frequente do celular fragmenta a atenção e reduz a capacidade de manter foco prolongado, além de criar dependência de estímulos externos.'
  },
  {
    id: 9,
    categoria: 'concentracao-foco',
    pergunta: 'A falta de motivação nos estudos frequentemente leva a:',
    alternativas: [
      'Aumento da produtividade',
      'Melhora no desempenho',
      'Adiamento de atividades',
      'Concentração aprimorada'
    ],
    respostaCorreta: 2,
    explicacao: 'A falta de motivação está diretamente relacionada à procrastinação, levando ao adiamento de atividades importantes por falta de energia mental.'
  },
  {
    id: 10,
    categoria: 'concentracao-foco',
    pergunta: 'Qual é o tempo médio de concentração máxima de um adulto?',
    alternativas: [
      '10-15 minutos',
      '40-50 minutos',
      '2-3 horas',
      '5-6 horas'
    ],
    respostaCorreta: 1,
    explicacao: 'Pesquisas mostram que a concentração máxima de um adulto dura em média 40-50 minutos, após o que a atenção começa a declinar naturalmente.'
  },
  {
    id: 11,
    categoria: 'concentracao-foco',
    pergunta: 'O que significa "mind wandering" nos estudos?',
    alternativas: [
      'Concentração intensa',
      'Devaneio mental e distração',
      'Memorização ativa',
      'Revisão sistemática'
    ],
    respostaCorreta: 1,
    explicacao: 'Mind wandering refere-se ao devaneio mental, quando a mente divaga para pensamentos não relacionados à tarefa atual, prejudicando a concentração.'
  },
  {
    id: 12,
    categoria: 'concentracao-foco',
    pergunta: 'Qual técnica ajuda a recuperar o foco durante os estudos?',
    alternativas: [
      'Continuar estudando com sono',
      'Respiração profunda por 1 minuto',
      'Aumentar a velocidade de leitura',
      'Ignorar os sinais de cansaço'
    ],
    respostaCorreta: 1,
    explicacao: 'Fazer respiração profunda por 1-2 minutos oxigena o cérebro e ativa o sistema nervoso parassimpático, restaurando o foco e reduzindo a ansiedade.'
  },
  {
    id: 13,
    categoria: 'concentracao-foco',
    pergunta: 'A ansiedade antes das provas geralmente:',
    alternativas: [
      'Melhora o desempenho',
      'Não afeta a concentração',
      'Prejudica a capacidade de foco',
      'Aumenta a memória de longo prazo'
    ],
    respostaCorreta: 2,
    explicacao: 'A ansiedade excessiva ativa o sistema de luta ou fuga, desviando recursos cognitivos e prejudicando tanto a concentração quanto o acesso à memória.'
  },
  {
    id: 14,
    categoria: 'concentracao-foco',
    pergunta: 'Qual fator biológico mais influencia a concentração?',
    alternativas: [
      'Cor dos materiais de estudo',
      'Qualidade do sono',
      'Número de livros disponíveis',
      'Horário de verão'
    ],
    respostaCorreta: 1,
    explicacao: 'O sono de qualidade é fundamental para a função cognitiva. Durante o sono, o cérebro consolida memórias e restaura recursos necessários para concentração.'
  },
  {
    id: 15,
    categoria: 'concentracao-foco',
    pergunta: 'O efeito Zeigarnik refere-se à:',
    alternativas: [
      'Tendência a lembrar de tarefas interrompidas',
      'Capacidade de focar por longos períodos',
      'Facilidade em aprender idiomas',
      'Memória para números e datas'
    ],
    respostaCorreta: 0,
    explicacao: 'O efeito Zeigarnik mostra que lembramos melhor de tarefas inacabadas do que das completas, pois a tensão mental da tarefa incompleta mantém-na na memória.'
  },
  {
    id: 16,
    categoria: 'concentracao-foco',
    pergunta: 'Qual destes NÃO é um sintoma de cansaço mental:',
    alternativas: [
      'Dificuldade em tomar decisões',
      'Clareza de pensamento',
      'Irritabilidade',
      'Lentidão no raciocínio'
    ],
    respostaCorreta: 1,
    explicacao: 'Clareza de pensamento é sinal de boa saúde mental, não de cansaço. Cansaço mental manifesta-se por dificuldade cognitiva, irritabilidade e lentidão.'
  },
  {
    id: 17,
    categoria: 'concentracao-foco',
    pergunta: 'A prática de "mindfulness" nos estudos ajuda a:',
    alternativas: [
      'Aumentar a distração',
      'Reduzir a atenção plena',
      'Melhorar o foco no momento presente',
      'Acelerar o processo de esquecimento'
    ],
    respostaCorreta: 2,
    explicacao: 'Mindfulness treina a mente para focar no momento presente, reduzindo divagações mentais e melhorando a qualidade da atenção durante os estudos.'
  },
  {
    id: 18,
    categoria: 'concentracao-foco',
    pergunta: 'Qual é o principal inimigo da concentração prolongada?',
    alternativas: [
      'Interrupções frequentes',
      'Ambiente organizado',
      'Metas claras',
      'Rotina estabelecida'
    ],
    respostaCorreta: 0,
    explicacao: 'Interrupções frequentes quebram o fluxo de concentração, exigindo tempo e energia mental para retomar o foco, reduzindo drasticamente a produtividade.'
  },
  {
    id: 19,
    categoria: 'concentracao-foco',
    pergunta: 'O que significa "attention residue"?',
    alternativas: [
      'Concentração total na nova tarefa',
      'Parte da atenção permanece na tarefa anterior',
      'Capacidade de multitarefa eficiente',
      'Foco ininterrupto por horas'
    ],
    respostaCorreta: 1,
    explicacao: 'Attention residue (resíduo de atenção) ocorre quando mudamos de tarefa mas parte da atenção permanece na anterior, prejudicando o desempenho.'
  },
  {
    id: 20,
    categoria: 'concentracao-foco',
    pergunta: 'Qual hábito alimentar prejudica a concentração?',
    alternativas: [
      'Refeições balanceadas',
      'Consumo excessivo de açúcar',
      'Hidratação adequada',
      'Alimentos ricos em ômega-3'
    ],
    respostaCorreta: 1,
    explicacao: 'Excesso de açúcar causa picos e quedas de glicemia, levando a flutuações de energia e concentração ao longo do dia.'
  },
  {
    id: 21,
    categoria: 'concentracao-foco',
    pergunta: 'A curva do esquecimento de Ebbinghaus demonstra que:',
    alternativas: [
      'Lembramos tudo igualmente',
      'Esquecemos rapidamente sem revisão',
      'A memória é permanente',
      'Revisar piora a retenção'
    ],
    respostaCorreta: 1,
    explicacao: 'Ebbinghaus mostrou que esquecemos até 70% do conteúdo novo em 24 horas sem revisão. Revisões espaçadas combatem esse efeito efetivamente.'
  },
  {
    id: 22,
    categoria: 'concentracao-foco',
    pergunta: 'Qual técnica usa associação mental para memorização?',
    alternativas: [
      'Mnemônicos',
      'Leitura rápida',
      'Estudo passivo',
      'Releitura contínua'
    ],
    respostaCorreta: 0,
    explicacao: 'Mnemônicos são técnicas que usam associações mentais, acrônimos, rimas ou imagens para facilitar a memorização de informações complexas.'
  },
  {
    id: 23,
    categoria: 'concentracao-foco',
    pergunta: 'O "efeito de contexto" na aprendizagem refere-se a:',
    alternativas: [
      'Estudar sempre no mesmo lugar',
      'Mudar constantemente de ambiente',
      'Melhor recall no ambiente similar ao de estudo',
      'Independência do ambiente na memorização'
    ],
    respostaCorreta: 2,
    explicacao: 'O efeito de contexto mostra que lembramos melhor quando estamos em ambiente similar ao do aprendizado, pois o contexto funciona como gatilho de memória.'
  },
  {
    id: 24,
    categoria: 'concentracao-foco',
    pergunta: 'Qual destes é um sinal de burnout nos estudos?',
    alternativas: [
      'Energia e motivação constantes',
      'Exaustão emocional e cinismo',
      'Aumento da produtividade',
      'Satisfação permanente'
    ],
    respostaCorreta: 1,
    explicacao: 'Burnout caracteriza-se por exaustão emocional, cinismo, despersonalização e sensação de ineficácia, resultante de estresse crônico não gerenciado.'
  },
  {
    id: 25,
    categoria: 'concentracao-foco',
    pergunta: 'A prática de exercícios físicos regulares:',
    alternativas: [
      'Prejudica a capacidade cognitiva',
      'Não afeta a concentração',
      'Melhora o fluxo sanguíneo cerebral',
      'Aumenta o estresse oxidativo'
    ],
    respostaCorreta: 2,
    explicacao: 'Exercícios físicos aumentam o fluxo sanguíneo cerebral, estimulam neurogênese e liberam neurotrofinas, melhorando concentração e memória.'
  },

  // QUESTÕES 26-50: MOTIVAÇÃO E ÂNIMO
  {
    id: 26,
    categoria: 'motivacao-animo',
    pergunta: 'O que caracteriza a desmotivação crônica nos estudos?',
    alternativas: [
      'Entusiasmo constante',
      'Falta de energia e propósito',
      'Vontade de aprender sempre',
      'Curiosidade intelectual'
    ],
    respostaCorreta: 1,
    explicacao: 'Desmotivação crônica manifesta-se pela falta persistente de energia, propósito e interesse, mesmo em atividades antes prazerosas.'
  },
  {
    id: 27,
    categoria: 'motivacao-animo',
    pergunta: 'Qual técnica ajuda a manter a motivação em longo prazo?',
    alternativas: [
      'Estabelecer apenas metas distantes',
      'Criar micro-metas e celebrar conquistas',
      'Ignorar o progresso feito',
      'Comparar-se constantemente com outros'
    ],
    respostaCorreta: 1,
    explicacao: 'Micro-metas proporcionam sensação frequente de progresso e vitórias pequenas liberam dopamina, mantendo a motivação sustentável.'
  },
  {
    id: 28,
    categoria: 'motivacao-animo',
    pergunta: 'A síndrome do impostor nos estudos refere-se a:',
    alternativas: [
      'Confiança excessiva nas habilidades',
      'Sentir-se uma fraude despite do sucesso',
      'Habilidade comprovada em todas as áreas',
      'Falta de autocrítica'
    ],
    respostaCorreta: 1,
    explicacao: 'Síndrome do impostor é sentir-se inadequado ou fraudulento apesar de evidências de competência, comum em estudantes de alto desempenho.'
  },
  {
    id: 29,
    categoria: 'motivacao-animo',
    pergunta: 'Qual fator NÃO ajuda a combater o desânimo:',
    alternativas: [
      'Lembrar dos objetivos finais',
      'Isolar-se completamente',
      'Buscar apoio de colegas',
      'Revisar pequenas vitórias'
    ],
    respostaCorreta: 1,
    explicacao: 'Isolamento social agrava o desânimo e a depressão. Conexão social é fundamental para saúde mental e manutenção da motivação.'
  },
  {
    id: 30,
    categoria: 'motivacao-animo',
    pergunta: 'O que é "autodeterminação" no contexto de estudos?',
    alternativas: [
      'Dependência de recompensas externas',
      'Motivação vinda de pressão familiar',
      'Vontade intrínseca de aprender',
      'Estudo apenas por obrigação'
    ],
    respostaCorreta: 2,
    explicacao: 'Autodeterminação é a motivação intrínseca, movida por interesse genuíno e valores pessoais, mais sustentável que motivação externa.'
  },
  {
    id: 31,
    categoria: 'motivacao-animo',
    pergunta: 'Qual destes é um sinal de esgotamento motivacional?',
    alternativas: [
      'Vontade de aprender coisas novas',
      'Desinteresse por assuntos antes prazerosos',
      'Curiosidade intelectual aumentada',
      'Energia para estudar por horas'
    ],
    respostaCorreta: 1,
    explicacao: 'Perda de interesse em atividades antes prazerosas (anedonia) é sinal clássico de esgotamento motivacional e possível depressão.'
  },
  {
    id: 32,
    categoria: 'motivacao-animo',
    pergunta: 'A técnica de "implementation intention" (intenção de implementação) usa:',
    alternativas: [
      'Planejamento vago e genérico',
      'Frases do tipo "se-então" para ações específicas',
      'Evitar estabelecer horários',
      'Deixar tudo para a última hora'
    ],
    respostaCorreta: 1,
    explicacao: 'Implementation intention usa frases "se-então" (ex: "Se for 7h, então vou estudar") para automatizar comportamentos e aumentar adesão.'
  },
  {
    id: 33,
    categoria: 'motivacao-animo',
    pergunta: 'Qual é um efeito comum da falta de motivação?',
    alternativas: [
      'Aumento da criatividade',
      'Melhora na resolução de problemas',
      'Postergação de atividades',
      'Energia mental renovada'
    ],
    respostaCorreta: 2,
    explicacao: 'Falta de motivação leva diretamente à procrastinação, pois sem energia motivacional, evitamos iniciar ou continuar tarefas importantes.'
  },
  {
    id: 34,
    categoria: 'motivacao-animo',
    pergunta: 'O que significa "locus de controle interno" nos estudos?',
    alternativas: [
      'Acreditar que o sucesso depende da sorte',
      'Culpar outros pelos fracassos',
      'Assumir responsabilidade pelos resultados',
      'Dependente de fatores externos'
    ],
    respostaCorreta: 2,
    explicacao: 'Locus de controle interno significa acreditar que seus resultados dependem de suas ações, aumentando motivação e senso de agência.'
  },
  {
    id: 35,
    categoria: 'motivacao-animo',
    pergunta: 'Qual prática ajuda a renovar o ânimo para estudar?',
    alternativas: [
      'Estudar o mesmo conteúdo sempre',
      'Variar os métodos de estudo',
      'Manter a mesma rotina indefinidamente',
      'Evitar desafios novos'
    ],
    respostaCorreta: 1,
    explicacao: 'Variar métodos de estudo mantém o cérebro engajado, combate o tédio e melhora a retenção através de múltiplas formas de processamento.'
  },
  {
    id: 36,
    categoria: 'motivacao-animo',
    pergunta: 'A desmotivação pode ser causada por:',
    alternativas: [
      'Metas realistas e alcançáveis',
      'Objetivos muito distantes ou vagos',
      'Progresso visível e constante',
      'Feedback positivo regular'
    ],
    respostaCorreta: 1,
    explicacao: 'Objetivos vagos ou muito distantes não fornecem senso de progresso ou direção clara, minando a motivação gradualmente.'
  },
  {
    id: 37,
    categoria: 'motivacao-animo',
    pergunta: 'Qual técnica usa recompensas para aumentar a motivação?',
    alternativas: [
      'Punir-se por não estudar',
      'Sistema de premiação por metas cumpridas',
      'Ignorar conquistas',
      'Comparar-se com os melhores sempre'
    ],
    respostaCorreta: 1,
    explicacao: 'Sistema de recompensas ativa o circuito dopaminérgico, reforçando positivamente comportamentos desejados e mantendo motivação.'
  },
  {
    id: 38,
    categoria: 'motivacao-animo',
    pergunta: 'O "efeito Dunning-Kruger" refere-se a:',
    alternativas: [
      'Subestimar suas habilidades',
      'Superestimar sua competência',
      'Avaliação precisa do conhecimento',
      'Humildade intelectual'
    ],
    respostaCorreta: 1,
    explicacao: 'Efeito Dunning-Kruger mostra que pessoas com pouco conhecimento tendem a superestimar sua competência, enquanto experts subestimam.'
  },
  {
    id: 39,
    categoria: 'motivacao-animo',
    pergunta: 'Qual hábito destrói a motivação a longo prazo?',
    alternativas: [
      'Celebrar pequenos progressos',
      'Perfeccionismo excessivo',
      'Estabelecer prazos realistas',
      'Manter equilíbrio vida-estudo'
    ],
    respostaCorreta: 1,
    explicacao: 'Perfeccionismo excessivo cria padrões inalcançáveis, levando a frustração constante, procrastinação e eventual esgotamento.'
  },
  {
    id: 40,
    categoria: 'motivacao-animo',
    pergunta: 'A falta de propósito nos estudos leva a:',
    alternativas: [
      'Engajamento profundo',
      'Sensação de vazio e desinteresse',
      'Motivação intrínseca',
      'Curiosidade genuína'
    ],
    respostaCorreta: 1,
    explicacao: 'Sem propósito claro, os estudos tornam-se mecânicos e vazios, minando motivação intrínseca e levando ao desinteresse.'
  },
  {
    id: 41,
    categoria: 'motivacao-animo',
    pergunta: 'Qual é um sinal de motivação autêntica?',
    alternativas: [
      'Estudar apenas para provas',
      'Interesse genuíno pelo conteúdo',
      'Buscar apenas notas altas',
      'Comparar-se com colegas'
    ],
    respostaCorreta: 1,
    explicacao: 'Motivação autêntica manifesta-se por curiosidade e interesse genuíno no aprendizado, independente de recompensas externas.'
  },
  {
    id: 42,
    categoria: 'motivacao-animo',
    pergunta: 'A técnica de "visualização" na motivação envolve:',
    alternativas: [
      'Ignorar os objetivos',
      'Imaginar o fracasso constantemente',
      'Mentalizar o sucesso e os benefícios',
      'Focar apenas nos obstáculos'
    ],
    respostaCorreta: 2,
    explicacao: 'Visualização mental de sucesso ativa as mesmas redes neurais da ação real, aumentando motivação e confiança na conquista de objetivos.'
  },
  {
    id: 43,
    categoria: 'motivacao-animo',
    pergunta: 'Qual fator externo mais influencia a motivação?',
    alternativas: [
      'Ambiente de estudo adequado',
      'Cor da caneta usada',
      'Marca do caderno',
      'Hora exata do dia'
    ],
    respostaCorreta: 0,
    explicacao: 'Um ambiente de estudo organizado e adequado reduz barreiras psicológicas para começar, facilitando a iniciação e manutenção de estudos.'
  },
  {
    id: 44,
    categoria: 'motivacao-animo',
    pergunta: 'O "medo do sucesso" pode manifestar-se como:',
    alternativas: [
      'Busca ativa por desafios',
      'Autossabotagem nos estudos',
      'Confiança nas habilidades',
      'Persistência nas dificuldades'
    ],
    respostaCorreta: 1,
    explicacao: 'Medo do sucesso pode levar à autossabotagem inconsciente devido a receios de mudança, expectativas elevadas ou síndrome do impostor.'
  },
  {
    id: 45,
    categoria: 'motivacao-animo',
    pergunta: 'Qual prática fortalece a resiliência nos estudos?',
    alternativas: [
      'Evitar qualquer dificuldade',
      'Encarar desafios como oportunidades',
      'Desistir ao primeiro obstáculo',
      'Culpar fatores externos'
    ],
    respostaCorreta: 1,
    explicacao: 'Ver desafios como oportunidades de crescimento desenvolve mindset de crescimento e resiliência diante de obstáculos.'
  },
  {
    id: 46,
    categoria: 'motivacao-animo',
    pergunta: 'A motivação intrínseca vem de:',
    alternativas: [
      'Recompensas externas',
      'Pressão social',
      'Interesse genuíno pelo aprendizado',
      'Medo de punição'
    ],
    respostaCorreta: 2,
    explicacao: 'Motivação intrínseca nasce do interesse genuíno, curiosidade e satisfação pessoal no aprendizado, sendo mais sustentável que fatores externos.'
  },
  {
    id: 47,
    categoria: 'motivacao-animo',
    pergunta: 'Qual destes é um aliado da motivação?',
    alternativas: [
      'Autocrítica excessiva',
      'Diálogo interno positivo',
      'Comparação constante',
      'Perfeccionismo'
    ],
    respostaCorreta: 1,
    explicacao: 'Diálogo interno positivo e encorajador fortalece autoestima e motivação, enquanto autocrítica destrutiva mina confiança e energia.'
  },
  {
    id: 48,
    categoria: 'motivacao-animo',
    pergunta: 'O "burnout" acadêmico caracteriza-se por:',
    alternativas: [
      'Energia e entusiasmo constantes',
      'Exaustão emocional e despersonalização',
      'Motivação crescente',
      'Satisfação profissional'
    ],
    respostaCorreta: 1,
    explicacao: 'Burnout acadêmico envolve exaustão emocional, despersonalização (cinismo) e redução da realização pessoal devido a estresse crônico.'
  },
  {
    id: 49,
    categoria: 'motivacao-animo',
    pergunta: 'Qual técnica ajuda a recuperar a motivação perdida?',
    alternativas: [
      'Relembrar por que começou a estudar',
      'Ignorar os objetivos iniciais',
      'Aumentar a carga horária drasticamente',
      'Isolar-se dos colegas'
    ],
    respostaCorreta: 0,
    explicacao: 'Reconectar-se com o propósito original e as razões pelas quais começou reativa a motivação intrínseca e renova o comprometimento.'
  },
  {
    id: 50,
    categoria: 'motivacao-animo',
    pergunta: 'A "profecia autorrealizável" nos estudos significa:',
    alternativas: [
      'Acreditar no fracasso e agir para concretizá-lo',
      'Confiar no sucesso sem esforço',
      'Ignorar as crenças pessoais',
      'Dependente apenas da sorte'
    ],
    respostaCorreta: 0,
    explicacao: 'Profecia autorrealizável ocorre quando crenças negativas influenciam comportamento, levando ao resultado temido (ex: acreditar que vai falhar leva a menos esforço).'
  },

  // QUESTÕES 51-75: TÉCNICAS DE ESTUDO EFICIENTES
  {
    id: 51,
    categoria: 'tecnicas-estudo',
    pergunta: 'Qual é a principal vantagem do estudo ativo?',
    alternativas: [
      'Passividade do aprendiz',
      'Engajamento mental profundo',
      'Economia de tempo',
      'Menor esforço cognitivo'
    ],
    respostaCorreta: 1,
    explicacao: 'Estudo ativo envolve engajamento mental profundo através de questionamento, explicação e aplicação, resultando em aprendizagem mais duradoura.'
  },
  {
    id: 52,
    categoria: 'tecnicas-estudo',
    pergunta: 'A técnica de Feynman consiste em:',
    alternativas: [
      'Tornar o conteúdo mais complexo',
      'Usar jargões técnicos sempre',
      'Explicar como se ensinasse para um leigo',
      'Memorizar sem compreender'
    ],
    respostaCorreta: 2,
    explicacao: 'Técnica de Feynman requer explicar conceitos em linguagem simples, expondo lacunas de compreensão e consolidando o aprendizado profundo.'
  },
  {
    id: 53,
    categoria: 'tecnicas-estudo',
    pergunta: 'O "spaced repetition" (repetição espaçada) é eficaz porque:',
    alternativas: [
      'Estuda tudo de uma vez só',
      'Combate a curva do esquecimento',
      'Ignora a necessidade de revisão',
      'Aumenta o tempo entre revisões indefinidamente'
    ],
    respostaCorreta: 1,
    explicacao: 'Repetição espaçada aproveita o momento ideal para revisar (justo antes de esquecer), otimizando retenção de longo prazo com menos revisões.'
  },
  {
    id: 54,
    categoria: 'tecnicas-estudo',
    pergunta: 'Qual destes NÃO é um método de estudo eficaz:',
    alternativas: [
      'Prática distribuída',
      'Estudo intercalado',
      'Releitura passiva múltipla',
      'Testes práticos regulares'
    ],
    respostaCorreta: 2,
    explicacao: 'Releitura passiva cria ilusão de familiaridade mas não promove aprendizagem profunda, sendo um dos métodos menos eficazes.'
  },
  {
    id: 55,
    categoria: 'tecnicas-estudo',
    pergunta: 'A técnica de "interleaving" (estudo intercalado) envolve:',
    alternativas: [
      'Misturar diferentes tópicos numa sessão',
      'Estudar um só assunto até dominá-lo',
      'Evitar variedade de conteúdos',
      'Focar em tópicos fáceis apenas'
    ],
    respostaCorreta: 0,
    explicacao: 'Interleaving mistura diferentes tópicos na mesma sessão, forçando discriminação e melhorando retenção e transferência de aprendizado.'
  },
  {
    id: 56,
    categoria: 'tecnicas-estudo',
    pergunta: 'Qual é o benefício dos mapas mentais?',
    alternativas: [
      'Organização visual hierárquica',
      'Linearidade rígida',
      'Limitação de associações',
      'Estrutura fixa e imutável'
    ],
    respostaCorreta: 0,
    explicacao: 'Mapas mentais organizam informação visualmente em hierarquias e conexões, facilitando compreensão de relações e memorização.'
  },
  {
    id: 57,
    categoria: 'tecnicas-estudo',
    pergunta: 'O "active recall" (recordação ativa) fortalece:',
    alternativas: [
      'A dependência de materiais',
      'Conexões neurais de recuperação',
      'A necessidade de releitura',
      'O estudo superficial'
    ],
    respostaCorreta: 1,
    explicacao: 'Active recall força a recuperação de informações da memória, fortalecendo conexões neurais e melhorando acesso futuro ao conhecimento.'
  },
  {
    id: 58,
    categoria: 'tecnicas-estudo',
    pergunta: 'Qual técnica usa perguntas durante o estudo?',
    alternativas: [
      'Leitura passiva',
      'Elaborative interrogation',
      'Decoreba pura',
      'Estudo sem reflexão'
    ],
    respostaCorreta: 1,
    explicacao: 'Elaborative interrogation usa questionamento profundo (por quê? como?) para conectar novo conhecimento ao existente, melhorando compreensão.'
  },
  {
    id: 59,
    categoria: 'tecnicas-estudo',
    pergunta: 'O "efeito de teste" demonstra que:',
    alternativas: [
      'Provas prejudicam a aprendizagem',
      'Testes frequentes melhoram a retenção',
      'Avaliações devem ser evitadas',
      'Estudar sem testes é mais eficaz'
    ],
    respostaCorreta: 1,
    explicacao: 'Efeito de teste mostra que praticar recuperação através de testes melhora retenção mais que releitura, mesmo sem feedback imediato.'
  },
  {
    id: 60,
    categoria: 'tecnicas-estudo',
    pergunta: 'Qual destes é um erro comum de estudo:',
    alternativas: [
      'Fazer resumos muito longos',
      'Praticar com exercícios',
      'Ensinar o conteúdo a outros',
      'Usar múltiplas fontes'
    ],
    respostaCorreta: 0,
    explicacao: 'Resumos excessivamente longos consomem tempo sem garantir processamento profundo. Resumos concisos e ativos são mais eficazes.'
  },
  {
    id: 61,
    categoria: 'tecnicas-estudo',
    pergunta: 'A técnica de "self-explanation" envolve:',
    alternativas: [
      'Explicar o conteúdo para si mesmo',
      'Copiar textos integralmente',
      'Estudar em silêncio absoluto',
      'Evitar fazer perguntas'
    ],
    respostaCorreta: 0,
    explicacao: 'Self-explanation exige verbalizar raciocínio e conexões, expondo lacunas de compreensão e promovendo aprendizagem mais profunda.'
  },
  {
    id: 62,
    categoria: 'tecnicas-estudo',
    pergunta: 'Qual é a vantagem do estudo em grupo produtivo?',
    alternativas: [
      'Conversas paralelas constantes',
      'Troca de perspectivas e explicações',
      'Dependência de um único membro',
      'Estudo desorganizado'
    ],
    respostaCorreta: 1,
    explicacao: 'Grupos produtivos permitem troca de perspectivas, esclarecimento de dúvidas e prática de ensino, consolidando aprendizado de todos.'
  },
  {
    id: 63,
    categoria: 'tecnicas-estudo',
    pergunta: 'O "dual coding" theory sugere:',
    alternativas: [
      'Usar apenas texto',
      'Combinar palavras e imagens',
      'Evitar elementos visuais',
      'Focar em auditivo apenas'
    ],
    respostaCorreta: 1,
    explicacao: 'Dual coding usa canais verbal e visual simultaneamente, criando múltiplas representações mentais e melhorando retenção.'
  },
  {
    id: 64,
    categoria: 'tecnicas-estudo',
    pergunta: 'Qual técnica ajuda na compreensão de textos complexos?',
    alternativas: [
      'Leitura rápida e superficial',
      'Anotação marginal e síntese',
      'Ignorar partes difíceis',
      'Ler uma única vez'
    ],
    respostaCorreta: 1,
    explicacao: 'Anotações marginais ativas e síntese forçam processamento profundo e identificação de ideias principais em textos complexos.'
  },
  {
    id: 65,
    categoria: 'tecnicas-estudo',
    pergunta: 'A metacognição nos estudos refere-se a:',
    alternativas: [
      'Pensar sobre o próprio pensamento',
      'Memorização automática',
      'Ausência de reflexão',
      'Aprendizagem inconsciente'
    ],
    respostaCorreta: 0,
    explicacao: 'Metacognição é consciência e controle dos próprios processos cognitivos, permitindo monitorar e ajustar estratégias de aprendizado.'
  },
  {
    id: 66,
    categoria: 'tecnicas-estudo',
    pergunta: 'Qual destes é um hábito de estudo eficaz:',
    alternativas: [
      'Marcar todo o texto',
      'Fazer pausas estratégicas',
      'Estudar até a exaustão',
      'Multitarefa durante o estudo'
    ],
    respostaCorreta: 1,
    explicacao: 'Pausas estratégicas previnem fadiga mental, consolidam aprendizado e mantém concentração em níveis ótimos ao longo do tempo.'
  },
  {
    id: 67,
    categoria: 'tecnicas-estudo',
    pergunta: 'A técnica de "chunking" envolve:',
    alternativas: [
      'Agrupar informações em unidades significativas',
      'Estudar itens isolados sem conexão',
      'Fragmentar o conhecimento',
      'Evitar organização lógica'
    ],
    respostaCorreta: 0,
    explicacao: 'Chunking agrupa informações relacionadas em unidades significativas, ampliando capacidade de memória de trabalho e facilitando recuperação.'
  },
  {
    id: 68,
    categoria: 'tecnicas-estudo',
    pergunta: 'Qual é o propósito dos flashcards?',
    alternativas: [
      'Recordação ativa e repetição espaçada',
      'Decorar sem compreender',
      'Substituir a leitura integral',
      'Estudo passivo prolongado'
    ],
    respostaCorreta: 0,
    explicacao: 'Flashcards combinam recordação ativa e repetição espaçada, duas das técnicas mais eficazes para memorização de longo prazo.'
  },
  {
    id: 69,
    categoria: 'tecnicas-estudo',
    pergunta: 'O estudo "deliberate practice" (prática deliberada) foca em:',
    alternativas: [
      'Zona de conforto',
      'Áreas já dominadas',
      'Pontos fracos com feedback',
      'Repetição sem reflexão'
    ],
    respostaCorreta: 2,
    explicacao: 'Prática deliberada concentra-se em pontos fracos específicos com feedback constante, maximizando melhoria através de esforço direcionado.'
  },
  {
    id: 70,
    categoria: 'tecnicas-estudo',
    pergunta: 'Qual técnica usa analogias para aprendizagem?',
    alternativas: [
      'Associação com conhecimentos prévios',
      'Isolamento de conceitos',
      'Abstração total',
      'Evitar exemplos concretos'
    ],
    respostaCorreta: 0,
    explicacao: 'Analogias conectam conceitos novos a conhecimentos prévios, facilitando compreensão através de estruturas mentais já estabelecidas.'
  },
  {
    id: 71,
    categoria: 'tecnicas-estudo',
    pergunta: 'A "taxonomia de Bloom" aplicada aos estudos ajuda a:',
    alternativas: [
      'Desenvolver habilidades cognitivas complexas',
      'Limitar-se à memorização',
      'Evitar aplicação do conhecimento',
      'Focar apenas em conceitos simples'
    ],
    respostaCorreta: 0,
    explicacao: 'Taxonomia de Bloom guia progressão de habilidades simples (lembrar) a complexas (criar), promovendo aprendizagem profunda e transferível.'
  },
  {
    id: 72,
    categoria: 'tecnicas-estudo',
    pergunta: 'Qual destes NÃO é um princípio de estudo eficaz:',
    alternativas: [
      'Revisão periódica',
      'Estudo massivo antes da prova',
      'Prática variada',
      'Feedback constante'
    ],
    respostaCorreta: 1,
    explicacao: 'Estudo massivo (cramming) produz aprendizado temporário que se perde rapidamente, ao contrário de estudo distribuído ao longo do tempo.'
  },
  {
    id: 73,
    categoria: 'tecnicas-estudo',
    pergunta: 'A técnica de "cornell notes" envolve:',
    alternativas: [
      'Tomada de notas com síntese e revisão',
      'Escrever tudo sem organização',
      'Evitar resumos',
      'Usar apenas o lado direito da página'
    ],
    respostaCorreta: 0,
    explicacao: 'Cornell notes divide página em seções para notas, palavras-chave e resumo, facilitando revisão ativa e organização de informações.'
  },
  {
    id: 74,
    categoria: 'tecnicas-estudo',
    pergunta: 'Qual é o benefício do estudo multisensorial?',
    alternativas: [
      'Engajar múltiplos sentidos e canais de memória',
      'Limitar-se a um único sentido',
      'Distração aumentada',
      'Sobrecarga sensorial sem propósito'
    ],
    respostaCorreta: 0,
    explicacao: 'Estudo multisensorial engaja múltiplos canais (visual, auditivo, cinestésico), criando representações ricas e melhorando retenção.'
  },
  {
    id: 75,
    categoria: 'tecnicas-estudo',
    pergunta: 'O "efeito de generation" demonstra que:',
    alternativas: [
      'Informações geradas são melhor lembradas',
      'Passividade melhora a retenção',
      'Copiar é mais eficaz que criar',
      'Receber informação pronta é ideal'
    ],
    respostaCorreta: 0,
    explicacao: 'Efeito de generation mostra que informações autogeradas (ex: criar resumos próprios) são mais bem lembradas que informações apenas lidas.'
  },

  // QUESTÕES 76-100: SAÚDE MENTAL E BEM-ESTAR
  {
    id: 76,
    categoria: 'saude-mental',
    pergunta: 'Qual é a relação entre sono e aprendizagem?',
    alternativas: [
      'Sono não afeta a memória',
      'Consolidação da memória ocorre durante o sono',
      'Dormir pouco melhora o desempenho',
      'Sono REM prejudica a aprendizagem'
    ],
    respostaCorreta: 1,
    explicacao: 'Durante o sono, especialmente REM e ondas lentas, o cérebro consolida memórias, transferindo informações da memória de curto para longo prazo.'
  },
  {
    id: 77,
    categoria: 'saude-mental',
    pergunta: 'O estresse crônico nos estudos pode levar a:',
    alternativas: [
      'Melhora cognitiva',
      'Prejuízo da memória e concentração',
      'Aumento da capacidade de foco',
      'Energia mental renovada'
    ],
    respostaCorreta: 1,
    explicacao: 'Estresse crônico eleva cortisol persistentemente, prejudicando hipocampo (memória), córtex pré-frontal (decisão) e aumentando ansiedade.'
  },
  {
    id: 78,
    categoria: 'saude-mental',
    pergunta: 'Qual prática ajuda a gerenciar a ansiedade pré-prova?',
    alternativas: [
      'Pensar catastroficamente',
      'Respiração diafragmática e preparação',
      'Evitar revisão final',
      'Consumir cafeína em excesso'
    ],
    respostaCorreta: 1,
    explicacao: 'Respiração diafragmática ativa sistema parassimpático, reduzindo ansiedade. Preparação adequada aumenta confiança e controle percebido.'
  },
  {
    id: 79,
    categoria: 'saude-mental',
    pergunta: 'A síndrome do burnout inclui:',
    alternativas: [
      'Entusiasmo constante',
      'Exaustão emocional e redução da realização pessoal',
      'Aumento da energia vital',
      'Satisfação profissional permanente'
    ],
    respostaCorreta: 1,
    explicacao: 'Burnout caracteriza-se por três dimensões: exaustão emocional, despersonalização/cinismo e redução da sensação de realização pessoal.'
  },
  {
    id: 80,
    categoria: 'saude-mental',
    pergunta: 'Qual é um sinal de que precisa de pausa nos estudos?',
    alternativas: [
      'Concentração aumentada',
      'Irritabilidade e cansaço constante',
      'Motivação alta',
      'Clareza mental'
    ],
    respostaCorreta: 1,
    explicacao: 'Irritabilidade persistente e cansaço que não melhora com descanso noturno são sinais claros de sobrecarga mental e necessidade de pausa.'
  },
  {
    id: 81,
    categoria: 'saude-mental',
    pergunta: 'A prática de exercícios físicos regulares:',
    alternativas: [
      'Prejudica a função cognitiva',
      'Melhora o humor e a capacidade de estudo',
      'Não afeta a saúde mental',
      'Aumenta o estresse'
    ],
    respostaCorreta: 1,
    explicacao: 'Exercícios liberam endorfinas, aumentam neurotrofinas (BDNF), melhoram fluxo sanguíneo cerebral e reduzem cortisol, beneficiando cognição e humor.'
  },
  {
    id: 82,
    categoria: 'saude-mental',
    pergunta: 'Qual hábito alimentar beneficia o cérebro?',
    alternativas: [
      'Dieta rica em açúcar e gordura',
      'Alimentos processados',
      'Ômega-3 e antioxidantes',
      'Refeições irregulares'
    ],
    respostaCorreta: 2,
    explicacao: 'Ômega-3 (peixes, nozes) e antioxidantes (frutas, vegetais) protegem neurônios, melhoram função cognitiva e reduzem inflamação cerebral.'
  },
  {
    id: 83,
    categoria: 'saude-mental',
    pergunta: 'A hidratação adequada durante os estudos:',
    alternativas: [
      'Não influencia a cognição',
      'Piora a função cerebral',
      'Melhora a concentração e previne fadiga',
      'Causa distração'
    ],
    respostaCorreta: 2,
    explicacao: 'Desidratação de apenas 2% já prejudica atenção, memória e desempenho cognitivo. Água adequada mantém função cerebral ótima.'
  },
  {
    id: 84,
    categoria: 'saude-mental',
    pergunta: 'Qual técnica de relaxamento ajuda no controle do estresse?',
    alternativas: [
      'Preocupação constante',
      'Meditação e mindfulness',
      'Ruminação mental',
      'Ignorar os sinais de tensão'
    ],
    respostaCorreta: 1,
    explicacao: 'Meditação e mindfulness reduzem atividade da amígdala (centro do medo), aumentam espessura do córtex pré-frontal e melhoram regulação emocional.'
  },
  {
    id: 85,
    categoria: 'saude-mental',
    pergunta: 'O "digital detox" periódico nos estudos refere-se a:',
    alternativas: [
      'Aumentar o uso de redes sociais',
      'Desconectar-se de dispositivos eletrônicos',
      'Multitarefa digital constante',
      'Notificações frequentes'
    ],
    respostaCorreta: 1,
    explicacao: 'Digital detox permite ao cérebro descansar de estímulos constantes, reduz ansiedade, melhora sono e restaura capacidade de atenção profunda.'
  },
  {
    id: 86,
    categoria: 'saude-mental',
    pergunta: 'Qual é um sintoma de sobrecarga mental?',
    alternativas: [
      'Clareza de pensamento',
      'Dificuldade de tomar decisões simples',
      'Energia mental abundante',
      'Memória aprimorada'
    ],
    respostaCorreta: 1,
    explicacao: 'Fadiga de decisão (decision fatigue) ocorre por sobrecarga mental, esgotando recursos cognitivos necessários até para escolhas simples.'
  },
  {
    id: 87,
    categoria: 'saude-mental',
    pergunta: 'A prática de hobbies e lazer:',
    alternativas: [
      'Rouba tempo dos estudos',
      'Recarrega a energia mental',
      'Prejudica a concentração',
      'Aumenta o estresse'
    ],
    respostaCorreta: 1,
    explicacao: 'Hobbies e lazer ativam modo difuso do cérebro, promovendo criatividade, consolidação de aprendizado e prevenção de burnout.'
  },
  {
    id: 88,
    categoria: 'saude-mental',
    pergunta: 'Qual destes é um sinal de saúde mental em equilíbrio:',
    alternativas: [
      'Isolamento social completo',
      'Capacidade de lidar com frustrações',
      'Perfeccionismo extremo',
      'Autocrítica destrutiva'
    ],
    respostaCorreta: 1,
    explicacao: 'Resiliência emocional e capacidade de lidar com frustrações de forma adaptativa são indicadores-chave de saúde mental equilibrada.'
  },
  {
    id: 89,
    categoria: 'saude-mental',
    pergunta: 'O apoio social durante os períodos de estudo:',
    alternativas: [
      'Aumenta a pressão',
      'Oferece suporte emocional',
      'Prejudica a autonomia',
      'Causa distração constante'
    ],
    respostaCorreta: 1,
    explicacao: 'Apoio social reduz cortisol, aumenta ocitocina, oferece perspectiva e recursos emocionais, sendo protetor contra estresse e burnout.'
  },
  {
    id: 90,
    categoria: 'saude-mental',
    pergunta: 'Qual prática prejudica a qualidade do sono?',
    alternativas: [
      'Rotina regular de horários',
      'Uso de telas antes de dormir',
      'Ambiente escuro e silencioso',
      'Temperatura adequada'
    ],
    respostaCorreta: 1,
    explicacao: 'Luz azul de telas suprime melatonina, atrasando sono. Conteúdo estimulante mantém cérebro alerta, prejudicando qualidade e latência do sono.'
  },
  {
    id: 91,
    categoria: 'saude-mental',
    pergunta: 'A "autocompaixão" nos estudos envolve:',
    alternativas: [
      'Autocobrança excessiva',
      'Tratar-se com gentileza nos erros',
      'Perfeccionismo',
      'Ignorar as dificuldades'
    ],
    respostaCorreta: 1,
    explicacao: 'Autocompaixão envolve tratar-se com gentileza nos erros, reconhecendo humanidade compartilhada e mantendo perspectiva equilibrada.'
  },
  {
    id: 92,
    categoria: 'saude-mental',
    pergunta: 'Qual é um benefício das pausas regulares?',
    alternativas: [
      'Aumento da fadiga mental',
      'Prevenção do esgotamento',
      'Diminuição da produtividade',
      'Perda de concentração'
    ],
    respostaCorreta: 1,
    explicacao: 'Pausas regulares restauram recursos cognitivos, previnem fadiga, melhoram criatividade e mantém produtividade sustentável a longo prazo.'
  },
  {
    id: 93,
    categoria: 'saude-mental',
    pergunta: 'O "mindset de crescimento" caracteriza-se por:',
    alternativas: [
      'Acreditar que habilidades são fixas',
      'Ver desafios como oportunidades',
      'Evitar dificuldades',
      'Desistir diante de obstáculos'
    ],
    respostaCorreta: 1,
    explicacao: 'Mindset de crescimento vê habilidades como desenvolvíveis, desafios como oportunidades e fracassos como feedback para crescimento.'
  },
  {
    id: 94,
    categoria: 'saude-mental',
    pergunta: 'Qual hábito fortalece a resiliência emocional?',
    alternativas: [
      'Pensamento dicotômico (8 ou 80)',
      'Desenvolvimento de estratégias de enfrentamento',
      'Evitar qualquer desafio',
      'Focar apenas em resultados'
    ],
    respostaCorreta: 1,
    explicacao: 'Desenvolver estratégias adaptativas de enfrentamento (coping) aumenta senso de controle e capacidade de lidar com adversidades.'
  },
  {
    id: 95,
    categoria: 'saude-mental',
    pergunta: 'A prática de gratidão nos estudos pode:',
    alternativas: [
      'Aumentar a insatisfação',
      'Melhorar o bem-estar geral',
      'Prejudicar a motivação',
      'Causar comparação excessiva'
    ],
    respostaCorreta: 1,
    explicacao: 'Prática de gratidão aumenta dopamina e serotonina, melhora humor, resiliência, satisfação com vida e qualidade do sono.'
  },
  {
    id: 96,
    categoria: 'saude-mental',
    pergunta: 'Qual destes é um sinal de necessidade de ajuda profissional:',
    alternativas: [
      'Tristeza passageira',
      'Desesperança persistente e ideação suicida',
      'Cansaço após estudo intenso',
      'Nervosismo antes de provas'
    ],
    respostaCorreta: 1,
    explicacao: 'Desesperança persistente, ideação suicida, perda de interesse em tudo e prejuízo funcional significativo são sinais de buscar ajuda imediata.'
  },
  {
    id: 97,
    categoria: 'saude-mental',
    pergunta: 'O equilíbrio entre estudo e vida pessoal:',
    alternativas: [
      'Prejudica o desempenho acadêmico',
      'Promove saúde mental sustentável',
      'Aumenta o risco de burnout',
      'Causa dispersão de foco'
    ],
    respostaCorreta: 1,
    explicacao: 'Equilíbrio trabalho-vida previne burnout, mantém motivação intrínseca, melhora criatividade e permite sustentabilidade de longo prazo.'
  },
  {
    id: 98,
    categoria: 'saude-mental',
    pergunta: 'Qual técnica ajuda a gerenciar o tempo e reduzir estresse:',
    alternativas: [
      'Procrastinação',
      'Planejamento e priorização',
      'Multitarefa constante',
      'Ausência de rotina'
    ],
    respostaCorreta: 1,
    explicacao: 'Planejamento e priorização reduzem sobrecarga cognitiva de decisões, aumentam senso de controle e diminuem ansiedade relacionada ao tempo.'
  },
  {
    id: 99,
    categoria: 'saude-mental',
    pergunta: 'A "pressão por resultados" pode levar a:',
    alternativas: [
      'Desempenho otimizado sempre',
      'Ansiedade e medo do fracasso',
      'Relaxamento excessivo',
      'Motivação puramente intrínseca'
    ],
    respostaCorreta: 1,
    explicacao: 'Pressão excessiva ativa resposta de ameaça, aumentando ansiedade, medo de fracasso e prejudicando desempenho por tensão excessiva.'
  },
  {
    id: 100,
    categoria: 'saude-mental',
    pergunta: 'Qual é a chave para a sustentabilidade nos estudos a longo prazo?',
    alternativas: [
      'Esforço sobre-humano constante',
      'Equilíbrio entre dedicação e autocuidado',
      'Abnegação total do lazer',
      'Foco exclusivo nos estudos'
    ],
    respostaCorreta: 1,
    explicacao: 'Sustentabilidade requer equilíbrio entre dedicação e autocuidado (sono, exercício, lazer, social), prevenindo burnout e mantendo performance.'
  }
];

// Função auxiliar para pegar questões por categoria
export const getQuestoesPorCategoria = (categoria: QuestaoPsicologia['categoria']): QuestaoPsicologia[] => {
  return questoesPsicologia.filter(q => q.categoria === categoria);
};

// Função para pegar N questões aleatórias
export const getQuestoesAleatorias = (quantidade: number, categoria?: QuestaoPsicologia['categoria']): QuestaoPsicologia[] => {
  const questoes = categoria ? getQuestoesPorCategoria(categoria) : questoesPsicologia;
  return questoes
    .sort(() => Math.random() - 0.5)
    .slice(0, quantidade);
};

// Estatísticas das questões
export const estatisticasQuestoes = {
  total: questoesPsicologia.length,
  porCategoria: {
    'concentracao-foco': getQuestoesPorCategoria('concentracao-foco').length,
    'motivacao-animo': getQuestoesPorCategoria('motivacao-animo').length,
    'tecnicas-estudo': getQuestoesPorCategoria('tecnicas-estudo').length,
    'saude-mental': getQuestoesPorCategoria('saude-mental').length
  }
};
