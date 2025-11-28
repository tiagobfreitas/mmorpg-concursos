// Gerador de questões com valores aleatórios e explicações passo a passo

export interface PassoExplicacao {
  texto: string;
  calculo?: string;
  destaque?: boolean;
}

export interface QuestaoGerada {
  enunciado: string;
  alternativas: string[];
  respostaCorreta: number;
  explicacao: string;
  passosLousa: PassoExplicacao[];
}

// Gerar número aleatório entre min e max
const random = (min: number, max: number) => Math.floor(Math.random() * (max - min + 1)) + min;

// QUESTÕES DE MATEMÁTICA

export function gerarQuestaoPercentual(): QuestaoGerada {
  const percentual = random(2, 9) * 5; // 10%, 15%, 20%... até 45%
  const valor = random(20, 200) * 10; // 200, 210, 220... até 2000
  
  const resultado = (percentual / 100) * valor;
  
  // Gerar alternativas incorretas
  const alternativasErradas = [
    Math.round(resultado * 0.5),
    Math.round(resultado * 1.5),
    Math.round(resultado * 2),
    Math.round(resultado + (percentual * 10))
  ].sort(() => Math.random() - 0.5).slice(0, 4);
  
  const todasAlternativas = [resultado.toString(), ...alternativasErradas.map(a => a.toString())]
    .sort(() => Math.random() - 0.5);
  
  const respostaCorreta = todasAlternativas.indexOf(resultado.toString());
  
  return {
    enunciado: `Calcule: ${percentual}% de ${valor} é igual a:`,
    alternativas: todasAlternativas,
    respostaCorreta,
    explicacao: `Para calcular ${percentual}% de ${valor}, dividimos ${percentual} por 100 e multiplicamos por ${valor}.`,
    passosLousa: [
      {
        texto: "Vamos calcular a porcentagem passo a passo!",
        calculo: `${percentual}% de ${valor} = ?`
      },
      {
        texto: "Primeiro, transformamos a porcentagem em decimal",
        calculo: `${percentual}% = ${percentual}/100 = ${(percentual/100).toFixed(2)}`
      },
      {
        texto: "Agora multiplicamos pelo valor",
        calculo: `${(percentual/100).toFixed(2)} × ${valor}`
      },
      {
        texto: "Fazendo a multiplicação...",
        calculo: `= ${resultado}`,
        destaque: true
      }
    ]
  };
}

export function gerarQuestaoEquacao(): QuestaoGerada {
  const a = random(2, 9);
  const b = random(5, 20);
  const resultado = random(10, 50);
  const x = (resultado - b) / a;
  
  // Garantir que x seja inteiro
  if (x % 1 !== 0) return gerarQuestaoEquacao();
  
  const alternativasErradas = [
    x + random(1, 5),
    x - random(1, 5),
    x * 2,
    Math.round(x / 2)
  ].filter(v => v > 0 && v !== x).slice(0, 4);
  
  const todasAlternativas = [x.toString(), ...alternativasErradas.map(a => a.toString())]
    .sort(() => Math.random() - 0.5);
  
  const respostaCorreta = todasAlternativas.indexOf(x.toString());
  
  return {
    enunciado: `Resolva a equação: ${a}x + ${b} = ${resultado}`,
    alternativas: todasAlternativas,
    respostaCorreta,
    explicacao: `Para resolver, isolamos x: x = (${resultado} - ${b}) / ${a} = ${x}`,
    passosLousa: [
      {
        texto: "Vamos resolver esta equação!",
        calculo: `${a}x + ${b} = ${resultado}`
      },
      {
        texto: "Primeiro, passamos o número para o outro lado",
        calculo: `${a}x = ${resultado} - ${b}`
      },
      {
        texto: "Fazendo a subtração...",
        calculo: `${a}x = ${resultado - b}`
      },
      {
        texto: "Agora dividimos ambos os lados por " + a,
        calculo: `x = ${resultado - b} ÷ ${a}`
      },
      {
        texto: "Resultado final!",
        calculo: `x = ${x}`,
        destaque: true
      }
    ]
  };
}

