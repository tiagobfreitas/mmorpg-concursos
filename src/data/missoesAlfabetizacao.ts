/**
 * 📜 MISSÕES DE ALFABETIZAÇÃO - PEDRO ÁLVARES CABRAL
 * 
 * História: Pedro Álvares Cabral chegou ao Brasil e quer ensinar português aos índios
 */

export interface MissaoAlfabetizacao {
  id: string;
  numero: number;
  titulo: string;
  historia: string;
  letraAlvo: string;
  tipo: 'vogal' | 'consoante';
  dificuldade: 'fácil' | 'médio' | 'difícil';
  recompensaXP: number;
  recompensaMoedas: number;
  concluida: boolean;
  animaisNecessarios: string[];
}

// ========================================
// MISSÕES DAS VOGAIS
// ========================================

export const missoesVogais: MissaoAlfabetizacao[] = [
  {
    id: 'missao-vogal-a',
    numero: 1,
    titulo: '🦜 A Primeira Letra: ARARA',
    historia: `
      Pedro Álvares Cabral acabou de chegar ao Brasil em 1500! 
      Ele quer ensinar o português aos índios, mas precisa começar pelo começo.
      
      "Vamos começar com a primeira letra do alfabeto: A de ARARA!", disse Pedro.
      
      🎯 MISSÃO: Encontre a ARARA na floresta amazônica e aprenda a letra A!
    `,
    letraAlvo: 'A',
    tipo: 'vogal',
    dificuldade: 'fácil',
    recompensaXP: 100,
    recompensaMoedas: 50,
    concluida: false,
    animaisNecessarios: ['Arara']
  },
  {
    id: 'missao-vogal-e',
    numero: 2,
    titulo: '🐘 A Segunda Vogal: ELEFANTE',
    historia: `
      "Muito bem!", comemorou Pedro Álvares Cabral. "Agora vamos para a segunda vogal!"
      
      Os índios ficaram curiosos: "Qual é a próxima letra?"
      
      "É o E de ELEFANTE! Um animal enorme com uma grande tromba!"
      
      🎯 MISSÃO: Encontre o ELEFANTE e descubra a letra E!
    `,
    letraAlvo: 'E',
    tipo: 'vogal',
    dificuldade: 'fácil',
    recompensaXP: 100,
    recompensaMoedas: 50,
    concluida: false,
    animaisNecessarios: ['Elefante']
  },
  {
    id: 'missao-vogal-i',
    numero: 3,
    titulo: '🦎 A Terceira Vogal: IGUANA',
    historia: `
      Pedro continuou ensinando: "Agora vamos aprender o I!"
      
      Um índio perguntou: "Como soa essa letra?"
      
      "I... I... I... como em IGUANA! Aquele lagarto verde que toma sol!"
      
      🎯 MISSÃO: Procure a IGUANA nas árvores e aprenda o I!
    `,
    letraAlvo: 'I',
    tipo: 'vogal',
    dificuldade: 'fácil',
    recompensaXP: 100,
    recompensaMoedas: 50,
    concluida: false,
    animaisNecessarios: ['Iguana']
  },
  {
    id: 'missao-vogal-o',
    numero: 4,
    titulo: '🐆 A Quarta Vogal: ONÇA',
    historia: `
      "Cuidado!", alertou Pedro. "A próxima letra é do animal mais feroz da floresta!"
      
      Os índios tremeram: "Qual animal?"
      
      "A ONÇA-PINTADA! Ela nos ensina o Ó... Ó... Ó... ONÇA!"
      
      🎯 MISSÃO: Encontre a ONÇA (com cuidado!) e aprenda o O!
    `,
    letraAlvo: 'O',
    tipo: 'vogal',
    dificuldade: 'médio',
    recompensaXP: 150,
    recompensaMoedas: 75,
    concluida: false,
    animaisNecessarios: ['Onça']
  },
  {
    id: 'missao-vogal-u',
    numero: 5,
    titulo: '🦅 A Última Vogal: URUBU',
    historia: `
      "Olhem para o céu!", gritou Pedro apontando para cima.
      
      "É a última vogal: U de URUBU! Aquele pássaro preto que voa alto!"
      
      "Agora vocês conhecem todas as 5 vogais: A, E, I, O, U!"
      
      🎯 MISSÃO: Encontre o URUBU voando e complete as vogais!
    `,
    letraAlvo: 'U',
    tipo: 'vogal',
    dificuldade: 'fácil',
    recompensaXP: 200,
    recompensaMoedas: 100,
    concluida: false,
    animaisNecessarios: ['Urubu']
  }
];

// ========================================
// MISSÕES DAS CONSOANTES (Grupos)
// ========================================