export function gerarQuestaoRegra3(): QuestaoGerada {
  const valor1 = random(2, 10);
  const valor2 = random(10, 30);
  const valor3 = random(5, 15);
  
  // valor1 está para valor2, assim como valor3 está para x
  const x = (valor2 * valor3) / valor1;
  
  // Garantir resultado inteiro
  if (x % 1 !== 0) return gerarQuestaoRegra3();
  
  const alternativasErradas = [
    Math.round(x * 1.2),
    Math.round(x * 0.8),
    Math.round(x + 10),
    Math.round(x / 2)
  ].filter(v => v > 0 && v !== x).slice(0, 4);
  
  const todasAlternativas = [x.toString(), ...alternativasErradas.map(a => a.toString())]
    .sort(() => Math.random() - 0.5);
  
  const respostaCorreta = todasAlternativas.indexOf(x.toString());
  
  return {
    enunciado: `Se ${valor1} kg de arroz custam R$ ${valor2}, quanto custarão ${valor3} kg?`,
    alternativas: todasAlternativas.map(a => `R$ ${a}`),
    respostaCorreta,
    explicacao: `Usando regra de três: (${valor2} × ${valor3}) / ${valor1} = R$ ${x}`,
    passosLousa: [
      {
        texto: "Vamos montar a regra de três!",
        calculo: `${valor1} kg → R$ ${valor2}`
      },
      {
        texto: "Quanto custa " + valor3 + " kg?",
        calculo: `${valor3} kg → R$ x`
      },
      {
        texto: "Multiplicamos cruzado",
        calculo: `x × ${valor1} = ${valor2} × ${valor3}`
      },
      {
        texto: "Fazendo a multiplicação...",
        calculo: `${valor1}x = ${valor2 * valor3}`
      },
      {
        texto: "Dividimos para encontrar x",
        calculo: `x = ${valor2 * valor3} ÷ ${valor1}`
      },
      {
        texto: "Resultado final!",
        calculo: `x = R$ ${x}`,
        destaque: true
      }
    ]
  };
}

export function gerarQuestaoArea(): QuestaoGerada {
  const base = random(5, 20);
  const altura = random(3, 15);
  const area = base * altura;
  
  const alternativasErradas = [
    base + altura,
    base * altura * 2,
    Math.round(area / 2),
    Math.round(area * 1.5)
  ].filter(v => v !== area).slice(0, 4);
  
  const todasAlternativas = [area.toString(), ...alternativasErradas.map(a => a.toString())]
    .sort(() => Math.random() - 0.5);
  
  const respostaCorreta = todasAlternativas.indexOf(area.toString());
  
  return {
    enunciado: `Qual a área de um retângulo com base ${base} cm e altura ${altura} cm?`,
    alternativas: todasAlternativas.map(a => `${a} cm²`),
    respostaCorreta,
    explicacao: `Área do retângulo = base × altura = ${base} × ${altura} = ${area} cm²`,
    passosLousa: [
      {
        texto: "Para calcular a área do retângulo:",
        calculo: "Área = base × altura"
      },
      {
        texto: "Temos os valores:",
        calculo: `base = ${base} cm`
      },
      {
        texto: "E a altura:",
        calculo: `altura = ${altura} cm`
      },
      {
        texto: "Agora é só multiplicar!",
        calculo: `Área = ${base} × ${altura}`
      },
      {
        texto: "Resultado final!",
        calculo: `Área = ${area} cm²`,
        destaque: true
      }
    ]
  };
}