export const missoesConsoantes: MissaoAlfabetizacao[] = [
  {
    id: 'missao-consoantes-bcdf',
    numero: 6,
    titulo: '🦋🐍🦕🐜 As Primeiras Consoantes: B, C, D, F',
    historia: `
      Pedro Álvares Cabral sorriu: "Agora que vocês conhecem as vogais, vamos aprender as consoantes!"
      
      "São letras que precisam das vogais para fazer som! Vamos começar com B, C, D e F!"
      
      - B de BORBOLETA 🦋
      - C de COBRA 🐍
      - D de DINOSSAURO 🦕
      - F de FORMIGA 🐜
      
      🎯 MISSÃO: Encontre esses 4 animais na floresta!
    `,
    letraAlvo: 'B,C,D,F',
    tipo: 'consoante',
    dificuldade: 'médio',
    recompensaXP: 300,
    recompensaMoedas: 150,
    concluida: false,
    animaisNecessarios: ['Borboleta', 'Cobra', 'Dinoassauro', 'Formiga']
  },
  {
    id: 'missao-consoantes-gjlm',
    numero: 7,
    titulo: '🐱🐊🦁🐒 Mais Consoantes: G, J, L, M',
    historia: `
      "Vocês estão aprendendo rápido!", elogiou Pedro.
      
      "Agora vamos para G, J, L e M! São letras importantes!"
      
      - G de GATO 🐱
      - J de JACARÉ 🐊
      - L de LEÃO 🦁
      - M de MACACO 🐒
      
      🎯 MISSÃO: Procure esses animais pela Amazônia!
    `,
    letraAlvo: 'G,J,L,M',
    tipo: 'consoante',
    dificuldade: 'médio',
    recompensaXP: 300,
    recompensaMoedas: 150,
    concluida: false,
    animaisNecessarios: ['Gato', 'Jacaré', 'Leão', 'Macaco']
  },
  {
    id: 'missao-consoantes-npqr',
    numero: 8,
    titulo: '🐍🐟🦝🐭 Continuando: N, P, Q, R',
    historia: `
      "Estamos quase lá!", animou Pedro.
      
      "Vamos aprender N, P, Q e R! Falta pouco para o alfabeto completo!"
      
      - N de NAJA 🐍
      - P de PEIXE 🐟
      - Q de QUATI 🦝
      - R de RATO 🐭
      
      🎯 MISSÃO: Encontre esses 4 animais!
    `,
    letraAlvo: 'N,P,Q,R',
    tipo: 'consoante',
    dificuldade: 'médio',
    recompensaXP: 300,
    recompensaMoedas: 150,
    concluida: false,
    animaisNecessarios: ['Naja', 'Peixe', 'Quati', 'Rato']
  },
  {
    id: 'missao-consoantes-stvxz',
    numero: 9,
    titulo: '🐸🐢🐄🐦🦓 As Últimas Letras: S, T, V, X, Z',
    historia: `
      "Chegou a hora final!", anunciou Pedro Álvares Cabral.
      
      "Essas são as últimas consoantes! Vocês estão prontos?"
      
      - S de SAPO 🐸
      - T de TARTARUGA 🐢
      - V de VACA 🐄
      - X de XEXÉU 🐦
      - Z de ZEBRA 🦓
      
      🎯 MISSÃO: Complete o alfabeto encontrando todos!
    `,
    letraAlvo: 'S,T,V,X,Z',
    tipo: 'consoante',
    dificuldade: 'difícil',
    recompensaXP: 500,
    recompensaMoedas: 250,
    concluida: false,
    animaisNecessarios: ['Sapo', 'Tartaruga', 'Vaca', 'Xexéu', 'Zebra']
  }
];

// ========================================
// MISSÃO FINAL
// ========================================

export const missaoFinal: MissaoAlfabetizacao = {
  id: 'missao-final-alfabeto',
  numero: 10,
  titulo: '🎓 ALFABETO COMPLETO!',
  historia: `
    "PARABÉNS!", gritou Pedro Álvares Cabral com alegria!
    
    "Vocês aprenderam todas as 26 letras do alfabeto português!"
    
    Os índios comemoraram: "Agora sabemos ler e escrever!"
    
    Pedro sorriu: "Sim! Vocês conheceram:
    - 5 VOGAIS: A, E, I, O, U
    - 21 CONSOANTES: B, C, D, F, G, J, L, M, N, P, Q, R, S, T, V, X, Z
    
    Cada letra representada por um animal da nossa linda Amazônia!"
    
    🎯 MISSÃO FINAL: Revisite todos os 26 animais e celebre!
  `,
  letraAlvo: 'TODAS',
  tipo: 'vogal',
  dificuldade: 'difícil',
  recompensaXP: 1000,
  recompensaMoedas: 500,
  concluida: false,
  animaisNecessarios: [
    'Arara', 'Elefante', 'Iguana', 'Onça', 'Urubu',
    'Borboleta', 'Cobra', 'Dinoassauro', 'Formiga',
    'Gato', 'Jacaré', 'Leão', 'Macaco',
    'Naja', 'Peixe', 'Quati', 'Rato',
    'Sapo', 'Tartaruga', 'Vaca', 'Xexéu', 'Zebra'
  ]
};

// ========================================
// TODAS AS MISSÕES
// ========================================

export const todasMissoes: MissaoAlfabetizacao[] = [
  ...missoesVogais,
  ...missoesConsoantes,
  missaoFinal
];

// ========================================
// FUNÇÕES AUXILIARES
// ========================================

export function obterMissaoAtual(): MissaoAlfabetizacao | null {
  const missaoPendente = todasMissoes.find(m => !m.concluida);
  return missaoPendente || null;
}

export function obterProgressoMissoes(): { total: number; concluidas: number; porcentagem: number } {
  const total = todasMissoes.length;
  const concluidas = todasMissoes.filter(m => m.concluida).length;
  const porcentagem = (concluidas / total) * 100;
  
  return { total, concluidas, porcentagem };
}

export function concluirMissao(missaoId: string) {
  const missao = todasMissoes.find(m => m.id === missaoId);
  if (missao) {
    missao.concluida = true;
  }
}

export function resetarMissoes() {
  todasMissoes.forEach(missao => {
    missao.concluida = false;
  });
}

export function verificarMissaoConcluida(missao: MissaoAlfabetizacao, animaisEncontrados: string[]): boolean {
  return missao.animaisNecessarios.every(animal => 
    animaisEncontrados.includes(animal)
  );
}