export function gerarQuestaoMDC(): QuestaoGerada {
  // Escolher um MDC
  const mdc = random(2, 12);
  
  // Gerar dois múltiplos do MDC
  const mult1 = random(2, 8);
  const mult2 = random(2, 8);
  
  const num1 = mdc * mult1;
  const num2 = mdc * mult2;
  
  const alternativasErradas = [
    mdc + 1,
    mdc - 1,
    mdc * 2,
    Math.min(num1, num2)
  ].filter(v => v > 0 && v !== mdc).slice(0, 4);
  
  const todasAlternativas = [mdc.toString(), ...alternativasErradas.map(a => a.toString())]
    .sort(() => Math.random() - 0.5);
  
  const respostaCorreta = todasAlternativas.indexOf(mdc.toString());
  
  return {
    enunciado: `Qual é o MDC (Máximo Divisor Comum) de ${num1} e ${num2}?`,
    alternativas: todasAlternativas,
    respostaCorreta,
    explicacao: `O MDC de ${num1} e ${num2} é ${mdc}, pois é o maior número que divide ambos.`,
    passosLousa: [
      {
        texto: "Vamos encontrar o MDC!",
        calculo: `MDC(${num1}, ${num2})`
      },
      {
        texto: "Fatorando o primeiro número:",
        calculo: `${num1} = ${mdc} × ${mult1}`
      },
      {
        texto: "Fatorando o segundo número:",
        calculo: `${num2} = ${mdc} × ${mult2}`
      },
      {
        texto: "O fator comum é:",
        calculo: `${mdc}`
      },
      {
        texto: "Portanto, o MDC é:",
        calculo: `MDC = ${mdc}`,
        destaque: true
      }
    ]
  };
}

// Função para gerar questão aleatória de matemática
export function gerarQuestaoMatematica(): QuestaoGerada {
  const tipos = [
    gerarQuestaoPercentual,
    gerarQuestaoEquacao,
    gerarQuestaoRegra3,
    gerarQuestaoArea,
    gerarQuestaoMDC
  ];
  
  const tipoAleatorio = tipos[random(0, tipos.length - 1)];
  return tipoAleatorio();
}

// QUESTÕES DE PORTUGUÊS (sem cálculo, mas com explicação passo a passo)

export function gerarQuestaoConcordancia(): QuestaoGerada {
  const questoes = [
    {
      enunciado: "Assinale a alternativa em que a concordância verbal está CORRETA:",
      alternativas: [
        "Fazem dois anos que não nos vemos.",
        "Houveram muitos problemas na reunião.",
        "Devem haver soluções para este caso.",
        "Faz dois meses que ele partiu.",
        "Haviam muitas pessoas no evento."
      ],
      respostaCorreta: 3,
      passosLousa: [
        {
          texto: "Vamos analisar a concordância!",
          calculo: "Verbo FAZER indicando TEMPO"
        },
        {
          texto: "Quando o verbo FAZER indica tempo decorrido:",
          calculo: "É IMPESSOAL"
        },
        {
          texto: "Verbo impessoal fica sempre na 3ª pessoa do singular",
          calculo: "FAZ (não FAZEM)"
        },
        {
          texto: "Portanto, a forma correta é:",
          calculo: "Faz dois meses que ele partiu.",
          destaque: true
        }
      ]
    },
    {
      enunciado: "Qual das frases apresenta uso correto da crase?",
      alternativas: [
        "Vou à Paris nas férias.",
        "Refiro-me à aquela situação.",
        "Ela chegou à uma hora da tarde.",
        "Entregue o documento à diretora.",
        "Fui à pé até a escola."
      ],
      respostaCorreta: 3,
      passosLousa: [
        {
          texto: "Quando usar CRASE?",
          calculo: "à = a + a"
        },
        {
          texto: "Precisa de PREPOSIÇÃO + ARTIGO",
          calculo: "Entregue o documento A A diretora"
        },
        {
          texto: "Juntando os dois 'A':",
          calculo: "A + A = À"
        },
        {
          texto: "Resposta correta:",
          calculo: "Entregue o documento À diretora.",
          destaque: true
        }
      ]
    }
  ];
  
  const escolhida = questoes[random(0, questoes.length - 1)];
  
  return {
    ...escolhida,
    explicacao: escolhida.passosLousa[escolhida.passosLousa.length - 1].texto
  };
}
